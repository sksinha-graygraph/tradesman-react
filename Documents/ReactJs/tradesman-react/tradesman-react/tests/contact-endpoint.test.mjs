import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const testsDirectory = path.dirname(fileURLToPath(import.meta.url));
const endpoint = path.resolve(testsDirectory, "../public/api/contact.php");

// The namespaced transport overrides PHP mail() for every test, so these tests
// exercise the real handler without connecting to any mail service.
const bootstrap = String.raw`
namespace Tradesman\Contact;
$fixture = json_decode(stream_get_contents(STDIN), true);
function sys_get_temp_dir() { return $GLOBALS['fixture']['tempDir']; }
function mail($to, $subject, $body, $headers) {
    $GLOBALS['mailCalls'][] = compact('to', 'subject', 'body', 'headers');
    if (($GLOBALS['fixture']['transport'] ?? '') === 'throw') throw new \RuntimeException('Mock mail failure');
    return $GLOBALS['fixture']['transport'] ?? true;
}
$_POST = $fixture['fields'];
$_SERVER = array_merge(['REQUEST_METHOD' => 'POST', 'HTTP_HOST' => 'www.tradesmanpainting.com',
    'HTTP_ORIGIN' => 'https://www.tradesmanpainting.com', 'REMOTE_ADDR' => '192.0.2.1'], $fixture['server'] ?? []);
putenv('CONTACT_FROM_EMAIL=website@tradesmanpainting.com');
register_shutdown_function(function () {
    fwrite(STDERR, "\nTEST_RESULT:" . json_encode(['status' => http_response_code(), 'calls' => $GLOBALS['mailCalls'] ?? []]));
});
require $fixture['endpoint'];
`;

const contact = { source: "Contact Us", name: "Test Customer", email: "customer@example.com", phone: "4155550100", subject: "Project question", message: "Please quote my drywall repair." };
const home = { source: "Home Page", name: "Test Customer", email: "customer@example.com", service: "Interior Painting", location: "Novato", message: "Walls & ceiling\nTwo rooms." };

test("contact endpoint validation, delivery, failure, and abuse protection", async (t) => {
  const tempDir = mkdtempSync(path.join(testsDirectory, ".contact-test-"));
  let address = 0;
  function request(fields, options = {}) {
    const result = spawnSync("php", ["-r", bootstrap], {
      input: JSON.stringify({ endpoint, tempDir, fields, ...options, server: { REMOTE_ADDR: `192.0.2.${++address}`, ...options.server } }),
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr || result.error?.message);
    const diagnostic = JSON.parse(result.stderr.split("TEST_RESULT:").at(-1));
    return { ...diagnostic, body: JSON.parse(result.stdout) };
  }

  try {
    await t.test("both forms send all fields to the fixed recipients with visitor Reply-To", () => {
      for (const fields of [contact, home]) {
        const result = request(fields);
        assert.equal(result.status, 200);
        assert.equal(result.body.success, true);
        assert.equal(result.calls.length, 1);
        const mail = result.calls[0];
        assert.equal(mail.to, "tradesmanpainting@gmail.com, nebula@digitalguider.com");
        assert.equal(mail.headers["Reply-To"], fields.email);
        assert.equal(mail.headers.From, "Tradesman Website <website@tradesmanpainting.com>");
        assert.ok(mail.body.includes(fields.source));
        assert.ok(mail.body.includes(fields.name));
        assert.ok(mail.body.includes(fields.location || fields.subject));
        assert.ok(mail.body.includes(fields.service || fields.message));
      }
    });

    await t.test("invalid and incomplete fields never reach the mail transport", () => {
      const invalid = [
        { ...contact, name: "   " }, { ...contact, email: "bad-email" },
        { ...contact, email: "a@example.com\r\nBcc: attacker@example.com" },
        { ...contact, email: ["customer@example.com"] }, { ...contact, name: ["Customer"] },
        { ...contact, message: "" }, { ...contact, message: "x".repeat(5001) },
        { ...contact, source: "other" }, { ...home, service: "" }, { ...home, location: "" },
      ];
      for (const fields of invalid) {
        const result = request(fields);
        assert.equal(result.status, 422);
        assert.equal(result.body.success, false);
        assert.equal(result.calls.length, 0);
      }
    });

    await t.test("GET, external origins, and oversized requests are rejected", () => {
      for (const [server, status] of [
        [{ REQUEST_METHOD: "GET" }, 405],
        [{ HTTP_ORIGIN: "https://other.example" }, 403],
        [{ CONTENT_LENGTH: 20001 }, 413],
      ]) {
        const result = request(contact, { server });
        assert.equal(result.status, status);
        assert.equal(result.calls.length, 0);
      }
    });

    await t.test("spam trap does not send mail", () => {
      const result = request({ ...contact, website: "spam.example" });
      assert.equal(result.status, 200);
      assert.equal(result.calls.length, 0);
    });

    await t.test("mail rejection and transport exceptions return an error instead of success", () => {
      for (const transport of [false, "throw"]) {
        const result = request(contact, { transport });
        assert.equal(result.status, 503);
        assert.equal(result.body.success, false);
        assert.equal(result.calls.length, 1);
      }
    });

    await t.test("the sixth attempt from one IP is blocked", () => {
      const server = { REMOTE_ADDR: "198.51.100.1" };
      for (let attempt = 0; attempt < 5; attempt++) assert.equal(request(contact, { server }).status, 200);
      const result = request(contact, { server });
      assert.equal(result.status, 429);
      assert.equal(result.calls.length, 0);
    });
  } finally {
    // Verify the absolute cleanup target is the test directory we just created.
    assert.equal(path.dirname(path.resolve(tempDir)), testsDirectory);
    assert.ok(path.basename(tempDir).startsWith(".contact-test-"));
    rmSync(tempDir, { recursive: true, force: true });
  }
});
