<script>
// Final enhancements with animations and accessibility
function calculate() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const operation = document.getElementById("operation").value;
  let result;

  // Validation and error handling
  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("result").textContent = "Please enter valid numbers";
    document.getElementById("result").style.color = "#ff4d4d";
    return;
  }

  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        document.getElementById("result").textContent = "Cannot divide by zero";
        document.getElementById("result").style.color = "#ff4d4d";
        return;
      }
      result = num1 / num2;
      break;
    default:
      result = "Invalid operation";
  }

  document.getElementById("result").textContent = "Result: " + result;
  document.getElementById("result").style.color = "#4caf50";
}

// Form submission with validation and feedback
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Clear previous error messages
  document.querySelectorAll(".error-message").forEach(el => el.textContent = "");

  let isValid = true;

  if (!name) {
    document.getElementById("nameError").textContent = "Name is required";
    isValid = false;
  }

  if (!email) {
    document.getElementById("emailError").textContent = "Email is required";
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("emailError").textContent = "Invalid email format";
    isValid = false;
  }

  if (!message) {
    document.getElementById("messageError").textContent = "Message is required";
    isValid = false;
  }

  if (isValid) {
    alert("Thank you for your message! We'll get back to you soon.");
    this.reset();
  }
});
</script>