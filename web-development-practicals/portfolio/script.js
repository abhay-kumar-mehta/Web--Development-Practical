// Update copyright year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Interactive greeting button
const helloBtn = document.getElementById("hello-btn");
const greetingMsg = document.getElementById("greeting-msg");
const messages = [
    "Hello! Thanks for visiting my portfolio.",
    "Welcome! I'm Abhay Kumar Mehta from Rungta University.",
    "Great to meet you! Feel free to explore my projects below."
];
let messageIndex = 0;

helloBtn.addEventListener("click", () => {
    greetingMsg.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
});

// Contact form feedback message
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const visitorName = document.getElementById("visitor-name").value.trim();
    formFeedback.textContent = `Thank you, ${visitorName || "friend"}! Your message has been received (demo form).`;
    contactForm.reset();
});
