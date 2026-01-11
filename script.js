let events = [
  { name: "Tech Conference", date: "2026-02-10", description: "Annual technology meetup" },
  { name: "Music Night", date: "2025-01-01", description: "Live music event" }
];

const eventList = document.getElementById("eventList");
const form = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

function renderEvents(filter = "") {
  eventList.innerHTML = "";
  const today = new Date().toISOString().split("T")[0];

  events
    .filter(e => e.name.toLowerCase().includes(filter) || e.date.includes(filter))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .forEach((event, index) => {
      const card = document.createElement("div");
      card.className = "event-card";

      if (event.date < today) card.classList.add("past");

      card.innerHTML = `
        <h3>${event.name}</h3>
        <p><strong>Date:</strong> ${event.date}</p>
        <p>${event.description}</p>
        <button onclick="deleteEvent(${index})">Delete</button>
      `;

      eventList.appendChild(card);
    });
}

function deleteEvent(index) {
  events.splice(index, 1);
  renderEvents(searchInput.value.toLowerCase());
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const name = eventName.value;
  const date = eventDate.value;
  const desc = eventDesc.value;

  if (!name || !date || !desc) {
    warning.textContent = "All fields are required";
    return;
  }

  warning.textContent = "";
  events.push({ name, date, description: desc });
  form.reset();
  renderEvents();
});

searchInput.addEventListener("input", () => {
  renderEvents(searchInput.value.toLowerCase());
});

renderEvents();
