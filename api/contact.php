<?php
declare(strict_types=1);

namespace Tradesman\Contact;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, bool $success, string $message): void
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Please submit the contact form using POST.');
}

// Browser submissions must come from this website. Non-browser callers are
// also subject to validation, the honeypot, and the per-IP rate limit below.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST);
    $requestHost = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);
    if (!$originHost || !$requestHost || strcasecmp($originHost, $requestHost) !== 0) {
        respond(403, false, 'Please submit your request from our website.');
    }
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) {
    respond(413, false, 'Your message is too long. Please shorten it and try again.');
}

$limits = ['name' => 120, 'email' => 254, 'phone' => 50, 'subject' => 200,
    'service' => 150, 'location' => 250, 'message' => 5000, 'source' => 30, 'website' => 200];
$fields = [];
foreach ($limits as $key => $limit) {
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || strlen($value) > $limit || strpos($value, "\0") !== false) {
        respond(422, false, 'Please check your form fields and shorten any long entries.');
    }
    $fields[$key] = trim($value);
}

if ($fields['website'] !== '') {
    respond(200, true, 'Request submitted.');
}

if (!in_array($fields['source'], ['Home Page', 'Contact Us'], true)) {
    respond(422, false, 'Please submit your request using our contact form.');
}
if ($fields['name'] === '' || !filter_var($fields['email'], FILTER_VALIDATE_EMAIL)
    || preg_match('/[\r\n]/', $fields['email'])) {
    respond(422, false, 'Please enter your name and a valid email address.');
}
if ($fields['source'] === 'Home Page' && ($fields['service'] === '' || $fields['location'] === '')) {
    respond(422, false, 'Please select a service and enter your location.');
}
if ($fields['source'] === 'Contact Us' && $fields['message'] === '') {
    respond(422, false, 'Please enter your message.');
}

// Keep counters outside the public web directory. Only trust the server's
// client address, never an arbitrary X-Forwarded-For header.
$rateKey = hash('sha256', __DIR__ . '|' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
$rateFile = @fopen(sys_get_temp_dir() . '/tradesman-contact-' . $rateKey . '.json', 'c+');
if (!$rateFile || !flock($rateFile, LOCK_EX)) {
    if ($rateFile) fclose($rateFile);
    respond(503, false, 'The contact service is temporarily unavailable. Please call (415) 504-4968.');
}
$now = time();
$recent = json_decode(stream_get_contents($rateFile), true);
$recent = is_array($recent) ? array_values(array_filter($recent, static function ($time) use ($now) {
    return is_int($time) && $time > $now - 600;
})) : [];
if (count($recent) >= 5) {
    flock($rateFile, LOCK_UN);
    fclose($rateFile);
    header('Retry-After: 600');
    respond(429, false, 'Too many requests. Please wait ten minutes or call (415) 504-4968.');
}
$recent[] = $now;
rewind($rateFile);
ftruncate($rateFile, 0);
$stored = fwrite($rateFile, json_encode($recent));
fflush($rateFile);
flock($rateFile, LOCK_UN);
fclose($rateFile);
if ($stored === false) {
    respond(503, false, 'The contact service is temporarily unavailable. Please call (415) 504-4968.');
}

// These addresses are server-controlled; visitors cannot change recipients or
// inject headers. Set CONTACT_FROM_EMAIL on the server to use another mailbox.
$recipients = 'tradesmanpainting@gmail.com, nebula@digitalguider.com';
$sender = getenv('CONTACT_FROM_EMAIL') ?: 'website@tradesmanpainting.com';
if (!filter_var($sender, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $sender)) {
    error_log('Tradesman contact form: invalid CONTACT_FROM_EMAIL.');
    respond(503, false, 'The contact service is temporarily unavailable. Please call (415) 504-4968.');
}
$subject = $fields['source'] === 'Home Page' ? 'Free quote request - Tradesman website' : 'Contact request - Tradesman website';
$lines = ['New inquiry from the ' . $fields['source'], ''];
foreach (['name', 'email', 'phone', 'subject', 'service', 'location', 'message'] as $key) {
    if ($fields[$key] !== '') {
        $lines[] = ucfirst($key) . ': ' . $fields[$key];
    }
}
$headers = [
    'From' => 'Tradesman Website <' . $sender . '>',
    'Reply-To' => $fields['email'],
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'quoted-printable',
];

try {
    $sent = function_exists('mail') && @mail($recipients, $subject, quoted_printable_encode(implode("\r\n", $lines)), $headers);
} catch (\Throwable $error) {
    $sent = false;
}
if (!$sent) {
    error_log('Tradesman contact form: hosting mail service did not accept the message.');
    respond(503, false, "We couldn't send your request. Please try again or call (415) 504-4968.");
}

// mail() confirms acceptance by the hosting mail service, not inbox delivery.
respond(200, true, 'Request submitted.');
