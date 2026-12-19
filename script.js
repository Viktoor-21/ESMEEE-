// Startdatum (ÅÅÅÅ-MM-DDTHH:MM:SS)
const startDate = new Date("2026-08-11T04:20:00");

function updateTimers() {
  const now = new Date();

  // 1. Tid tillsammans
  const diff = Math.max(0, now - startDate);
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (daysEl) daysEl.innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (hoursEl) hoursEl.innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
  if (minutesEl) minutesEl.innerText = Math.floor((diff / (1000 * 60)) % 60);
  if (secondsEl) secondsEl.innerText = Math.floor((diff / 1000) % 60);

  // 2. Nedräkning till nästa årsdag
  const countdownEl = document.getElementById("anniversary-countdown");
  if (countdownEl) {
    let nextAnniversary = new Date(
      now.getFullYear(),
      startDate.getMonth(),
      startDate.getDate(),
      startDate.getHours(),
      startDate.getMinutes()
    );

    if (now >= nextAnniversary) {
      nextAnniversary.setFullYear(now.getFullYear() + 1);
    }

    const timeLeft = Math.max(0, nextAnniversary - now);
    const daysLeft = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hoursLeft = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const yearsTogether = nextAnniversary.getFullYear() - startDate.getFullYear();

    countdownEl.innerText =
      `${daysLeft} dagar och ${hoursLeft} timmar till ${yearsTogether}-årsdagen`;
  }
}

setInterval(updateTimers, 1000);
updateTimers();

// --- Anledningar till varför jag älskar dig ---
const reasons = [
  "Du får mig alltid att skratta, även på dåliga dagar.",
  "Jag älskar din humor.",
  "Du vet exakt vad som behövs.",
  "Du kan alltid ändra dig från min bästa vän till min bästa kärlek.",
  "Jag ser fram emot att göra allt med dig.",
  "Ditt skratt är de bästa ljudet i världen.",
  "Jag älskar hur du alltid får mig att känna mig speciell.",
  "Du ba måste lära mig dansa nån gång 0.0",
  "Du är så konstig och det är precis därför du är perfekt",
  "Det finns påriktigt ingen annan som du (eller inte nån som jag träffat iaf) :)",
  "Du är sååååå bra på att laga mat hihi",
  "SAKNAR DIG SÅ KANSKE LITE FÖR MYCKET NÄR VI INTE ÄR MED VARANDRA",
  "SAMMA MUSIKSMAK DUHH",
  "Du är fin, gullig, söt och bäst :)",
  "Du får mig alltid att känna mig trygg",
  "Jag kan alltid vara mig själv med dig",
  "#1 Huening Kai fan ;-;",
  "Vad gjorde jag för fel..?",
  "Jag är trött",
  "Skulle gjort fler men hann inte",
];

const newNoteBtn = document.getElementById("new-note-btn");
const loveNoteEl = document.getElementById("love-note");

let reasonQueue = [];
let lastReasonText = "";

function buildShuffledQueue() {
  const copy = [...reasons];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  // Undvik att samma anledning hamnar direkt efter varandra över ett varvbyte
  if (copy.length > 1 && copy[copy.length - 1] === lastReasonText) {
    [copy[copy.length - 1], copy[0]] = [copy[0], copy[copy.length - 1]];
  }
  return copy;
}

if (newNoteBtn && loveNoteEl && reasons.length > 0) {
  newNoteBtn.addEventListener("click", () => {
    if (reasonQueue.length === 0) {
      reasonQueue = buildShuffledQueue();
    }
    const nextReason = reasonQueue.pop();
    lastReasonText = nextReason;
    loveNoteEl.innerText = `"${nextReason}"`;
  });
}
// --- Flikar: Vykort & Bilder ---
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.tab;

    tabButtons.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", String(isSelected));
    });

    tabPanels.forEach((panel) => {
      const isMatch = panel.id === targetId;
      panel.classList.toggle("active", isMatch);
      panel.hidden = !isMatch;
    });
  });
});

// --- Öppna vykort ---
const postcardTriggers = document.querySelectorAll(".postcard-trigger");
const postcardReader = document.getElementById("postcard-reader");
const postcardOpenLabel = document.getElementById("postcard-open-label");
const postcardOpenText = document.getElementById("postcard-open-text");

postcardTriggers.forEach((card) => {
  card.addEventListener("click", () => {
    if (!postcardReader || !postcardOpenLabel || !postcardOpenText) return;

    const title = card.querySelector(".postcard-title")?.innerText || "";
    const message = card.dataset.message || "";

    postcardTriggers.forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");

    postcardOpenLabel.innerText = title;
    postcardOpenText.innerText = message;
    postcardReader.hidden = false;
    postcardReader.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

// --- Lightbox för överraskningsbilder ---
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(src, alt, caption) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxImg.classList.toggle(
    "is-full-fit",
    src.includes("Lilla%20Esme") || src.includes("Lilla Esme")
  );
  lightboxCaption.innerText = caption || alt;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.hidden = true;
  lightboxImg.src = "";
  lightboxImg.classList.remove("is-full-fit");
  document.body.style.overflow = "";
}

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    const src = img ? img.src : card.dataset.src || "";
    const alt = img ? img.alt : card.dataset.alt || "";
    const captionText =
      card.querySelector("figcaption")?.innerText || card.dataset.caption || "";
    if (src) {
      openLightbox(src, alt, captionText);
    }
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});
