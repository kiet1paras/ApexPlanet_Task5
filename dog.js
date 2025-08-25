function toggleMenu() {
  document.getElementById("nav-links").classList.toggle("show");
}

window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const revealElements = document.querySelectorAll("section");

function scrollReveal() {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 100) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", scrollReveal);
window.addEventListener("load", scrollReveal);

// Gallery Lightbox
document.querySelectorAll(".gallery-grid img").forEach(img => {
  img.addEventListener("click", () => {
    const modal = document.createElement("div");
    modal.classList.add("lightbox");
    modal.innerHTML = `
      <div class="lightbox-content">
        <span class="close-lightbox">&times;</span>
        <img src="${img.src}" alt="Full Image">
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector(".close-lightbox").onclick = () => modal.remove();
  });
});

// Contact Form Validation
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const [name, email, message] = this.elements;
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    alert("Please fill out all fields.");
    return;
  }
  alert("Thank you! Your message has been sent.");
  this.reset();
});




