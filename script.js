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
