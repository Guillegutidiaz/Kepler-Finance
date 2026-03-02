// ================= COURSE & MENTORSHIP ACTIONS =================

document.addEventListener("DOMContentLoaded", () => {
  /* ================= COURSE ================= */

  const purchaseCourseBtn = document.getElementById("purchase-course");
  const courseLangSelect = document.getElementById("lang-course");

  if (purchaseCourseBtn) {
    purchaseCourseBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const lang = courseLangSelect
        ? courseLangSelect.value
        : "en";

      window.location.href =
        `checkout.html?product=training&license=one_time&lang=${lang}`;
    });
  }

  /* ================= MENTORSHIP ================= */

  const mentorshipBtn = document.getElementById("request-mentorship");
  const mentorshipTypeSelect = document.getElementById("mentorship-type");
  const mentorshipLangSelect = document.getElementById("lang-mentorship");

  if (mentorshipBtn) {
    mentorshipBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const type = mentorshipTypeSelect
        ? mentorshipTypeSelect.value
        : "qa";

      const lang = mentorshipLangSelect
        ? mentorshipLangSelect.value
        : "en";

      window.location.href =
        `checkout.html?product=mentorship&license=${type}&lang=${lang}`;
    });
  }
});
