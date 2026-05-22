(function () {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  const heroVideo = document.querySelector(".hero-video");

  // Navbar: фон при скролле
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 60);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Появление блоков при скролле
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });

  // Форма обратной связи (демо без сервера)
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      contactForm.reset();
      formNote.hidden = false;
      setTimeout(function () {
        formNote.hidden = true;
      }, 5000);
    });
  }

  // Автовоспроизведение один раз, затем остановка на последнем кадре
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.loop = false;

    heroVideo.addEventListener("ended", function () {
      heroVideo.pause();
    });

    var playPromise = heroVideo.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(function () {});
    }
  }
})();
