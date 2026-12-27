const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

if (filterButtons.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-category");

      menuCards.forEach((card) => {
        if (category === "all" || card.getAttribute("data-category") === category) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });
    });
  });
}
const reservationForm = document.getElementById("reservation-form");

if (reservationForm) {
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const guests = document.getElementById("guests").value.trim();
    const date = document.getElementById("date").value.trim();

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const guestsError = document.getElementById("guests-error");
    const dateError = document.getElementById("date-error");
    const successMsg = document.getElementById("success-msg");

    nameError.textContent = "";
    emailError.textContent = "";
    guestsError.textContent = "";
    dateError.textContent = "";
    successMsg.textContent = "";

    let isValid = true;

    if (name.length < 3) {
      nameError.textContent = "من فضلك اكتب اسمك كامل (3 حروف على الأقل).";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      emailError.textContent = "من فضلك أدخل بريد إلكتروني صحيح.";
      isValid = false;
    }

    if (guests === "" || Number(guests) < 1 || Number(guests) > 20) {
      guestsError.textContent = "عدد الأفراد يجب أن يكون بين 1 و 20.";
      isValid = false;
    }

    if (date === "") {
      dateError.textContent = "من فضلك اختر تاريخ الحجز.";
      isValid = false;
    }

    if (isValid) {
      successMsg.textContent = "تم تأكيد حجزك بنجاح! في انتظارك في بيكو فسفور.";
      reservationForm.reset();
    }
  });
}
const faqQuestions = document.querySelectorAll(".faq-question");

if (faqQuestions.length > 0) {
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      question.parentElement.classList.toggle("open");
    });
  });
}