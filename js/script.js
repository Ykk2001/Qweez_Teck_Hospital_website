// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("show");

    const isExpanded = navMenu.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isExpanded);

    menuToggle.textContent = isExpanded ? "✕" : "☰";
  });

  // Close menu after clicking a link

  const navLinks = navMenu.querySelectorAll("a");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("show");

      menuToggle.textContent = "☰";

      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// =====================================
// 2. COMMON VALIDATION FUNCTIONS
// =====================================

// Check email format

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email);
}

// Check Indian 10-digit mobile number

function isValidPhone(phone) {
  const phonePattern = /^[6-9]\d{9}$/;

  return phonePattern.test(phone);
}

// Display error message

function showError(input, errorElement, message) {
  input.classList.add("invalid");

  input.classList.remove("valid");

  errorElement.textContent = message;
}

// Display valid field

function showValid(input, errorElement) {
  input.classList.remove("invalid");

  input.classList.add("valid");

  errorElement.textContent = "";
}

// Clear validation styles

function clearValidation(form) {
  form.querySelectorAll("input, select, textarea").forEach(function (field) {
    field.classList.remove("invalid", "valid");
  });

  form.querySelectorAll(".error-message").forEach(function (error) {
    error.textContent = "";
  });
}

// Get today's date in local YYYY-MM-DD format

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// =====================================
// 3. APPOINTMENT FORM VALIDATION
// =====================================

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
  const patientName = document.getElementById("patientName");

  const phone = document.getElementById("phone");

  const email = document.getElementById("email");

  const department = document.getElementById("department");

  const preferredDate = document.getElementById("preferredDate");

  const appointmentSuccess = document.getElementById("appointmentSuccess");

  // Prevent selecting past dates

  preferredDate.min = getTodayDate();

  // Validate appointment form on submission

  appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearValidation(appointmentForm);

    appointmentSuccess.hidden = true;

    let isFormValid = true;

    // PATIENT NAME VALIDATION

    if (patientName.value.trim().length < 2) {
      showError(
        patientName,
        document.getElementById("nameError"),
        "Please enter a valid patient name.",
      );

      isFormValid = false;
    } else {
      showValid(patientName, document.getElementById("nameError"));
    }

    // PHONE NUMBER VALIDATION

    if (!isValidPhone(phone.value.trim())) {
      showError(
        phone,
        document.getElementById("phoneError"),
        "Enter a valid 10-digit Indian mobile number.",
      );

      isFormValid = false;
    } else {
      showValid(phone, document.getElementById("phoneError"));
    }

    // EMAIL VALIDATION

    if (!isValidEmail(email.value.trim())) {
      showError(
        email,
        document.getElementById("emailError"),
        "Please enter a valid email address.",
      );

      isFormValid = false;
    } else {
      showValid(email, document.getElementById("emailError"));
    }

    // DEPARTMENT VALIDATION

    if (department.value === "") {
      showError(
        department,
        document.getElementById("departmentError"),
        "Please select a department.",
      );

      isFormValid = false;
    } else {
      showValid(department, document.getElementById("departmentError"));
    }

    // PREFERRED DATE VALIDATION

    if (preferredDate.value === "" || preferredDate.value < getTodayDate()) {
      showError(
        preferredDate,
        document.getElementById("dateError"),
        "Please select today or a future date.",
      );

      isFormValid = false;
    } else {
      showValid(preferredDate, document.getElementById("dateError"));
    }

    // IF FORM IS INVALID

    if (!isFormValid) {
      const firstInvalid = appointmentForm.querySelector(".invalid");

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return;
    }

    // IF FORM IS VALID

    appointmentSuccess.textContent =
      "✓ Appointment request validated successfully! This is a demo only. No patient information has been stored or sent.";

    appointmentSuccess.hidden = false;

    // Clear form after successful validation

    appointmentForm.reset();

    clearValidation(appointmentForm);

    // Restore minimum date after reset

    preferredDate.min = getTodayDate();

    // Scroll to success message

    appointmentSuccess.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  });
}

// =====================================
// 4. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const contactName = document.getElementById("contactName");

  const contactEmail = document.getElementById("contactEmail");

  const subject = document.getElementById("subject");

  const contactMessage = document.getElementById("contactMessage");

  const contactSuccess = document.getElementById("contactSuccess");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearValidation(contactForm);

    contactSuccess.hidden = true;

    let isFormValid = true;

    // NAME VALIDATION

    if (contactName.value.trim().length < 2) {
      showError(
        contactName,
        document.getElementById("contactNameError"),
        "Please enter your name.",
      );

      isFormValid = false;
    } else {
      showValid(contactName, document.getElementById("contactNameError"));
    }

    // EMAIL VALIDATION

    if (!isValidEmail(contactEmail.value.trim())) {
      showError(
        contactEmail,
        document.getElementById("contactEmailError"),
        "Please enter a valid email address.",
      );

      isFormValid = false;
    } else {
      showValid(contactEmail, document.getElementById("contactEmailError"));
    }

    // SUBJECT VALIDATION

    if (subject.value.trim().length < 3) {
      showError(
        subject,
        document.getElementById("subjectError"),
        "Please enter a valid subject.",
      );

      isFormValid = false;
    } else {
      showValid(subject, document.getElementById("subjectError"));
    }

    // MESSAGE VALIDATION

    if (contactMessage.value.trim().length < 5) {
      showError(
        contactMessage,
        document.getElementById("contactMessageError"),
        "Please enter a message of at least 5 characters.",
      );

      isFormValid = false;
    } else {
      showValid(contactMessage, document.getElementById("contactMessageError"));
    }

    // INVALID FORM

    if (!isFormValid) {
      const firstInvalid = contactForm.querySelector(".invalid");

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return;
    }

    // VALID FORM

    contactSuccess.textContent =
      "✓ Your contact form has been validated successfully! This is a demo only. Your message has not been sent or stored.";

    contactSuccess.hidden = false;

    contactForm.reset();

    clearValidation(contactForm);

    contactSuccess.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  });
}
