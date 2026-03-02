document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const answer = item.querySelector(".faq-answer");
      const icon = btn.querySelector("span");

      // cerrar otros abiertos (opcional, pero pro)
      document.querySelectorAll(".faq-item").forEach((other) => {
        if (other !== item) {
          other.classList.remove("active");
          other.querySelector(".faq-answer").style.maxHeight = null;
          other.querySelector(".faq-question span").textContent = "+";
        }
      });

      // toggle actual
      item.classList.toggle("active");

      if (item.classList.contains("active")) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        icon.textContent = "–";
      } else {
        answer.style.maxHeight = null;
        icon.textContent = "+";
      }
    });
  });
});
