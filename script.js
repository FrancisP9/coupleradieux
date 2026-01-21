const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const p = document.getElementById("prenom").value,
    n = document.getElementById("nom").value,
    em = document.getElementById("email").value,
    t = document.getElementById("telephone").value,
    s = document.getElementById("service").value,
    m = document.getElementById("message").value;

  const subject = `Nouvelle demande RDV - ${p} ${n} - ${s}`;
  const body = `DEMANDE DE RENDEZ-VOUS - COUPLES RADIEUX\n\n══════════════════════════════════\n\nCLIENT\n• Prénom: ${p}\n• Nom: ${n}\n• Email: ${em}\n• Téléphone: ${t || "Non renseigné"}\n\nSERVICE: ${s}\n\nMESSAGE:\n${m}\n\n══════════════════════════════════`;

  window.location.href = `mailto:inongafrancis@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  setTimeout(() => {
    document
      .querySelectorAll(".form-row, .form-group, .btn-submit")
      .forEach((el) => (el.style.display = "none"));
    document.getElementById("formSuccess").classList.add("show");
  }, 1000);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});
// Typewriter + Flip Words Animation
const typewriter = document.querySelector(".typewriter");
const flipWordsContainer = document.querySelector(".flip-words-container");

if (typewriter && flipWordsContainer) {
  const text = "Soyez radieux,";
  let i = 0;

  // Cache les flip words au début
  flipWordsContainer.style.opacity = "0";

  // Typewriter effect
  function type() {
    if (i < text.length) {
      typewriter.textContent += text.charAt(i);
      i++;
      setTimeout(type, 80);
    } else {
      // Typewriter terminé
      typewriter.classList.add("done");

      // Affiche les flip words
      setTimeout(() => {
        flipWordsContainer.style.opacity = "1";
        flipWordsContainer.style.transition = "opacity 0.5s ease";

        // Démarre le flip
        startFlipWords();
      }, 300);
    }
  }

  // Flip words animation
  function startFlipWords() {
    const words = flipWordsContainer.querySelectorAll(".flip-word");
    let currentIndex = 0;

    function flipToNext() {
      const current = words[currentIndex];
      const nextIndex = (currentIndex + 1) % words.length;
      const next = words[nextIndex];

      current.classList.remove("active");
      current.classList.add("exit");

      setTimeout(() => {
        current.classList.remove("exit");
        next.classList.add("active");
        currentIndex = nextIndex;
      }, 400);
    }

    setTimeout(() => {
      setInterval(flipToNext, 2500);
    }, 1200);
  }

  // Démarre après 500ms
  setTimeout(type, 500);
}
// Scroll Stack Effect
const scrollStackCards = document.querySelectorAll(".scroll-stack-card");

if (scrollStackCards.length) {
  const stackConfig = {
    baseScale: 0.92,
    scaleIncrement: 0.02,
    stackOffset: 25,
  };

  function updateScrollStack() {
    const viewportHeight = window.innerHeight;
    const triggerPoint = viewportHeight * 0.2;

    scrollStackCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distanceFromTrigger = rect.top - triggerPoint;

      // Calcul du scale
      let scale = 1;
      let translateY = 0;

      if (distanceFromTrigger < 0) {
        // La carte est "sticky" - on applique le scale progressivement
        const progress = Math.min(
          1,
          Math.abs(distanceFromTrigger) / (viewportHeight * 0.5),
        );
        const targetScale =
          stackConfig.baseScale + index * stackConfig.scaleIncrement;
        scale = 1 - progress * (1 - targetScale);

        // Offset pour empiler les cartes
        translateY = index * stackConfig.stackOffset * progress;
      }

      card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
      card.style.zIndex = scrollStackCards.length - index;
    });
  }

  window.addEventListener("scroll", updateScrollStack, { passive: true });
  updateScrollStack();
}
