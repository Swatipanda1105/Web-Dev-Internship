const form = document.getElementById("registrationForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const dob = document.getElementById("dob");
const phone = document.getElementById("phone");
const course = document.getElementById("course");
const password = document.getElementById("password");

function setError(input, message) {
  const formGroup = input.parentElement;
  const errorDisplay = formGroup.querySelector(".error-msg");
  formGroup.classList.add("error");
  formGroup.classList.remove("success");
  errorDisplay.textContent = message;
}

function setSuccess(input) {
  const formGroup = input.parentElement;
  const errorDisplay = formGroup.querySelector(".error-msg");
  formGroup.classList.add("success");
  formGroup.classList.remove("error");
  errorDisplay.textContent = "";
}

function validateFullName() {
  const val = fullname.value.trim();
  if (val === "") {
    setError(fullname, "Full name is required.");
    return false;
  } else if (!/^[A-Za-z\s]{3,}$/.test(val)) {
    setError(fullname, "Enter at least 3 letters (alphabets only).");
    return false;
  }
  setSuccess(fullname);
  return true;
}

function validateEmail() {
  const val = email.value.trim();
  if (val === "") {
    setError(email, "Email address is required.");
    return false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    setError(email, "Please enter a valid email (e.g., student@example.com).");
    return false;
  }
  setSuccess(email);
  return true;
}

function validateDOB() {
  const val = dob.value;
  if (val === "") {
    setError(dob, "Please select your date of birth.");
    return false;
  }
  const selectedDate = new Date(val);
  const today = new Date("2026-11-30");
  if (selectedDate > today) {
    setError(dob, "Date of birth cannot be in the future.");
    return false;
  }
  setSuccess(dob);
  return true;
}

function validatePhone() {
  const val = phone.value.trim();
  if (val === "") {
    setError(phone, "Phone number is required.");
    return false;
  } else if (!/^(\+91[\-\s]?)?[6-9]\d{9}$/.test(val)) {
    setError(phone, "Enter a valid 10-digit Indian mobile number.");
    return false;
  }
  setSuccess(phone);
  return true;
}

function validateCourse() {
  if (course.value === "") {
    setError(course, "Please select a course.");
    return false;
  }
  setSuccess(course);
  return true;
}

function validatePassword() {
  const val = password.value;
  if (val === "") {
    setError(password, "Password is required.");
    return false;
  } else if (!/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/.test(val)) {
    setError(password, "Min 8 chars with 1 uppercase, 1 lowercase & 1 number.");
    return false;
  }
  setSuccess(password);
  return true;
}


fullname.addEventListener("blur", validateFullName);
email.addEventListener("blur", validateEmail);
dob.addEventListener("change", validateDOB);
phone.addEventListener("blur", validatePhone);
course.addEventListener("change", validateCourse);
password.addEventListener("blur", validatePassword);


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isNameValid = validateFullName();
  const isEmailValid = validateEmail();
  const isDobValid = validateDOB();
  const isPhoneValid = validatePhone();
  const isCourseValid = validateCourse();
  const isPasswordValid = validatePassword();

  if (isNameValid && isEmailValid && isDobValid && isPhoneValid && isCourseValid && isPasswordValid) {
    alert("Registration Successful!");
    form.reset();
    document.querySelectorAll(".form-group").forEach(group => {
      group.classList.remove("success", "error");
    });
  }
});