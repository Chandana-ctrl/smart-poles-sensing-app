function showTab(id) {
  document.querySelectorAll('.tabContent').forEach(tab => tab.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Fetch and display sensor data from backend API
async function fetchSensors() {
  const res = await fetch('http://localhost:5000/api/sensors');
  const data = await res.json();
  document.getElementById('pm').textContent = data.pm25;
  document.getElementById('voc').textContent = data.voc;
  document.getElementById('temp').textContent = data.temp + "°C";
  document.getElementById('light').textContent = data.light;
  document.getElementById('battery').textContent = data.battery;
}

setInterval(fetchSensors, 5000);
fetchSensors();

function showAlert(msg) {
  alert(msg);
}

// Chart demo data. Replace with live values as needed.
const ctx = document.getElementById('chart');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['0', '6', '12', '18', '24'],
    datasets: [
      { label: 'PM2.5', data: [50, 60, 70, 80, 68], borderColor: '#4caf50' },
      { label: 'VOC', data: [200, 210, 240, 230, 210], borderColor: '#ff9800' }
    ]
  },
  options: { responsive: true }
});
