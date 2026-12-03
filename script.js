/* =====================================================
   script.js - used by every page of the portal
   Each part first checks that its element exists on the
   current page, so one file can be shared by all pages.
   ===================================================== */
/* ---------- 1. MOBILE MENU (event handling) ---------- */
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open");   // show or hide the menu
  });
}
/* ---------- 2. HOME PAGE: category cards (loop) ---------- */
const categories = [
  { icon: "🏛️", title: "Public Services",        text: "Apply, pay, get support",  color: "#dcecff", link: "index.html#services" },
  { icon: "🌱", title: "Government Schemes",     text: "Find benefits & programs", color: "#dff5e6", link: "schemes.html" },
  { icon: "👥", title: "Community Events",       text: "Join & participate",       color: "#eadffa", link: "index.html#events" },
  { icon: "🤝", title: "Volunteer Opportunities", text: "Give back to society",     color: "#ffe9d2", link: "index.html#volunteer" },
  { icon: "💼", title: "Employment Resources",   text: "Find jobs & skill programs", color: "#d5f3f0", link: "index.html#jobs" },
  { icon: "⚖️", title: "Legal Awareness",        text: "Know your rights",         color: "#fde0e8", link: "index.html#awareness" },
  { icon: "🗳️", title: "Civic Participation",    text: "Be the change",            color: "#e0e4fb", link: "index.html#about" }
];
const categoryGrid = document.getElementById("categoryGrid");
if (categoryGrid) {
  // Loop through the array and build one card for each item
  for (let i = 0; i < categories.length; i++) {
    const c = categories[i];
    categoryGrid.innerHTML +=
      '<a href="' + c.link + '" class="card category-card">' +
        '<div class="icon" style="background:' + c.color + '">' + c.icon + '</div>' +
        '<h3>' + c.title + '</h3>' +
        '<p>' + c.text + '</p>' +
      '</a>';
  }
}
/* ---------- 3. SCHEMES PAGE: show, filter and search ---------- */
const schemes = [
  { name: "Pradhan Mantri Shiksha Yojana", category: "Education",  icon: "🎓", color: "#dcecff", text: "Provides financial support for education and higher studies." },
  { name: "Ayushman Bharat",               category: "Health",     icon: "❤️", color: "#fde0e8", text: "Offers health insurance cover for eligible families." },
  { name: "Beti Bachao Beti Padhao",       category: "Women & Child Development", icon: "🌸", color: "#dff5e6", text: "Promotes the welfare and education of girls." },
  { name: "Pradhan Mantri Rozgar Yojana",  category: "Employment", icon: "💼", color: "#ffe9d2", text: "Supports employment and self-employment opportunities." },
  { name: "PM Awas Yojana",                category: "Housing",    icon: "🏠", color: "#eadffa", text: "Provides affordable housing for all." },
  { name: "Kisan Samman Nidhi",            category: "Agriculture", icon: "🌾", color: "#d5f3f0", text: "Provides financial support to farmers." }
];
const categoryNames = ["All Schemes", "Education", "Health", "Women & Child Development", "Employment", "Housing", "Social Welfare", "Agriculture"];
const schemeGrid   = document.getElementById("schemeGrid");
const categoryList = document.getElementById("categoryList");
const schemeSearch = document.getElementById("schemeSearch");
const noResult     = document.getElementById("noResult");
let selectedCategory = "All Schemes";   // remembers which category is active
// Draw the scheme cards that match the category and search word
function showSchemes() {
  const word = schemeSearch.value.toLowerCase().trim();
  schemeGrid.innerHTML = "";
  let count = 0;
  for (let i = 0; i < schemes.length; i++) {
    const s = schemes[i];
    const categoryOk = (selectedCategory === "All Schemes" || s.category === selectedCategory);
    const searchOk   = (s.name + " " + s.text).toLowerCase().includes(word);
    if (categoryOk && searchOk) {
      schemeGrid.innerHTML +=
        '<div class="card scheme-card">' +
          '<div class="icon" style="background:' + s.color + '">' + s.icon + '</div>' +
          '<h3>' + s.name + '</h3>' +
          '<p>' + s.text + '</p>' +
          '<a href="contact.html">Learn More →</a>' +
        '</div>';
      count++;
    }
  }
  // Show the "no result" message only when nothing matched
  noResult.style.display = (count === 0) ? "block" : "none";
}
// Draw the category list on the left
function showCategories() {
  categoryList.innerHTML = "";
  for (let i = 0; i < categoryNames.length; i++) {
    const li = document.createElement("li");
    li.textContent = categoryNames[i];
    if (categoryNames[i] === selectedCategory) {
      li.classList.add("selected");
    }
    li.addEventListener("click", function () {
      selectedCategory = categoryNames[i];
      showCategories();
      showSchemes();
    });
    categoryList.appendChild(li);
  }
}
if (schemeGrid) {
  // If the user searched from the home page, the word is in the address (?q=word)
  const params = new URLSearchParams(window.location.search);
  schemeSearch.value = params.get("q") || "";
  schemeSearch.addEventListener("input", showSchemes);   // search while typing
  showCategories();
  showSchemes();
}
/* ---------- 4. CONTACT FORM: validation ---------- */
const contactForm = document.getElementById("contactForm");
// Returns true if the email looks like name@site.com
function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}
// Shows an error under a field, or marks it green if there is no error
function setStatus(inputId, errorId, errorText) {
  const input = document.getElementById(inputId);
  document.getElementById(errorId).textContent = errorText;
  if (errorText === "") {
    input.className = "valid";
  } else {
    input.className = "invalid";
  }
}
function validateForm() {
  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  let isValid = true;
  if (name === "") {
    setStatus("name", "nameError", "Please enter your name.");
    isValid = false;
  } else {
    setStatus("name", "nameError", "");
  }
  if (email === "") {
    setStatus("email", "emailError", "Please enter your email.");
    isValid = false;
  } else if (!validateEmail(email)) {
    setStatus("email", "emailError", "Please enter a valid email address.");
    isValid = false;
  } else {
    setStatus("email", "emailError", "");
  }
  if (message === "") {
    setStatus("message", "messageError", "Please enter your message.");
    isValid = false;
  } else {
    setStatus("message", "messageError", "");
  }
  return isValid;
}
/* ---------- 5. DATA RETENTION (Module 5 concept) ----------
   localStorage keeps data in the browser even after the page
   is closed. A real portal would store this in a database.   */
