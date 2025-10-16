document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stop form submission
  let valid = true;

  // Clear previous errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  // Name validation
  const name = document.getElementById("name").value.trim();
  if (!/^[A-Za-z ]{3,}$/.test(name)) {
    document.getElementById("nameError").textContent = "Enter a valid name (min 3 letters)";
    valid = false;
  }

  // Email validation
  const email = document.getElementById("email").value.trim();
  if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
    document.getElementById("emailError").textContent = "Invalid email format";
    valid = false;
  }

  // Phone validation
  const phone = document.getElementById("phone").value.trim();
  if (!/^[0-9]{10}$/.test(phone)) {
    document.getElementById("phoneError").textContent = "Enter a valid 10-digit number";
    valid = false;
  }

  // Username validation
  const username = document.getElementById("username").value.trim();
  if (username.length < 5) {
    document.getElementById("usernameError").textContent = "Username must be at least 5 characters";
    valid = false;
  }

  // Password validation
  const password = document.getElementById("password").value.trim();
  const passwordStrength = document.getElementById("strengthBar");
  let strength = 0;
  if (password.match(/[a-z]/)) strength += 20;
  if (password.match(/[A-Z]/)) strength += 20;
  if (password.match(/[0-9]/)) strength += 20;
  if (password.match(/[$@#&!]/)) strength += 20;
  if (password.length >= 8) strength += 20;
  passwordStrength.value = strength;

  if (strength < 60) {
    document.getElementById("passwordError").textContent = "Weak password (use uppercase, number, symbol)";
    valid = false;
  }

  // Confirm Password
  const confirmPassword = document.getElementById("confirmPassword").value.trim();
  if (password !== confirmPassword) {
    document.getElementById("confirmPasswordError").textContent = "Passwords do not match";
    valid = false;
  }

  // DOB validation (must be 18+)
  const dob = new Date(document.getElementById("dob").value);
  const today = new Date();
  const age = today.getFullYear() - dob.getFullYear();
  if (isNaN(dob.getTime()) || age < 18) {
    document.getElementById("dobError").textContent = "Must be at least 18 years old";
    valid = false;
  }

  // Gender validation
  const gender = document.getElementById("gender").value;
  if (gender === "") {
    document.getElementById("genderError").textContent = "Please select gender";
    valid = false;
  }

  // If valid, show success
  if (valid) {
    document.getElementById("successMessage").style.display = "block";
    document.getElementById("successMessage").textContent = "✅ Registration Successful!";
    localStorage.setItem("userData", JSON.stringify({
      name, email, phone, username, dob, gender
    }));
    document.getElementById("registrationForm").reset();
    document.getElementById("strengthBar").value = 0;
  }
});
