// Typing Effect

const typingText = ["Web Developer", "Designer", "Creator"];

let i = 0, j = 0;

const typingEl = document.querySelector(".typing");

function typeEffect() {

  if (j < typingText[i].length) {

    typingEl.textContent += typingText[i][j];

    j++;

    setTimeout(typeEffect, 100);

  } else {

    setTimeout(() => {

      typingEl.textContent = "";

      j = 0; i = (i + 1) % typingText.length;

      typeEffect();

    }, 1500);

  }

}

typeEffect();
// Animate skill bars when visible

window.addEventListener("scroll", () => {

  const skills = document.querySelectorAll(".bar span");

  skills.forEach(skill => {

    const value = skill.getAttribute("data-skill");

    if (window.scrollY + window.innerHeight > skill.offsetTop) {

      skill.style.width = value + "%";

    }

  });

});

// Toast notification on form submit

document.getElementById("contactForm").addEventListener("submit", e => {

  e.preventDefault();

  const toast = document.getElementById("toast");

  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 3000);

  e.target.reset();

});
// Fade-in effect on scroll

const fadeElements = document.querySelectorAll(".fade-in");

const revealOnScroll = () => {

  fadeElements.forEach(el => {

    const rect = el.getBoundingClientRect();

    if (rect.top < window.innerHeight - 50) {

      el.classList.add("show");

    }

  });

};

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

// Smooth scrolling for nav links

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});