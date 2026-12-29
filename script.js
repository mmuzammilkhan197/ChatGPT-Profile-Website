const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Empty check
    if (name === "" || email === "" || message === "") {
        formMsg.textContent = "Please fill all fields.";
        formMsg.style.color = "red";
        return;
    }

    // Simple email check
    if (!email.includes("@")) {
        formMsg.textContent = "Please enter a valid email.";
        formMsg.style.color = "red";
        return;
    }

    // Success
    formMsg.textContent = "Message sent successfully!";
    formMsg.style.color = "lime";

    // Reset form
    form.reset();
});
