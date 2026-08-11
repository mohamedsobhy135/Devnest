
const TODAY = new Date();
const MS_IN_A_DAY = 1000 * 60 * 60 * 24;

const courseNames    = ["HTML Fundamentals", "CSS Mastery", "JavaScript Pro", "Bootstrap UI"];
const courseStatuses = ["Open Now", "In Progress", "Upcoming", "Open Now"];
const courseLaunchDates = ["2026-01-15", "2026-06-01", "2026-09-01", "2026-03-10"];

function daysLeft(isoDate) {
  const launch = new Date(isoDate);
  return Math.round((launch.getTime() - TODAY.getTime()) / MS_IN_A_DAY);
}

function daysLabel(days) {
  if (days > 0) return days + " days left";
  if (days === 0) return "Launching today";
  return "Already launched " + Math.abs(days) + " days ago";
}

function filterByStatus(status) {
  return courseNames.filter((_, i) => courseStatuses[i] === status);
}

function statusClass(status) {
  if (status === "Open Now") return "status-open";
  if (status === "In Progress") return "status-progress";
  return "status-upcoming";
}

const ids = ["html", "css", "js", "bs"];
ids.forEach((id, i) => {
  const statusEl = document.getElementById("status-" + id);
  const daysEl   = document.getElementById("days-" + id);
  if (statusEl) {
    statusEl.textContent = courseStatuses[i];
    statusEl.className = "status-badge " + statusClass(courseStatuses[i]);
  }
  if (daysEl) {
    daysEl.textContent = daysLabel(daysLeft(courseLaunchDates[i]));
  }
});

console.log("=== 1) ALL COURSES ===");
console.log("-------------------");
courseNames.forEach((name, i) => {
  const days = daysLeft(courseLaunchDates[i]);
  console.log((i + 1) + ". " + name + " | " + courseStatuses[i] + " | " + daysLabel(days));
});

console.log("\n=== 2) OPEN COURSES (Open Now) ===");
console.log("-------------------");
filterByStatus("Open Now").forEach((name, i) => console.log((i + 1) + ". " + name));

console.log("\n=== 3) UPCOMING COURSES ===");
console.log("-------------------");
filterByStatus("Upcoming").forEach((name, i) => console.log((i + 1) + ". " + name));

window.addEventListener("scroll", () => {
  const navbar = document.getElementById("mainNavbar");
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name     = document.getElementById("name");
  const email    = document.getElementById("email");
  const password = document.getElementById("password");
  const confirm  = document.getElementById("confirmPassword");

  let valid = true;

  [name, email, password, confirm].forEach(el => el.classList.remove("error"));
  document.querySelectorAll(".field-error").forEach(el => el.classList.remove("show"));

  if (!name.value.trim()) {
    name.classList.add("error");
    document.getElementById("name-error").classList.add("show");
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    email.classList.add("error");
    document.getElementById("email-error").classList.add("show");
    valid = false;
  }

  if (password.value.length < 6) {
    password.classList.add("error");
    document.getElementById("password-error").classList.add("show");
    valid = false;
  }

  if (confirm.value !== password.value) {
    confirm.classList.add("error");
    document.getElementById("confirm-error").classList.add("show");
    valid = false;
  }

  if (valid) {
    document.getElementById("successMsg").classList.add("show");
    this.reset();
  }
});

["name", "email", "password", "confirmPassword"].forEach(id => {
  document.getElementById(id).addEventListener("input", function() {
    this.classList.remove("error");
  });
});

const html      = document.documentElement;
const toggleBtn = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(dark) {
  if (dark) {
    html.setAttribute("data-theme", "dark");
    themeIcon.className = "fas fa-sun";
    toggleBtn.title = "Switch to light mode";
  } else {
    html.removeAttribute("data-theme");
    themeIcon.className = "fas fa-moon";
    toggleBtn.title = "Switch to dark mode";
  }
}

const saved = localStorage.getItem("devnest-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(saved ? saved === "dark" : prefersDark);

toggleBtn.addEventListener("click", () => {
  const isDark = html.getAttribute("data-theme") === "dark";
  applyTheme(!isDark);
  localStorage.setItem("devnest-theme", !isDark ? "dark" : "light");
});


window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("page-loader").classList.add("hidden");
  }, 600);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i * 0.08) + "s";
    observer.observe(el);
  });
});



