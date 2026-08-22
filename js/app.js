const API = localStorage.getItem("krishikaran_api") || "http://localhost:3000/api";

function $(sel, root = document) { return root.querySelector(sel); }
function $all(sel, root = document) { return [...root.querySelectorAll(sel)]; }

function showToast(msg) {
  let el = $(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    $(".screen")?.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

function getBookings() {
  return JSON.parse(localStorage.getItem("krishikaran_bookings") || "[]");
}
function saveBooking(b) {
  const list = getBookings();
  list.unshift(b);
  localStorage.setItem("krishikaran_bookings", JSON.stringify(list));
}

// ---- User accounts (prototype: localStorage-backed) ----
function getUsers() {
  return JSON.parse(localStorage.getItem("krishikaran_users") || "[]");
}
function saveUser(u) {
  const list = getUsers();
  list.push(u);
  localStorage.setItem("krishikaran_users", JSON.stringify(list));
}
function getUserByPhone(phone) {
  return getUsers().find(u => u.phone === phone);
}
function completeLogin(user) {
  localStorage.setItem("krishikaran_user", JSON.stringify(user));
  // Fixed: don't clobber a language the person just picked on
  // choose-language.html this session. requireLanguage() guarantees
  // krishikaran_lang is already set by the time login completes, so
  // only fall back to the account's saved lang if it's somehow missing
  // (e.g. storage was cleared).
  if (!localStorage.getItem("krishikaran_lang")) {
    localStorage.setItem("krishikaran_lang", user.lang || "hi");
  }
  localStorage.setItem("krishikaran_logged_in", "1");
}
function getCurrentUser() {
  return JSON.parse(localStorage.getItem("krishikaran_user") || "null");
}

function navHtml(active) {
  return `
    <nav class="nav">
      <a class="${active === "home" ? "active" : ""}" href="home.html"><span class="ico">🏠</span><span data-i18n="navHome"></span></a>
      <a class="${active === "orders" ? "active" : ""}" href="orders.html"><span class="ico">📋</span><span data-i18n="navOrders"></span></a>
      <a class="${active === "rent" ? "active" : ""}" href="machines.html"><span class="ico">🚜</span><span data-i18n="navRent"></span></a>
      <a class="${active === "market" ? "active" : ""}" href="market.html"><span class="ico">🌾</span><span data-i18n="navMarket"></span></a>
      <a class="${active === "profile" ? "active" : ""}" href="profile.html"><span class="ico">👤</span><span data-i18n="navProfile"></span></a>
    </nav>`;
}

// Pages the choose-language gate should never redirect away from.
const LANG_GATE_SKIP_PAGES = ["choose-language.html"];

function currentPageName() {
  return location.pathname.split("/").pop() || "index.html";
}

// Sends the user to choose-language.html first if they haven't picked a
// language yet, on ANY page (including index.html, the welcome screen).
// After picking, choose-language.html sends them back to the page they
// were trying to reach.
function requireLanguage() {
  const page = currentPageName();
  if (LANG_GATE_SKIP_PAGES.includes(page)) return false;
  if (!localStorage.getItem("krishikaran_lang")) {
    const dest = page + location.search;
    location.href = "choose-language.html?next=" + encodeURIComponent(dest);
    return true;
  }
  return false;
}

function requireAuth() {
  const page = currentPageName();
  const authPages = ["index.html", "register.html", "otp.html", "choose-language.html", ""];
  if (!localStorage.getItem("krishikaran_logged_in") && !authPages.includes(page)) {
    location.href = "index.html";
  }
}

function startVoice(input) {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec) {
    showToast(t("noVoice"));
    return;
  }
  const rec = new Rec();
  rec.lang = (localStorage.getItem("krishikaran_lang") || "hi") === "en" ? "en-IN" : "hi-IN";
  rec.onresult = (e) => { input.value = e.results[0][0].transcript; };
  rec.start();
  showToast(t("voiceHint"));
}

async function apiGet(path) {
  try {
    const res = await fetch(API + path);
    if (!res.ok) throw new Error("offline");
    return await res.json();
  } catch {
    return null;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (requireLanguage()) return; // navigating away to choose-language.html
  requireAuth();
  applyI18n();
});