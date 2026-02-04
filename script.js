const map = L.map("map").setView([20, 0], 2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

let drawing = false;
let currentLine = null;
let drawnItems = [];

const colorPicker = document.getElementById("colorPicker");

map.on("mousedown", (e) => {
  drawing = true;

  currentLine = L.polyline([e.latlng], {
    color: colorPicker.value,
    weight: 3
  }).addTo(map);

  drawnItems.push(currentLine);
});

map.on("mousemove", (e) => {
  if (!drawing || !currentLine) return;
  currentLine.addLatLng(e.latlng);
});

map.on("mouseup", () => {
  drawing = false;
  currentLine = null;
});

function clearDrawing() {
  drawnItems.forEach(line => map.removeLayer(line));
  drawnItems = [];
}
