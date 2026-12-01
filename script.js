// 1. Turn the hero name into colorful letters that bounce on hover
const heroName = document.getElementById("heroName");
const colors = ["#ff5d8f", "#3ec1f3", "#ffb800", "#3ddc97", "#8a6bff"];
const text = heroName.textContent.trim();
heroName.textContent = "";

let colorIndex = 0;
text.split(" ").forEach(function (word) {
  const wordSpan = document.createElement("span");
  wordSpan.className = "word";
  wordSpan.setAttribute("aria-hidden", "true");

  word.split("").forEach(function (char) {
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = char;
    letter.style.color = colors[colorIndex % colors.length];
    colorIndex++;
    wordSpan.appendChild(letter);
  });

  heroName.appendChild(wordSpan);
});

// 2. Mobile menu open/close
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

nav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// 3. Skills: click a skill to see your level
const skillButtons = document.querySelectorAll(".skill");
const skillOutput = document.getElementById("skillOutput");

skillButtons.forEach(function (button) {
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", function () {
    skillButtons.forEach(function (b) {
      b.setAttribute("aria-pressed", "false");
    });
    button.setAttribute("aria-pressed", "true");
    skillOutput.textContent = button.dataset.level;
  });
});

// 4. Contact form: check the fields before "sending"
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  status.className = "form-status";

  if (name === "" || email === "" || message === "") {
    status.textContent = "Please fill in your name, email and message.";
    status.classList.add("error");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    status.textContent = "Please enter a valid email address.";
    status.classList.add("error");
    return;
  }

  // Opens the visitor's email app with the message ready to send
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:erick948muriuki@gmail.com?subject=" + subject + "&body=" + body;

  status.textContent = "Thanks, " + name + "! Your email app should open with the message ready to send.";
  status.classList.add("success");
  form.reset();
});

// 5. Footer year updates itself
document.getElementById("year").textContent = new Date().getFullYear();
