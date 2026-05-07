// ================= FAQ (HOVER بدل كليك) =================
document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    setTimeout(() => {
      document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
    }, 100);
  });
});

// ================= PARALLAX =================
const bg = document.querySelector(".parallax-bg");

if (bg) {
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    bg.style.transform = `translateY(${scrollY * 0.2}px)`;
  });
}

// ================= SEARCH =================
const searchOverlay = document.getElementById("searchOverlay");
const openSearch = document.getElementById("openSearch");
const closeSearch = document.getElementById("closeSearch");

if (openSearch && closeSearch && searchOverlay) {
  openSearch.addEventListener("click", () => {
    searchOverlay.classList.add("active");
  });

  closeSearch.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
  });

  searchOverlay.addEventListener("click", (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove("active");
    }
  });
}

// ================= SHOWCASE =================
const showcaseCards = document.querySelectorAll(".showcase-card");
const showPrev = document.getElementById("showPrev");
const showNext = document.getElementById("showNext");

let showcaseIndex = 1;

function updateShowcase() {
  showcaseCards.forEach((card, index) => {
    card.classList.remove("active", "prev", "next", "hidden-left", "hidden-right");

    if (index === showcaseIndex) {
      card.classList.add("active");
    } else if (index === (showcaseIndex - 1 + showcaseCards.length) % showcaseCards.length) {
      card.classList.add("prev");
    } else if (index === (showcaseIndex + 1) % showcaseCards.length) {
      card.classList.add("next");
    } else if (index < showcaseIndex) {
      card.classList.add("hidden-left");
    } else {
      card.classList.add("hidden-right");
    }
  });
}

if (showPrev && showNext && showcaseCards.length) {
  updateShowcase();

  showNext.addEventListener("click", () => {
    showcaseIndex = (showcaseIndex + 1) % showcaseCards.length;
    updateShowcase();
  });

  showPrev.addEventListener("click", () => {
    showcaseIndex = (showcaseIndex - 1 + showcaseCards.length) % showcaseCards.length;
    updateShowcase();
  });

  setInterval(() => {
    showcaseIndex = (showcaseIndex + 1) % showcaseCards.length;
    updateShowcase();
  }, 4500);
}

// ================= LOGIN =================
const openLoginBtn = document.getElementById("openLogin");
const closeLoginBtn = document.getElementById("closeLogin");
const loginOverlay = document.getElementById("loginOverlay");
const loginForm = document.querySelector(".login-form");

function getUser() {
  return JSON.parse(localStorage.getItem("rakeezUser"));
}

function updateLoginButton() {
  const user = getUser();
  if (!openLoginBtn) return;

  if (user) {
    openLoginBtn.textContent = "حسابي";
    openLoginBtn.href = "account.html";
  } else {
    openLoginBtn.textContent = "تسجيل الدخول";
  }
}

if (openLoginBtn) {
  openLoginBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const user = getUser();

    if (user) {
      const logout = confirm(`مسجل دخول كـ ${user.email}\nهل تريد تسجيل الخروج؟`);
      if (logout) {
        localStorage.removeItem("rakeezUser");
        updateLoginButton();
      }
      return;
    }

    loginOverlay.classList.add("active");
  });
}

if (closeLoginBtn) {
  closeLoginBtn.addEventListener("click", () => {
    loginOverlay.classList.remove("active");
  });
}

if (loginOverlay) {
  loginOverlay.addEventListener("click", (e) => {
    if (e.target === loginOverlay) {
      loginOverlay.classList.remove("active");
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.querySelector("input[type='email']").value.trim();
    const password = loginForm.querySelector("input[type='password']").value.trim();

    if (!email || !password) return;

    const user = { email };
    localStorage.setItem("rakeezUser", JSON.stringify(user));

    loginOverlay.classList.remove("active");
    updateLoginButton();
  });
}

updateLoginButton();

// ================= LOADER =================
window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  const bar = document.getElementById("loaderBar");
  const text = document.getElementById("loaderText");

  if (!loader || !bar || !text) return;

  let progress = 0;

  const messages = [
    "جاري تحميل التجربة...",
    "نجهز لك المتجر...",
    "نرتب التفاصيل...",
    "لحظة ونبدأ 🔥"
  ];

  let msgIndex = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 15;

    if (progress >= 100) progress = 100;

    bar.style.width = progress + "%";

    if (progress > (msgIndex + 1) * 25 && msgIndex < messages.length - 1) {
      msgIndex++;
      text.textContent = messages[msgIndex];
    }

    if (progress === 100) {
      clearInterval(interval);

      setTimeout(() => {
        loader.classList.add("hide");
      }, 400);
    }
  }, 120);
});

// ================= HEADER HIDE =================
let lastScroll = 0;
const header = document.querySelector(".header");

if (header) {
  window.addEventListener("scroll", () => {
    let current = window.scrollY;

    if (current > lastScroll && current > 100) {
      header.classList.add("hide");
    } else {
      header.classList.remove("hide");
    }

    lastScroll = current;
  });
}

// ================= CART COUNT =================
function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (!el) return;

  const cart = JSON.parse(localStorage.getItem("rakeezCart")) || [];
  const total = cart.reduce((sum, i) => sum + i.quantity, 0);

  el.textContent = total;
}

updateCartCount();

// ===== Smooth Page Transition =====
document.querySelectorAll("a[href]").forEach((link) => {
  const href = link.getAttribute("href");

  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) return;

  link.addEventListener("click", (e) => {
    e.preventDefault();

    document.body.classList.add("page-leave");

    setTimeout(() => {
      window.location.href = href;
    }, 280);
  });
});

// ===== Smooth Scroll Blur Feel =====
let scrollBlurTimer;

window.addEventListener("scroll", () => {
  document.body.classList.add("is-scrolling");

  clearTimeout(scrollBlurTimer);
  scrollBlurTimer = setTimeout(() => {
    document.body.classList.remove("is-scrolling");
  }, 120);
}, { passive: true });