"use strict";

function digits(value,length){return String(value).replace(/[^0-9]/g,"").slice(0,length);}
function demoCode(length){return "12345678".slice(0,length);}
function matches(value,length){return value.length===length&&value===demoCode(length);}

const byId = id => document.getElementById(id);
const input = byId("otp"), length = byId("length"), variant = byId("variant");
const verify = byId("verify"), resend = byId("resend"), status = byId("status");
const stage = byId("stage");
const variants = {classic:"Classic",minimal:"Minimal",split:"Split panel",dark:"Dark",compact:"Compact",original:"Original green"};
let deadline = 0, timer = null;
const count = () => Number(length.value);

function message(text = "", kind = "") {
  status.textContent = text;
  status.dataset.kind = kind;
  input.setAttribute("aria-invalid", String(kind === "error"));
}

function syncInput() {
  input.value = digits(input.value, count());
  verify.disabled = input.value.length !== count();
  message();
}

function resetLength() {
  input.maxLength = count();
  input.value = "";
  byId("hint").textContent = "Enter the " + count() + "-digit verification code to continue.";
  byId("example").textContent = demoCode(count());
  input.placeholder = "0".repeat(count());
  syncInput();
}

function tick() {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  resend.disabled = seconds > 0;
  resend.textContent = seconds ? "Resend in " + seconds + "s" : "Resend code";
  if (!seconds && timer !== null) { clearInterval(timer); timer = null; }
}

function startTimer() {
  if (timer !== null) clearInterval(timer);
  deadline = Date.now() + 30000;
  tick();
  timer = setInterval(tick, 250);
}

function changeVariant() {
  if (!Object.hasOwn(variants, variant.value)) variant.value = "classic";
  stage.dataset.variant = variant.value;
  byId("variant-name").textContent = variants[variant.value];
}

input.addEventListener("input", syncInput);
input.addEventListener("paste", event => {
  if (!event.clipboardData) return;
  event.preventDefault();
  const pasted = digits(event.clipboardData.getData("text"), count());
  if (pasted.length === count()) {
    input.value = pasted;
  } else {
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    input.value = input.value.slice(0, start) + pasted + input.value.slice(end);
  }
  syncInput();
});

byId("otp-form").addEventListener("submit", event => {
  event.preventDefault();
  if (input.value.length !== count()) {
    message("Enter all " + count() + " digits.", "error");
    input.focus();
    return;
  }
  // This comparison is for the public demo only. Real OTPs belong on a server.
  if (matches(input.value, count())) {
    message("Demo code accepted. No account was authenticated.", "success");
  } else {
    message("That code does not match the demo code. Try again.", "error");
    input.focus();
    input.select();
  }
});

resend.addEventListener("click", () => {
  if (Date.now() < deadline) return;
  input.value = "";
  syncInput();
  message("Demo code reset. No SMS or email was sent.");
  startTimer();
  input.focus();
});
variant.addEventListener("change", changeVariant);
length.addEventListener("change", resetLength);

const params = new URLSearchParams(location.search);
if (Object.hasOwn(variants, params.get("variant"))) variant.value = params.get("variant");
if (["4","6","8"].includes(params.get("length"))) length.value = params.get("length");
changeVariant();
resetLength();
startTimer();
