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
        <h1 id="hero-title"><span class="hero-white"> Hi I'm Lukman,</span><span class="hero-blue">Creative Developer</span><span class="hero-purple">&amp; Digital Designer.</span></h1>
        <p class="hero-statement">I design, develop and bring thoughtful digital experiences to life through code, creativity, and motion.</p>
        <div class="hero-links"><a class="pill-link pill-primary magnetic" href="#work">Explore selected work <span>↘</span></a><a class="pill-link pill-outline magnetic" href="#contact">Get in touch <span>↗</span></a></div>
      </div>
    </div>
    <div class="hero-foot"><span>SCROLL TO DISCOVER</span><span class="foot-rule"></span><span>SYLHET, BANGLADESH</span></div>
  </section>

  <section class="about-section section-wrap" id="about">
    <div class="section-marker reveal"><span>01</span><span>THE PERSON BEHIND THE PIXELS</span></div>
    <div class="about-layout">
      <div class="about-photo-stage reveal">
        <div class="photo-backplate" aria-hidden="true"></div>
        <div class="photo-frame">
          <div class="photo-placeholder" role="img" aria-label="Profile photo placeholder. Add your portrait at assets/images/profile.jpg."><span>LA</span><i></i></div><img class="profile-photo" data-parallax-layer src="assets/images/profile.jpg" alt="Portrait of Lukman Hussen" loading="lazy" decoding="async">
        </div><span class="photo-index">FIG. 01 &nbsp; / &nbsp; LUKMAN HUSSEN</span>
        <div class="photo-note"><span>SYLHET</span><span>BANGLADESH</span><i>↗</i></div>
      </div>
      <div class="about-copy reveal">
        <p class="about-eyebrow">A CREATIVE PRACTICE, ROOTED IN CURIOSITY</p>
        <h2 class="about-display">Designing<br>with <span class="outline-type">feeling.</span></h2>
        <p class="about-lead">I'm Lukman Hussen, a creative developer interested in the intersection of technology, design, and motion.</p>
        <p>I build digital experiences that combine functionality with visual storytelling. I enjoy finding the point where an interface feels intuitive, a visual has a distinct voice, and the small details work together as one idea.</p>
        <p>My practice moves between web development, graphic design, and motion. I bring technical structure and visual thinking together to create digital work that feels considered, useful, and alive.</p><span class="about-coordinates">CREATIVE DEVELOPER &nbsp; · &nbsp; SYLHET, BANGLADESH</span>
      </div>
    </div>
  </section>

  <section class="work-section" id="work">
    <div class="section-wrap">
      <div class="section-marker reveal"><span>02</span><span>SELECTED WORK / AN OPEN INDEX</span><span class="marker-count">03 / PROJECTS</span></div>
      <div class="work-heading reveal">
        <h2>Worked <span></span> on<span class="lime-dot"></span></span></h2>
        <p>A collection of digital experiences shaped by development, design, and creative thinking.</p>
      </div>
      <div class="exhibition">

        <!-- PROJECT 01: ON THE WAY -->
        <article class="exhibit exhibit-feature reveal">
          <div class="exhibit-art exhibit-art-one project-thumbnail">
            <img src="assets/images/projects/on-the-way.png" alt="ON THE WAY academic platform project screenshot" loading="lazy" decoding="async">
            <span class="project-thumbnail-arrow" aria-hidden="true">↗</span>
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
              <span>PERSONAL PROJECT ↗</span>
            </div>
          </div>
        </article>

        <!-- PROJECT 02: GADGETX -->
        <article class="exhibit exhibit-secondary reveal">
          <div class="exhibit-art exhibit-art-two project-thumbnail">
            <img src="assets/images/projects/gadgetx.png" alt="GadgetX technology store and repair project screenshot" loading="lazy" decoding="async">
            <span class="project-thumbnail-arrow" aria-hidden="true">↗</span>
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
              <span>PERSONAL PROJECT ↗</span>
            </div>
          </div>
        </article>

        <!-- PROJECT 03: PERSONAL PORTFOLIO -->
        <article class="exhibit exhibit-feature reveal">
          <div class="exhibit-art exhibit-art-one project-thumbnail">
            <img src="assets/images/projects/personal-portfolio.png" alt="Personal Portfolio website project screenshot" loading="lazy" decoding="async">
            <span class="project-thumbnail-arrow" aria-hidden="true">↗</span>
          </div>

          <div class="exhibit-info">
            <div class="exhibit-title">
              <span>03 / CREATIVE DEVELOPMENT</span>
              <span>LIVE PROJECT</span>
            </div>

            <h3>Personal Portfolio<span class="lime-dot">.</span></h3>

            <p>A personal portfolio showcasing my work across web development, graphic design, and creative digital experiences.</p>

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
      <p class="exhibition-note"><span>↗</span> Each project is an invitation to look closer. Real work only; no invented clients, results, or credits.</p>
    </div>
  </section>

  <section class="motion-section" id="motion">
    <div class="section-wrap">
      <div class="section-marker reveal"><span>03</span><span>THE MOTION PICTURE</span><span class="marker-count">03 / STUDIES</span></div>
      <div class="motion-intro reveal">
        <h2>Let the idea<br><span>move.</span></h2>
        <p>A moving image studio for animation, identity, and visual experiments.<br>Previews can be connected as your work is ready to share.</p>
      </div>
      <div class="motion-filters" role="group" aria-label="Filter motion work"><button class="filter-button active" type="button" data-filter="all">ALL WORK <span>03</span></button><button class="filter-button" type="button" data-filter="motion">MOTION GRAPHICS</button><button class="filter-button" type="button" data-filter="logo">LOGO ANIMATION</button><button class="filter-button" type="button" data-filter="experimental">EXPERIMENTAL</button></div>
      <div class="motion-gallery">

        <?php
        $reels = [
          [
            'motion',
            '01',
            'MOTION GRAPHICS',
            'Motion Graphics',
            'motion-reel',
            'assets/videos/motion-graphics/lukman_01_motion_graphics.mp4'
          ],
          [
            'logo',
            '02',
            'LOGO ANIMATION',
            'Logo Animation',
            'logo-reel',
            'assets/videos/motion-graphics/lukman_02_logo_animation.mp4'
          ],
          [
            'experimental',
            '03',
            'CREATIVE EXPERIMENTS',
            'Creative Experiments',
            'promo-reel',
            'assets/videos/motion-graphics/lukman_03_creative_experiments.mp4'
          ]
        ];

        foreach ($reels as $reel):
        ?>

          <article class="reel-card reveal"
            data-category="<?= e($reel[0]) ?>"
            data-title="<?= e($reel[3]) ?>"
            data-mp4="<?= e($reel[5]) ?>">

            <div class="reel-topline">
              <span><?= e($reel[1]) ?> / <?= e($reel[2]) ?></span>
              <span>PERSONAL WORK ↗</span>
            </div>

            <div class="reel-stage <?= e($reel[4]) ?>">

              <video
                class="reel-video"
                src="<?= e($reel[5]) ?>"
                muted
                loop
                playsinline
                preload="none"
                aria-label="<?= e($reel[3]) ?>">
              </video>

            </div>

            <div class="reel-caption">
              <strong><?= e($reel[3]) ?></strong>
              <span>MOTION STUDY · 2026</span>
            </div>

          </article>

        <?php endforeach; ?>

      </div>
      <p class="filter-empty" hidden>No reel in this category yet. Add a real preview to bring this section to life.</p>
    </div>
  </section>

  <section class="capabilities-section section-wrap" id="capabilities">
    <div class="section-marker reveal"><span>04</span><span>CAPABILITIES / TOOLS & THINKING</span></div>
    <div class="capabilities-heading reveal">
      <h2>Good with<br><span>both sides.</span></h2>
      <p>From a responsive interface to a visual idea in motion, I bring practical development and creative thinking into the same process.</p>
    </div>
    <div class="capabilities-grid">
      <div class="capability-column reveal">
        <div class="capability-label"><span>01 / DEVELOPMENT</span><span>BUILD</span></div>
        <p>Structure that works.<br>Details that feel right.</p>
        <div class="capability-list"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>PHP</span><span>MySQL</span><span>Responsive Web Design</span><span>Database Management</span><span>Frontend & Backend</span></div>
      </div>
      <div class="capability-column creative-capability reveal">
        <div class="capability-label"><span>02 / CREATIVE</span><span>EXPRESS</span></div>
        <p>Shape the feeling.<br>Tell it in motion.</p>
        <div class="capability-list"><span>Motion Graphics</span><span>Graphic Design</span><span>Visual Storytelling</span><span>Creative Content Design</span><span>Digital Design</span></div>
      </div>
    </div>
  </section>

  <section class="background-section">
    <div class="section-wrap background-layout">
      <div class="section-marker reveal"><span>05</span><span>BACKGROUND / STILL IN MOTION</span></div>
      <div class="background-heading reveal">
        <h2>Curious by<br><span>nature.</span></h2>
        <p>A growing practice shaped by making, learning, and keeping an open mind.</p>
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
          <p>PHP · MySQL · JavaScript · Laravel · React</p>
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
      <div class="section-marker reveal"><span>06</span><span>CONTACT / START A CONVERSATION</span></div>
      <div class="contact-layout">
        <div class="contact-copy reveal">
          <p class="contact-eyebrow">YOUR IDEA, THE NEXT FRAME</p>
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
<div class="video-modal" id="video-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Motion preview"><button class="modal-close" type="button" aria-label="Close preview">×</button>
  <div class="modal-inner"><video controls playsinline preload="metadata"></video>
    <p class="modal-placeholder" hidden></p>
    <div class="modal-tools"><span class="modal-title"></span><button type="button" class="fullscreen-button">FULL SCREEN ↗</button></div>
  </div>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>