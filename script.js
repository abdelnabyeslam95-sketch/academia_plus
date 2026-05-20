// تشغيل AOS
AOS.init({
  duration: 800,
  once: true
});

// ==========================
// تخزين البيانات
// ==========================
let courses = JSON.parse(localStorage.getItem("courses")) || [];
let instructors = JSON.parse(localStorage.getItem("instructors")) || [];

//exam



const cards = document.querySelectorAll(".track-card");
const examBtn = document.getElementById("examBtn");

let selectedTrack = null;

cards.forEach(card => {
  card.addEventListener("click", () => {

    cards.forEach(c => c.classList.remove("active"));

    card.classList.add("active");

    selectedTrack = card.dataset.track;

    examBtn.disabled = false;
  });
});

examBtn.addEventListener("click", () => {
  if (selectedTrack) {
    window.location.href = `exam.html?track=${selectedTrack}`;
  }
});




// ==========================
// البحث
// ==========================
document.getElementById("searchForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const value = document.getElementById("searchInput").value.toLowerCase();

  document.querySelectorAll(".course-card").forEach(card => {
    const title = card.querySelector(".card-title").innerText.toLowerCase();

    if (title.includes(value)) {
      card.parentElement.style.display = "block";
    } else {
      card.parentElement.style.display = "none";
    }
  });
});


