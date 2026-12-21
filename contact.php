<?php
// O e-mail que recebe o formulário fica em contact-config.php, fora do repositório.
$to = is_file(__DIR__ . '/contact-config.php') ? (string) require __DIR__ . '/contact-config.php' : '';

$json = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
function finish($ok, $code, $msg) {
  global $json;
  http_response_code($ok && !$json ? 303 : $code);
  if ($json) { header('Content-Type: application/json'); echo json_encode(['ok' => $ok, 'message' => $msg]); }
  elseif ($ok) { header('Location: thank-you.html'); }
  else { header('Content-Type: text/plain; charset=utf-8'); echo $msg; }
  exit;
}
function field($k, $max = 200) {
  $v = $_POST[$k] ?? '';
  if (!is_string($v)) return '';
  return trim(substr(preg_replace('/[\r\n\t]+/', ' ', $v), 0, $max));
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: contact.html'); exit; }
if (field('company_fax') !== '') finish(true, 200, 'Sent'); // robôs de spam

if (!filter_var($to, FILTER_VALIDATE_EMAIL)) finish(false, 500, 'This form is not connected to an inbox yet.');

$name = field('name'); $email = field('email');
$raw = $_POST['message'] ?? '';
$message = is_string($raw) ? trim(substr($raw, 0, 5000)) : '';
if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL))
  finish(false, 422, 'Your name, a valid email address and a message are required.');

$body = "Name: $name\nEmail: $email\nPhone: " . field('phone') . "\nBusiness: " . field('business')
  . "\nWebsite or social page: " . field('link') . "\nInterested in: " . field('service')
  . "\nMonthly ad budget: " . field('budget') . "\n\n$message\n";
// O remetente usa o mesmo domínio do e-mail da agência, para reduzir o risco de cair no spam.
$headers = "From: Seeds of Living Website <$to>\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8";
$subject = '=?UTF-8?B?' . base64_encode("Website inquiry from $name") . '?=';
if (@mail($to, $subject, $body, $headers)) finish(true, 200, 'Sent');
finish(false, 500, 'Your message could not be sent. Please try again in a few minutes.');
