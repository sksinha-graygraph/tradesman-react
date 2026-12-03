<?php
// Local browser-test router only. Never include this file in public/ or dist/.
// Run: php -S 127.0.0.1:8000 tests/contact-preview-router.php
namespace Tradesman\Contact;

function mail($to, $subject, $body, $headers): bool
{
    // Simulate a slow transport so the disabled/loading state can be checked.
    usleep(1500000);
    return ($_POST['email'] ?? '') !== 'failure@example.com';
}

if (parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) !== '/api/contact.php') {
    http_response_code(404);
    exit;
}

require __DIR__ . '/../public/api/contact.php';
