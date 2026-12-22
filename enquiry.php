<?php
/* TretaWeb enquiry handler.
   Receives the contact form and the quote builder, emails the team, sends the customer a short
   confirmation, and keeps a private backup copy outside the web root.
   Replies with JSON to fetch() and redirects plain form posts back to /contact/. */
declare(strict_types=1);

const TEAM_TO   = 'dhruva@tretaworld.com';
const TEAM_COPY = 'dhruvasandeep@gmail.com';   // second inbox, so an enquiry is seen even when the first can't be opened. '' = off
const MAIL_FROM = 'no-reply@tretaworld.com';   // must be a domain this server may send mail for (SPF)
const FROM_NAME = 'TretaWeb';
const WA_LINK   = 'https://wa.me/971529729294';
const RATE_MAX  = 5;      // accepted enquiries per IP address…
const RATE_WIN  = 3600;   // …per hour
const MIN_MS    = 3000;   // forms sent faster than this after page load are treated as bots

$SERVICES = [
    'website-development-uae'    => 'Website Development',
    'mobile-app-development-uae' => 'Mobile App Development',
    'branding-design-uae'        => 'Branding & Design',
    'managed-it-services-uae'    => 'Managed IT Services',
    'cybersecurity-services-uae' => 'Cybersecurity',
    'cloud-solutions-uae'        => 'Cloud Solutions',
    'ai-business-automation-uae' => 'AI & Business Automation',
    'launch-kit'                 => 'Launch Kit',
    'not-sure'                   => 'Not sure yet',
    'quote-builder'              => 'Quote builder estimate',
];

$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
$privateDir = dirname(__DIR__) . '/.tretaweb-enquiries';   // outside the public folder

function finish(bool $ok, string $error = ''): void
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($ok ? 200 : 422);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        echo json_encode(['ok' => $ok, 'error' => $error]);
    } else {
        header('Location: /contact/#' . ($ok ? 'sent' : 'send-error'), true, 303);
    }
    exit;
}

function cut(string $s, int $max): string
{
    $s = trim($s);
    return function_exists('mb_substr') ? mb_substr($s, 0, $max, 'UTF-8') : substr($s, 0, $max);
}

function len(string $s): int
{
    return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
}

function oneLine(string $s): string
{
    return trim((string) preg_replace('/[\r\n\t\x00-\x1F\x7F]+/u', ' ', $s));
}

function header_text(string $s): string
{
    return function_exists('mb_encode_mimeheader') ? mb_encode_mimeheader($s, 'UTF-8', 'B', "\r\n") : '=?UTF-8?B?' . base64_encode($s) . '?=';
}

function send_mail(string $to, string $subject, string $body, string $replyTo): bool
{
    $headers = implode("\r\n", [
        'From: ' . header_text(FROM_NAME) . ' <' . MAIL_FROM . '>',
        'Reply-To: ' . $replyTo,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'X-Mailer: TretaWeb',
    ]);
    return mail($to, header_text($subject), $body, $headers, '-f' . MAIL_FROM);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit;
}

$in = static function (string $key, int $max): string {
    $v = $_POST[$key] ?? '';
    return is_string($v) ? cut($v, $max) : '';
};

/* spam traps: a filled hidden field, or a form sent within seconds of loading. Bots get a quiet "ok". */
if ($in('website', 200) !== '') finish(true);
$t = (int) $in('t', 20);
$elapsed = (int) round(microtime(true) * 1000) - $t;
if ($t > 0 && $elapsed >= 0 && $elapsed < MIN_MS) finish(true);

$name     = oneLine($in('name', 100));
$email    = oneLine($in('email', 160));
$phone    = oneLine($in('phone', 30));
$service  = $in('service', 40);
$package  = oneLine($in('package', 80));
$message  = $in('message', 3000);
$estimate = $in('estimate', 4000);

if (len($name) < 2) finish(false, 'Please enter your name.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) finish(false, 'Please enter a valid email address.');
if ($phone !== '' && !preg_match('/^[+()\d\s-]{7,20}$/', $phone)) finish(false, 'Please enter a valid phone number.');
if (!isset($SERVICES[$service])) finish(false, 'Please choose a service.');
if ($service === 'quote-builder' && $estimate === '') finish(false, 'The estimate is empty.');
if ($service !== 'quote-builder' && len($message) < 10) finish(false, 'Please add a few words about your project.');

/* rate limit per IP, stored privately */
if (!is_dir($privateDir)) @mkdir($privateDir, 0700, true);
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rl = $privateDir . '/rl-' . hash('sha256', $ip);
$now = time();
$hits = is_file($rl) ? array_filter(array_map('intval', explode(',', (string) @file_get_contents($rl))), static fn ($h) => $h > $now - RATE_WIN) : [];
if (count($hits) >= RATE_MAX) finish(false, 'Too many enquiries from this connection. Please email or WhatsApp us instead.');
$hits[] = $now;
@file_put_contents($rl, implode(',', $hits), LOCK_EX);

$label = $SERVICES[$service];
$when = (new DateTime('now', new DateTimeZone('Asia/Dubai')))->format('j M Y, H:i') . ' (Dubai)';

/* 1. the team */
$body = "New enquiry from web.tretaworld.com\n\n"
    . "Name:    {$name}\n"
    . "Email:   {$email}\n"
    . 'Phone:   ' . ($phone !== '' ? $phone : '-') . "\n"
    . "Service: {$label}\n"
    . ($package !== '' ? "Package: {$package}\n" : '')
    . ($message !== '' ? "\nMessage:\n{$message}\n" : '')
    . ($estimate !== '' ? "\nEstimate:\n{$estimate}\n" : '')
    . "\nSent: {$when}\n"
    . "Reply to this email to answer {$name} directly.\n";

$subject = "New enquiry: {$label} from {$name}";
$sent = send_mail(TEAM_TO, $subject, $body, $email);
$copied = TEAM_COPY !== '' && send_mail(TEAM_COPY, $subject, $body, $email);
$sent = $sent || $copied;

/* backup copy, so an enquiry is never lost to a mail problem */
@file_put_contents(
    $privateDir . '/enquiries.log',
    json_encode(['at' => date('c'), 'mailed' => $sent, 'name' => $name, 'email' => $email, 'phone' => $phone, 'service' => $label, 'package' => $package, 'message' => $message, 'estimate' => $estimate], JSON_UNESCAPED_UNICODE) . "\n",
    FILE_APPEND | LOCK_EX
);

if (!$sent) finish(false, 'We could not send your enquiry.');

/* 2. a short confirmation to the customer. Fixed wording only, so the form can't be used to relay spam. */
$first = cut((string) preg_replace("/[^\p{L}'-]/u", '', explode(' ', $name)[0]), 30);
$ack = 'Hello' . ($first !== '' ? " {$first}" : '') . ",\n\n"
    . "Thanks for contacting TretaWeb. We've received your enquiry about {$label}, and a person will reply within one business day.\n\n"
    . "If it's urgent, you can WhatsApp us on +971 52 972 9294: " . WA_LINK . "\n\n"
    . "TretaWeb, a Treta World company\n"
    . "https://web.tretaworld.com\n";
send_mail($email, "We've received your enquiry | TretaWeb", $ack, TEAM_COPY !== '' ? TEAM_TO . ', ' . TEAM_COPY : TEAM_TO);

finish(true);
