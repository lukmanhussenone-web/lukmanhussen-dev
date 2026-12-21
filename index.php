<?php

declare(strict_types=1);
session_start();
if (empty($_SESSION['csrf_token'])) $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
$formStatus = $_SESSION['form_status'] ?? '';
unset($_SESSION['form_status']);
function e(string $value): string
{
  return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['form_action'] ?? '') === 'contact') {
  $token = (string)($_POST['csrf_token'] ?? '');
  $name = trim((string)($_POST['name'] ?? ''));
  $email = trim((string)($_POST['email'] ?? ''));
  $subject = trim((string)($_POST['subject'] ?? ''));
  $message = trim((string)($_POST['message'] ?? ''));
  $website = trim((string)($_POST['website'] ?? ''));
  if (!hash_equals((string)$_SESSION['csrf_token'], $token)) $formStatus = 'error';
  elseif ($website !== '') $formStatus = 'success';
  elseif ($name === '' || strlen($name) > 100 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254 || $subject === '' || strlen($subject) > 150 || $message === '' || strlen($message) > 5000) $formStatus = 'error';
  else {


    $mailConfig = require __DIR__ . '/config/mail.php';

    require __DIR__ . '/vendor/autoload.php';

    $mail = new PHPMailer\PHPMailer\PHPMailer(true);

    try {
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
    } catch (\Throwable $e) {
      error_log('Contact form error: ' . $e->getMessage());
      $formStatus = 'error';
    }
  }

  $_SESSION['form_status'] = $formStatus;
  header('Location: #contact', true, 303);
  exit;
}
require __DIR__ . '/includes/header.php';
?>
<main id="main">
  <section class="hero section-wrap" id="home" aria-labelledby="hero-title">
    <div class="hero-meta"><span class="availability-badge"><i class="availability-dot"></i> OPEN TO PROJECT ENQUIRIES</span></div>
    <div class="hero-layout">
      <div class="hero-type reveal">
        <h1 id="hero-title"><span class="hero-white">Hi, I'm Lukman,</span> <span class="hero-blue">PHP &amp; Laravel</span> <span class="hero-purple">Web Application Developer.</span></h1>
        <p class="hero-statement">I build responsive business websites, custom management systems, admin dashboards, and database-driven applications for small businesses.</p>
        <div class="hero-links"><a class="pill-link pill-primary magnetic" href="#work">Explore selected work <span>↘</span></a><a class="pill-link pill-outline magnetic" href="#contact">Get in touch <span>↗</span></a></div>
      </div>
    </div>
    <div class="hero-foot"><span>SCROLL TO DISCOVER</span><span class="foot-rule"></span><span>SYLHET, BANGLADESH</span></div>
  </section>

  <section class="about-section section-wrap" id="about">
    <div class="section-marker reveal"><span>01</span><span>ABOUT / DEVELOPER</span></div>
    <div class="about-layout">
      <div class="about-photo-stage reveal">
        <div class="photo-backplate" aria-hidden="true"></div>
        <div class="photo-frame">
          <div class="photo-placeholder" aria-hidden="true"><span>LH</span><i></i></div>
          <picture>
            <source type="image/webp" srcset="assets/images/profile-480.webp 480w, assets/images/profile-800.webp 800w, assets/images/profile-1200.webp 1200w" sizes="(max-width: 780px) 80vw, 400px">
            <img class="profile-photo" data-parallax-layer src="assets/images/profile.jpg" alt="Portrait of Lukman Hussen" loading="lazy" decoding="async">
          </picture>
        </div><span class="photo-index">FIG. &nbsp; / &nbsp; Md Lukman</span>
        <div class="photo-note"><span>SYLHET</span><span>BANGLADESH</span><i>↗</i></div>
      </div>
      <div class="about-copy reveal">
        <p class="about-eyebrow">WEB APPLICATION DEVELOPMENT</p>
        <h2 class="about-display">Building<br>for <span class="outline-type">business.</span></h2>
        <p class="about-lead">I'm Lukman Hussen, a PHP &amp; Laravel Web Application Developer.</p>
        <p>I build responsive business websites and custom management systems for small businesses, with a focus on clear interfaces and practical workflows.</p>
        <p>My work includes admin dashboards and database-driven applications built with PHP, Laravel, and MySQL.</p><span class="about-coordinates">WEB APPLICATION DEVELOPER &nbsp; · &nbsp; SYLHET, BANGLADESH</span>
      </div>
    </div>
  </section>

  <section class="work-section" id="work">
    <div class="section-wrap">
      <div class="section-marker reveal"><span>02</span><span>SELECTED WORK / AN OPEN INDEX</span><span class="marker-count">03 / PROJECTS</span></div>
      <div class="work-heading reveal">
        <h2>Worked on<span class="lime-dot"></span></h2>
        <p>Selected web projects, from management platforms to a personal portfolio.</p>
      </div>
      <div class="exhibition">

        <!-- PROJECT 01: ON THE WAY -->
        <article class="exhibit exhibit-feature reveal">
          <div class="exhibit-art exhibit-art-one project-thumbnail">
            <picture>
              <source type="image/webp" srcset="assets/images/projects/on-the-way-480.webp 480w, assets/images/projects/on-the-way-800.webp 800w, assets/images/projects/on-the-way-1200.webp 1200w" sizes="(max-width: 780px) 90vw, (max-width: 1050px) 45vw, 400px">
              <img src="assets/images/projects/on-the-way.png" alt="ON THE WAY academic platform project screenshot" loading="lazy" decoding="async">
            </picture>
          </div>

          <div class="exhibit-info">
            <div class="exhibit-title">
              <span>01 / WEB DEVELOPMENT</span>
              <span>ONGOING PROJECT</span>
            </div>

            <h3>ON THE WAY<span class="lime-dot">.</span></h3>

            <p>An academic management platform designed to help students organize their studies, manage learning activities, and stay connected with their academic community.</p>

            <div class="exhibit-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JAVASCRIPT</span>
              <span>PHP</span>
              <span>MYSQL</span>
            </div>

            <div class="exhibit-actions">
              <span>IN DEVELOPMENT</span>
              <span>PERSONAL PROJECT</span>
            </div>
          </div>
        </article>

        <!-- PROJECT 02: GADGETX -->
        <article class="exhibit exhibit-secondary reveal">
          <div class="exhibit-art exhibit-art-two project-thumbnail">
            <picture>
              <source type="image/webp" srcset="assets/images/projects/gadgetx-480.webp 480w, assets/images/projects/gadgetx-800.webp 800w, assets/images/projects/gadgetx-1200.webp 1200w" sizes="(max-width: 780px) 90vw, (max-width: 1050px) 45vw, 400px">
              <img src="assets/images/projects/gadgetx.png" alt="GadgetX technology store and repair project screenshot" loading="lazy" decoding="async">
            </picture>
          </div>

          <div class="exhibit-info">
            <div class="exhibit-title">
              <span>02 / WEB DEVELOPMENT</span>
              <span>ONGOING PROJECT</span>
            </div>

            <h3>GadgetX<span class="lime-dot">.</span></h3>

            <p>A technology retail and mobile repair platform designed to bring gadgets, accessories, and repair services together in one digital experience.</p>

            <div class="exhibit-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JAVASCRIPT</span>
              <span>PHP</span>
              <span>MYSQL</span>
            </div>

            <div class="exhibit-actions">
              <span>IN DEVELOPMENT</span>
              <span>PERSONAL PROJECT</span>
            </div>
          </div>
        </article>

        <!-- PROJECT 03: PERSONAL PORTFOLIO -->
        <article class="exhibit exhibit-feature reveal">
          <div class="exhibit-art exhibit-art-one project-thumbnail">
            <picture>
              <source type="image/webp" srcset="assets/images/projects/personal-portfolio-480.webp 480w, assets/images/projects/personal-portfolio-800.webp 800w, assets/images/projects/personal-portfolio-1200.webp 1200w" sizes="(max-width: 780px) 90vw, (max-width: 1050px) 45vw, 400px">
              <img src="assets/images/projects/personal-portfolio.png" alt="Personal Portfolio website project screenshot" loading="lazy" decoding="async">
            </picture>
          </div>

          <div class="exhibit-info">
            <div class="exhibit-title">
              <span>03 / WEB DEVELOPMENT</span>
              <span>LIVE PROJECT</span>
            </div>

            <h3>Personal Portfolio<span class="lime-dot">.</span></h3>

            <p>A personal portfolio showcasing my web development projects and digital work.</p>

            <div class="exhibit-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JAVASCRIPT</span>
              <span>PHP</span>
            </div>

            <div class="exhibit-actions">
              <a href="https://lukmanweb.great-site.net/" target="_blank" rel="noopener noreferrer">LIVE PREVIEW ↗</a>
              <a href="https://github.com/lukmanhussenone-web" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
            </div>
          </div>
        </article>

      </div>
      <p class="exhibition-note"><span>↗</span> Selected personal projects and current development work.</p>
    </div>
  </section>

  <section class="capabilities-section section-wrap" id="capabilities">
    <div class="section-marker reveal"><span>03</span><span>CAPABILITIES / TOOLS & THINKING</span></div>
    <div class="capabilities-heading reveal">
      <h2>Tools &amp;<br><span>capabilities.</span></h2>
      <p>I use web technologies to build responsive interfaces and database-driven applications for small businesses.</p>
    </div>
    <div class="capabilities-grid">
      <div class="capability-column reveal">
        <div class="capability-label"><span>01 / DEVELOPMENT</span><span>BUILD</span></div>
        <p>Main technology stack.</p>
        <div class="capability-list"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>PHP</span><span>MySQL</span><span>Laravel</span></div>
      </div>
      <div class="capability-column creative-capability reveal">
        <div class="capability-label"><span>02 / APPLICATIONS</span><span>BUILD</span></div>
        <p>Business web development.</p>
        <div class="capability-list"><span>Responsive Websites</span><span>Management Systems</span><span>Admin Dashboards</span><span>Database-driven Applications</span></div>
      </div>
    </div>
  </section>

  <section class="background-section" id="background">
    <div class="section-wrap background-layout">
      <div class="section-marker reveal"><span>04</span><span>BACKGROUND / EDUCATION</span></div>
      <div class="background-heading reveal">
        <h2>Curious by<br><span>nature.</span></h2>
        <p>My education and development background.</p>
      </div>
      <div class="background-list reveal">
        <article>
          <span>01 / EDUCATION</span> <br>
          <h3>B.S.S. Honours in Economics</h3>
          <!-- <p>National University, Bangladesh</p> -->
          <span class="background-state">UNDERGRADUATE STUDIES</span>
        </article>
        <article>
          <span>02 / DEVELOPMENT</span>
          <br>
          <h3>Web Developer</h3>
          <p>HTML · CSS · JavaScript · PHP · MySQL · Laravel</p>
        </article>
        <!-- <article><span>03 / LEARNING</span> <br>
          <h3>Always learning</h3>
          <p>Add a course, tool, or area of study only when you’re ready to share it.</p><span class="background-state">EDITABLE ENTRY</span>
        </article> -->
      </div>
    </div>
  </section>

  <section class="contact-section" id="contact">
    <div class="section-wrap">
      <div class="section-marker reveal"><span>05</span><span>CONTACT / START A CONVERSATION</span></div>
      <div class="contact-layout">
        <div class="contact-copy reveal">
          <p class="contact-eyebrow">PROJECT ENQUIRIES</p>
          <h2>Have something<br>interesting<br>in <span>mind?</span></h2>
          <p>Let's turn an idea into something worth experiencing.</p>
          <div class="contact-location"><i></i> SYLHET, BANGLADESH</div>
          <div class="contact-social"><a href="https://www.linkedin.com/in/lukman-hussen-434b87455/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href="https://github.com/lukmanhussenone-web" target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href="https://www.facebook.com/profile.php?id=61551486815876" target="_blank" rel="noopener noreferrer">FACEBOOK ↗</a></div>
        </div>
        <form class="contact-form reveal" method="post" action="#contact"><input type="hidden" name="form_action" value="contact"><input type="hidden" name="csrf_token" value="<?= e((string)$_SESSION['csrf_token']) ?>">
          <div class="hp-field" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
          <div class="form-topline"><span>01 / YOUR MESSAGE</span><span>FIELDS MARKED * ARE REQUIRED</span></div>
          <div class="form-row"><label>Name *<input name="name" required maxlength="100" autocomplete="name" placeholder="Your name"></label><label>Email *<input name="email" type="email" required maxlength="254" autocomplete="email" placeholder="you@example.com"></label></div><label>Subject *<input name="subject" required maxlength="150" placeholder="A little context"></label><label>Message *<textarea name="message" required maxlength="5000" rows="4" placeholder="Tell me what you have in mind..."></textarea></label><button class="send-button magnetic" type="submit">SEND YOUR MESSAGE <span>↗</span></button><?php if ($formStatus): ?><p class="form-status <?= $formStatus === 'success' ? 'success' : 'error' ?>" role="status" aria-live="polite"><?php if ($formStatus === 'success'): ?>Thanks — your message has been received.<?php elseif ($formStatus === 'unconfigured'): ?>The contact form is waiting for an email destination to be configured. Please check back later.<?php else: ?>We couldn't send that message. Check the fields and try again.<?php endif; ?></p><?php endif; ?>
        </form>
      </div>
    </div>
  </section>
</main>
<?php require __DIR__ . '/includes/footer.php'; ?>