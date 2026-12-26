// =====================================
// TYPED ROLE ANIMATION
// =====================================

if (window.Typed && document.querySelector("#typed-role")) {
  new Typed("#typed-role", {
    strings: [
      "Software Engineer",
      "Front-End Developer",
      "React JS Developer",
      "UI/UX Designer"
    ],
    typeSpeed: 48,
    backSpeed: 28,
    backDelay: 1300,
    loop: true,
    smartBackspace: true
  });
}


// =====================================
// NAVBAR: SCROLL EFFECT
// =====================================

const navbar = document.querySelector(".navbar");

function updateNavbar() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }
}

updateNavbar();

window.addEventListener("scroll", updateNavbar, {
  passive: true
});


// =====================================
// CLOSE MOBILE NAVBAR AFTER CLICK
// =====================================

document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector("#navbar");

    if (
      menu &&
      menu.classList.contains("show") &&
      window.bootstrap
    ) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});


// =====================================
// ACTIVE NAVIGATION LINK ON SCROLL
// =====================================

const pageSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  pageSections.forEach((section) => {
    sectionObserver.observe(section);
  });
}


// =====================================
// SCROLL REVEAL ANIMATIONS
// =====================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealItems.forEach((item) => {
    revealObserver.observe(item);
  });

} else {
  revealItems.forEach((item) => {
    item.classList.add("active");
  });
}


// =====================================
// DYNAMIC FOOTER YEAR
// =====================================

const yearElement = document.querySelector("#current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}



/* =========================================
   OPTIMIZED LAVENDER PARTICLE BACKGROUND
========================================= */

const particleCanvas = document.getElementById("particleCanvas");
const particleCtx = particleCanvas?.getContext("2d", {
  alpha: true
});

if (particleCanvas && particleCtx) {

  let particles = [];
  let animationFrame = null;
  let lastFrameTime = 0;

  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Lightweight settings
  const particleSettings = {
    count: isMobile ? 38 : 110,
    minSize: 1,
    maxSize: isMobile ? 1.6 : 2.2,
    speed: isMobile ? 0.12 : 0.20,
    fps: isMobile ? 30 : 60
  };

  const frameInterval = 1000 / particleSettings.fps;

  // Soft glowing sparkle effect
  function drawSparkle(particle, opacity) {

    const { x, y, size } = particle;

    particleCtx.save();

    particleCtx.globalAlpha = opacity;
    particleCtx.strokeStyle = "rgba(205, 185, 255, 0.9)";
    particleCtx.fillStyle = "rgba(225, 210, 255, 1)";

    particleCtx.shadowBlur = 4;
    particleCtx.shadowColor = "rgba(167, 139, 250, 0.55)";
    particleCtx.lineWidth = 0.7;

    particleCtx.beginPath();
    particleCtx.moveTo(x, y - size * 2.2);
    particleCtx.lineTo(x, y + size * 2.2);

    particleCtx.moveTo(x - size * 2.2, y);
    particleCtx.lineTo(x + size * 2.2, y);

    particleCtx.stroke();

    particleCtx.beginPath();
    particleCtx.arc(x, y, size * 0.65, 0, Math.PI * 2);
    particleCtx.fill();

    particleCtx.restore();
  }

  function resizeParticleCanvas() {

    // Lower pixel density on mobile
    const dpr = isMobile
      ? 1
      : Math.min(window.devicePixelRatio || 1, 1.5);

    particleCanvas.width = Math.floor(
      window.innerWidth * dpr
    );

    particleCanvas.height = Math.floor(
      window.innerHeight * dpr
    );

    particleCanvas.style.width = `${window.innerWidth}px`;
    particleCanvas.style.height = `${window.innerHeight}px`;

    particleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();
    drawStaticParticles();

  }

  function createParticles() {

    particles = [];

    for (let i = 0; i < particleSettings.count; i++) {

      particles.push({

        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,

        size:
          Math.random() *
          (particleSettings.maxSize - particleSettings.minSize) +
          particleSettings.minSize,

        speedX: (Math.random() - 0.5) * particleSettings.speed,
        speedY: (Math.random() - 0.5) * particleSettings.speed,

        opacity: Math.random() * 0.35 + 0.20,

        phase: Math.random() * Math.PI * 2

      });

    }

  }

  // Draw particles without continuous animation
  function drawStaticParticles() {

    particleCtx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

    particles.forEach((particle) => {
      drawSparkle(particle, particle.opacity);
    });

    particleCtx.globalAlpha = 1;

  }

  function animateParticles(timestamp = 0) {

    if (document.hidden) {
      animationFrame = null;
      return;
    }

    if (timestamp - lastFrameTime < frameInterval) {
      animationFrame = requestAnimationFrame(animateParticles);
      return;
    }

    lastFrameTime = timestamp;

    particleCtx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

    particles.forEach((particle) => {
      // Gentle twinkling effect
      const pulse =
        Math.sin(timestamp * 0.001 + particle.phase) * 0.12;

      const opacity = Math.max(
        0.15,
        particle.opacity + pulse
      );

      drawSparkle(particle, opacity);


      // Move particles
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      // Screen wrapping
      if (particle.x < -5) {
        particle.x = window.innerWidth + 5;
      }

      if (particle.x > window.innerWidth + 5) {
        particle.x = -5;
      }

      if (particle.y < -5) {
        particle.y = window.innerHeight + 5;
      }

      if (particle.y > window.innerHeight + 5) {
        particle.y = -5;
      }

    });

    particleCtx.globalAlpha = 1;

    animationFrame = requestAnimationFrame(animateParticles);

  }

  function startParticles() {

    if (reducedMotion || document.hidden || animationFrame !== null) {
      return;
    }

    lastFrameTime = 0;
    animationFrame = requestAnimationFrame(animateParticles);

  }

  function stopParticles() {

    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

  }

  // Pause animation when browser tab is hidden
  document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
      stopParticles();
    } else if (!reducedMotion) {
      startParticles();
    }

  });

  // Resize canvas
  let resizeTimer;

  window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

      resizeParticleCanvas();

    }, 150);

  }, { passive: true });

  // Initial setup
  resizeParticleCanvas();

  if (!reducedMotion) {
    startParticles();
  }

}



