var moon = document.querySelector(".fa-moon");
var sun = document.querySelector(".fa-sun");
var links = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var gearBtn = document.getElementById("settings-toggle");
var settings = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");
var grid = document.getElementById("theme-colors-grid");
var scrollBtn = document.getElementById("scroll-to-top");
var colors = ["#845EF5", "#F66D41", "#079C6D", "#1FABD7", "#F34059", "#ED690C"];

// Dark-Light Mode
moon.addEventListener("click", function () {
  document.documentElement.classList.replace("dark", "light");
});
sun.addEventListener("click", function () {
  document.documentElement.classList.add("dark");
});

// Navbar Scroll
window.addEventListener("scroll", function () {
  var current = "";
  for (var i = 0; i < sections.length; i++) {
    var sectionTop = sections[i].offsetTop;
    var sectionHeight = sections[i].offsetHeight;

    if (window.pageYOffset >= sectionTop - sectionHeight / 3) {
      current = sections[i].getAttribute("id");
    }
  }
  for (var j = 0; j < links.length; j++) {
    links[j].classList.remove("active");

    if (links[j].getAttribute("href") === "#" + current) {
      links[j].classList.add("active");
    }
  }
});

// Navs & Tabs JS
document.addEventListener("DOMContentLoaded", function () {
  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      var filter = this.getAttribute("data-filter");
      for (var j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white"
        );
        filterButtons[j].setAttribute("aria-pressed", "false");
      }
      this.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
      this.setAttribute("aria-pressed", "true");
      for (var k = 0; k < portfolioItems.length; k++) {
        var category = portfolioItems[k].getAttribute("data-category");
        if (filter === "all" || category === filter) {
          portfolioItems[k].classList.remove("hidden");
        } else {
          portfolioItems[k].classList.add("hidden");
        }
      }
    });
  }
});

// Carousal JS
document.addEventListener("DOMContentLoaded", function () {
  var currentIndex = 0;

  function updateCarousel() {
    cards[currentIndex].scrollIntoView({ behavior: "smooth", inline: "start" });
  }

  nextBtn.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex >= cards.length) currentIndex = 0;
    updateCarousel();
  });

  prevBtn.addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) currentIndex = cards.length - 1;
    updateCarousel();
  });
});

// Sidebar
gearBtn.addEventListener("click", function () {
  settings.classList.remove("translate-x-full");
  settings.classList.add("translate-x-0");
  settings.setAttribute("aria-hidden", "false");
});
closeBtn.addEventListener("click", function () {
  settings.classList.remove("translate-x-0");
  settings.classList.add("translate-x-full");
  settings.setAttribute("aria-hidden", "true");
});
for (var i = 0; i < colors.length; i++) {
  var color = colors[i];
  var colorBtn = document.createElement("button");
  colorBtn.style.backgroundColor = color;
  colorBtn.className =
    "w-14 h-14 rounded-full border border-slate-200 dark:border-slate-700 hover:ring-2 hover:ring-primary transition-all";
  colorBtn.setAttribute("aria-label", color);
  grid.appendChild(colorBtn);
}

// Top Scroll
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
});
scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
