const flights = [
  { id: 1, flightNo: "KQ100", origin: "NBO", destination: "LHR", departs: "23:45", gate: "A3", status: "On time" },
  { id: 2, flightNo: "KQ310", origin: "NBO", destination: "DXB", departs: "16:20", gate: "B1", status: "Delayed" },
  { id: 3, flightNo: "JM402", origin: "NBO", destination: "MBA", departs: "09:10", gate: "C4", status: "Boarding" },
  { id: 4, flightNo: "ET309", origin: "NBO", destination: "ADD", departs: "12:35", gate: "A1", status: "On time" },
  { id: 5, flightNo: "KQ532", origin: "NBO", destination: "LOS", departs: "07:55", gate: "B3", status: "Cancelled" },
  { id: 6, flightNo: "5H822", origin: "NBO", destination: "KIS", departs: "14:00", gate: "C2", status: "On time" }
];

const searchInput = document.getElementById("search-input");
const adminForm = document.getElementById("admin-form");
const flightSelect = document.getElementById("flight-select");
const statusSelect = document.getElementById("status-select");
const gateInput = document.getElementById("gate-input");
const feedback = document.getElementById("feedback");
const boardBody = document.getElementById("board-body");
const summary = document.getElementById("summary");
let highlightedId = null;
let timerId = null;

const statusClass = (status) => "status-" + status.toLowerCase().replace(/\s+/g, "-");

function loadFlightOptions() {
  flightSelect.textContent = "";
  [...flights]
    .sort((a, b) => a.departs.localeCompare(b.departs))
    .forEach((flight) => {
      const opt = document.createElement("option");
      opt.value = flight.id;
      opt.textContent = `${flight.flightNo} (${flight.destination})`;
      flightSelect.appendChild(opt);
    });
  syncInputs();
}

function syncInputs() {
  const flight = flights.find((f) => f.id === Number(flightSelect.value));
  if (!flight) return;
  statusSelect.value = flight.status;
  gateInput.value = flight.gate;
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  boardBody.textContent = "";

  const rows = [...flights]
    .sort((a, b) => a.departs.localeCompare(b.departs))
    .filter((f) => f.flightNo.toLowerCase().includes(query) || f.destination.toLowerCase().includes(query));
    const delayedCount = flights.filter((f) => f.status === "Delayed").length;
    summary.textContent = `Showing ${rows.length} of ${flights.length} flights • Delayed: ${delayedCount}`;

  rows.forEach((flight) => {
    const tr = document.createElement("tr");
    if (flight.id === highlightedId) tr.classList.add("highlight");

    [flight.flightNo, flight.origin, flight.destination, flight.departs, flight.gate].forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });

    const statusTd = document.createElement("td");
    statusTd.textContent = flight.status;
    statusTd.classList.add(statusClass(flight.status));
    tr.appendChild(statusTd);

    boardBody.appendChild(tr);
  });
}

searchInput.addEventListener("input", render);
flightSelect.addEventListener("change", syncInputs);

adminForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const gate = gateInput.value.trim().toUpperCase();
  if (!gate) {
    feedback.textContent = "Gate cannot be empty.";
    return;
  }

  const flight = flights.find((f) => f.id === Number(flightSelect.value));
  flight.status = statusSelect.value;
  flight.gate = gate;
  feedback.textContent = `Updated ${flight.flightNo}.`;

  highlightedId = flight.id;
  clearTimeout(timerId);
  render();

  timerId = setTimeout(() => {
    highlightedId = null;
    render();
  }, 3000);
});

loadFlightOptions();
render();