// =========================================
// INTRO ANIMATION - PORTFOLIO
// =========================================

(async function portfolioIntro() {

  const overlay = document.querySelector("#introOverlay");

  const introText = document.querySelector("#introText");

  const isMobile = window.matchMedia("(max-width: 991px)").matches;

  const heroPortrait = isMobile
    ? document.querySelector(".hero-portrait-mobile")
    : document.querySelector(".hero-portrait");

  const heroImage = heroPortrait
    ? heroPortrait.querySelector(".hero-portrait-ring")
    : null;


  if (!overlay || !introText || !heroPortrait || !heroImage) {

    if (overlay) overlay.remove();

    document.body.classList.remove("intro-active");

    return;

  }


  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    overlay.remove();

    document.body.classList.remove("intro-active");

    return;

  }


  window.scrollTo(0, 0);


  const wait = (duration) =>
    new Promise((resolve) => setTimeout(resolve, duration));


  const message = "WELCOME TO MY PORTFOLIO";


  // =====================================
  // CREATE INTRO PORTRAIT
  // =====================================

  const movingPortrait = heroImage.cloneNode(true);

  movingPortrait.classList.add(
    "intro-flight-portrait",
    "is-floating"
  );

  movingPortrait.setAttribute("aria-hidden", "true");


  const clonedImage = movingPortrait.querySelector("img");

  if (clonedImage) {
    clonedImage.loading = "eager";
  }


  // Larger intro portrait

  const startSize = Math.min(
    340,
    window.innerWidth * 0.84
  );


  const startLeft =
    (window.innerWidth - startSize) / 2;


  const startTop =
    window.innerHeight * 0.40;


  movingPortrait.style.width = `${startSize}px`;

  movingPortrait.style.height = `${startSize}px`;

  movingPortrait.style.left = `${startLeft}px`;

  movingPortrait.style.top = `${startTop}px`;


  document.body.appendChild(movingPortrait);


  // Hide original Hero image temporarily

  heroPortrait.classList.add("intro-hidden");


  // =====================================
  // SMOOTH WELCOME TEXT TYPING
  // =====================================

  async function typeWelcomeText() {

    for (let i = 0; i < message.length; i++) {

      introText.textContent = message.substring(0, i + 1);

      await new Promise(resolve => {
        setTimeout(resolve, 27);
      });

    }

  }

  await typeWelcomeText();


  await wait(350);


  // =====================================
  // ERASE WELCOME TEXT
  // =====================================

  for (let i = message.length; i >= 0; i--) {

    introText.textContent = message.substring(0, i);

    await wait(16);

  }


  // =====================================
  // HIDE INTRO TEXT
  // =====================================

  const introTitle = document.querySelector(".intro-title");

  if (introTitle) {
    introTitle.style.opacity = "0";
  }


  // Stop portrait floating

  movingPortrait.classList.remove("is-floating");


  // =====================================
  // MOVE PORTRAIT TO HERO POSITION
  // =====================================

  const target = heroImage.getBoundingClientRect();


  // Fade overlay while portrait moves

  overlay.classList.add("hide");


  const movement = movingPortrait.animate(

    [

      {

        left: `${startLeft}px`,

        top: `${startTop}px`,

        width: `${startSize}px`,

        height: `${startSize}px`,

        transform: "translateY(0)"

      },

      {

        left: `${target.left}px`,

        top: `${target.top}px`,

        width: `${target.width}px`,

        height: `${target.height}px`,

        transform: "translateY(0)"

      }

    ],

    {

      duration: 1150,

      easing: "cubic-bezier(0.22, 1, 0.36, 1)",

      fill: "forwards"

    }

  );


  try {

    await movement.finished;

  } catch (error) {

    // Continue cleanup if animation is interrupted

  }


  // =====================================
  // CLEANUP
  // =====================================

  heroPortrait.classList.remove("intro-hidden");

  movingPortrait.remove();

  overlay.remove();

  document.body.classList.remove("intro-active");

})();