// Smooth scrolling navbar
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    let target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Scroll fade animation
document.querySelectorAll("section").forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(40px)";
  section.style.transition = "0.6s ease";
});


// ABOUT SECTION SCROLL ANIMATION
window.addEventListener("scroll", function () {
  let about = document.querySelector(".about-section");
  let position = about.getBoundingClientRect().top;
  let screenHeight = window.innerHeight;

  if (position < screenHeight - 100) {
    about.classList.add("show");
  }
});

window.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach(section => {
    let position = section.getBoundingClientRect().top;
    if (position < window.innerHeight - 120) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
  });
});

// Animate progress bars on scroll
window.addEventListener("scroll", () => {
  document.querySelectorAll(".progress-bar").forEach(bar => {
    let pos = bar.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      bar.style.width = bar.style.width;
    }
  });
});

// Circular progress animation
document.querySelectorAll(".circle").forEach(circle => {
  let percent = circle.getAttribute("data-percent");
  let degree = percent * 3.6;

  circle.style.background = `conic-gradient(#007bff ${degree}deg, #ddd 0deg)`;

  let label = document.createElement("span");
  label.innerHTML = `${percent}%<br>${circle.innerText}`;
  circle.innerHTML = "";
  circle.appendChild(label);
});

// Contact submit message
document.querySelector("form").addEventListener("submit", () => {
  alert("Sending message...");
});

