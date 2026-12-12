
document.addEventListener("DOMContentLoaded", function () {

  const navbar = document.getElementById("main-navbar");

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", function () {

    const currentScrollY = window.scrollY;

    // Always show navbar at the top
    if (currentScrollY <= 50) {
      navbar.classList.remove("-translate-y-full");
      lastScrollY = currentScrollY;
      return;
    }

    // Scrolling down: hide navbar
    if (currentScrollY > lastScrollY) {
      navbar.classList.add("-translate-y-full");
    }

    // Scrolling up: show navbar immediately
    else if (currentScrollY < lastScrollY) {
      navbar.classList.remove("-translate-y-full");
    }

    lastScrollY = currentScrollY;

  }, { passive: true });

});

  document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const menuIcon = document.getElementById("menu-icon");

    menuBtn.addEventListener("click", function () {

      mobileMenu.classList.toggle("hidden");

      // Change hamburger icon to close icon
      if (mobileMenu.classList.contains("hidden")) {

        menuIcon.innerHTML = `
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        `;

      } else {

        menuIcon.innerHTML = `
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        `;

      }

    });

    // Close menu after clicking a link
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.add("hidden");

        menuIcon.innerHTML = `
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        `;
      });
    });

  });
