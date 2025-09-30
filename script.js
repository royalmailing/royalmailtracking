// Switch between Send and Track tabs
function showForm(formId, element) {
  document.querySelectorAll('.form').forEach(f => f.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById(formId).classList.add('active');
  element.classList.add('active');
}
/* === Tracking database === */
const trackingData = {
  "RM000128782": {
    name: "Cameron Hopkins",
    address: "5 peel close Reading RG4 5BL United Kingdom",
    email: "Cameronhopkins477@outlook.com",
    status: "IN TRANSIT",
    from: "LIVERPOOL",
    deliveryDate: "30 SEPT 2025",
    deliveryTime: "Expected time 5:30pm",
    timeline: [
      { step: "Package Accepted ", date: "30 Sept 2025" },
    ]
  },
  "RM000128766": {
    name: "madaramillere",
    address: "Sheffield, South Yorkshire 85 Tipton Street S9 1DE",
    email: "madaramillere.16@gmail.com",
    status: "In Transit",
    from: "LIVERPOOL",
    deliveryDate: "29 Sept 2025",
    deliveryTime: "Expected by 5:30",
    timeline: [
      { step: "Package accepted at liverool", date: "29 Sept 2025" },
      { step: "Left liverool Facility", date: "25 Sept 2025" },
      { step: "In Transit to Sheffield, South Yorkshire 85 Tipton Street S9 1DE", date: "27 Sept 2025" },
    ]
  },
  "AA000100897GB": {
    name: "Miss Jade Bleackley",
    address: "6 Atyeo Close,Dilton Marsh,Wiltshire,BA13 4DH",
    email: "-",
    status: "ON HOLD",
    from: "LIVERPOOL",
    deliveryDate: "28 Sept 2025",
    deliveryTime: "ON HOLD",
    timeline: [
      { step: "Order Created", date: "26 Sept 2025" },
      { step: "ON HOLD", date: "27 Sept 2025" }
    ]
  }
};
/* === Utilities === */
function statusColor(status) {
  const s = String(status).toLowerCase();
  if (s.includes("deliver")) return "green";
  if (s.includes("in transit") || s.includes("out for")) return "orange";
  if (s.includes("pending") || s.includes("hold") || s.includes("delay")) return "red";
  return "black";
}

function buildTimelineHTML(timeline) {
  if (!Array.isArray(timeline) || timeline.length === 0) return "<p>No timeline available.</p>";
  let html = "<ul class='timeline'>";
  timeline.forEach(ev => {
    html += `<li><strong>${ev.date}:</strong> ${ev.step}</li>`;
  });
  html += "</ul>";
  return html;
}

function renderTrackingCard(data, input) {
  const timelineHTML = buildTimelineHTML(data.timeline);
  const color = statusColor(data.status);
  return `
    <div class="tracking-card">
      <h3>📦 Tracking Details</h3>
      <p><strong>Tracking Number:</strong> ${input}</p>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Address:</strong> ${data.address}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>From:</strong> ${data.from}</p>
      <p><strong>Status:</strong> <span class="status" style="color:${color}; font-weight:bold;">${data.status}</span></p>
      <p><strong>Delivery Date:</strong> ${data.deliveryDate}</p>
      <p><strong>Delivery Time:</strong> ${data.deliveryTime}</p>
      <h4>🚚 Delivery Timeline</h4>
      ${timelineHTML}
    </div>
  `;
}

/* === Main tracking function === */
function trackItem() {
  const inputEl = document.getElementById("tracking-number");
  const resultDiv = document.getElementById("tracking-result");

  if (!inputEl || !resultDiv) {
    console.warn("Tracker: DOM elements not found.");
    return;
  }

  const input = inputEl.value.trim();
  if (input === "") {
    resultDiv.innerHTML = `<p style="color:orange;">⚠️ Please enter a tracking number.</p>`;
    resultDiv.style.display = "block";
    return;
  }

  const data = trackingData[input];
  if (data) {
    resultDiv.innerHTML = renderTrackingCard(data, input);
  } else {
    resultDiv.innerHTML = `<p style="color:red;">❌ No tracking info found for <b>${input}</b>.</p>`;
  }
  resultDiv.style.display = "block";
}

/* Make trackItem available globally */
window.trackItem = trackItem;

/* Attach button event after DOM loads */
document.addEventListener("DOMContentLoaded", function () {
  const trackBtn = document.getElementById("track-btn") || document.querySelector("#track button");
  if (trackBtn) trackBtn.addEventListener("click", trackItem);
});
/* === Slideshow === */
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");
  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}

// Auto slideshow
setInterval(() => { plusSlides(1); }, 5000); // 5 seconds