const savedList = document.getElementById("savedList");
const clearBtn  = document.getElementById("clearBtn");
function getSavedMessages() {
  const data = localStorage.getItem("portalMessages");
  return data ? JSON.parse(data) : [];
}
function showSavedMessages() {
  const messages = getSavedMessages();
  savedList.innerHTML = "";
  if (messages.length === 0) {
    savedList.innerHTML = "<li>No saved messages yet.</li>";
    return;
  }
  for (let i = 0; i < messages.length; i++) {
    savedList.innerHTML += "<li><strong>" + messages[i].name + "</strong>: " + messages[i].message + "</li>";
  }
}
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();               // stop the page from reloading
    if (validateForm()) {
      // Save the message (name and message only - we avoid keeping extra personal data)
      const messages = getSavedMessages();
      messages.push({
        name: document.getElementById("name").value.trim(),
        message: document.getElementById("message").value.trim()
      });
      localStorage.setItem("portalMessages", JSON.stringify(messages));
      alert("Thank you! Your message has been sent.");
      contactForm.reset();
      // Remove the green/red borders after reset
      const fields = contactForm.querySelectorAll("input, textarea");
      for (let i = 0; i < fields.length; i++) { fields[i].className = ""; }
      showSavedMessages();
    }
  });
  clearBtn.addEventListener("click", function () {
    localStorage.removeItem("portalMessages");
    showSavedMessages();
  });
  showSavedMessages();
}
