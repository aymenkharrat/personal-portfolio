// Paste your Formspree form address here (create the form on formspree.io).
// It looks like: https://formspree.io/f/abcdwxyz
const FORM_ENDPOINT = "https://formspree.io/f/xvkrdpwo";

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const button = document.getElementById("send-button");
const fields = ["name", "email", "subject", "message"];
const messages = {
  name: "Please enter your full name.",
  email: "Please enter your email address.",
  subject: "Please enter a subject.",
  message: "Please write your message."
};

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  status.textContent = "";
  status.className = "status";

  // 1. Check every field
  let valid = true;
  for (let i = 0; i < fields.length; i++) {
    const id = fields[i];
    const error = document.getElementById(id + "-error");
    const value = document.getElementById(id).value.trim();
    error.textContent = "";
    if (value === "") {
      error.textContent = messages[id];
      valid = false;
    } else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error.textContent = "Please enter a valid email address, for example name@example.com.";
      valid = false;
    }
  }
  if (!valid) {
    return;                       // stop here: nothing is sent
  }

  // 2. Send the message
  button.disabled = true;
  button.textContent = "Sending...";
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (response.ok) {
      status.textContent = "Thank you! Your message has been sent.";
      status.className = "status success";
      form.reset();
    } else {
      status.textContent = "Sorry, your message could not be sent. Please try again later.";
      status.className = "status fail";
    }
  } catch (error) {
    status.textContent = "Network error: your message could not be sent. Please check your connection.";
    status.className = "status fail";
  }
  button.disabled = false;
  button.textContent = "Send Message";
});