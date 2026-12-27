<?php

declare(strict_types=1);
session_start();

if (empty($_SESSION['csrf_token'])) {
  $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

$formStatus = $_SESSION['form_status'] ?? '';
unset($_SESSION['form_status']);

function e(string $value): string
{
  return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$mailConfigPath = __DIR__ . '/config/mail.php';
$mailConfigured = is_file($mailConfigPath);

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['form_action'] ?? '') === 'contact') {
  $token = (string)($_POST['csrf_token'] ?? '');
  $name = trim((string)($_POST['name'] ?? ''));
  $email = trim((string)($_POST['email'] ?? ''));
  $subject = trim((string)($_POST['subject'] ?? ''));
  $message = trim((string)($_POST['message'] ?? ''));
  $website = trim((string)($_POST['website'] ?? ''));

  if (!hash_equals((string)$_SESSION['csrf_token'], $token)) {
    $formStatus = 'error';
  } elseif ($website !== '') {
    $formStatus = 'success';
  } elseif ($name === '' || strlen($name) > 100 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254 || $subject === '' || strlen($subject) > 150 || $message === '' || strlen($message) > 5000) {
    $formStatus = 'error';
  } elseif (!$mailConfigured) {
    $formStatus = 'unconfigured';
  } else {
    try {
      $mailConfig = require $mailConfigPath;
      require __DIR__ . '/vendor/autoload.php';

      $mail = new PHPMailer\PHPMailer\PHPMailer(true);
      $mail->isSMTP();
      $mail->Host = $mailConfig['host'];
      $mail->SMTPAuth = true;
      $mail->Username = $mailConfig['username'];
      $mail->Password = $mailConfig['password'];
      $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
      $mail->Port = $mailConfig['port'];
      $mail->setFrom($mailConfig['username'], 'Portfolio Contact');
      $mail->addAddress($mailConfig['recipient']);
      $mail->addReplyTo($email, $name);
      $mail->Subject = 'Portfolio enquiry: ' . $subject;
      $mail->Body = "Name: {$name}\nEmail: {$email}\n\nMessage:\n{$message}";
      $mail->send();
      $formStatus = 'success';
    } catch (\Throwable $exception) {
      error_log('Portfolio contact form error: ' . $exception->getMessage());
      $formStatus = 'error';
    }
  }

  $_SESSION['form_status'] = $formStatus;
  header('Location: #contact', true, 303);
  exit;
}

require __DIR__ . '/includes/header.php';
?>
<div
  id="portfolio-root"
  data-csrf-token="<?= e((string)$_SESSION['csrf_token']) ?>"
  data-form-status="<?= e((string)$formStatus) ?>"
  data-mail-configured="<?= $mailConfigured ? 'true' : 'false' ?>">
  <noscript><p class="section-wrap">Enable JavaScript to view this portfolio.</p></noscript>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
