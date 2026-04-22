// API Configuration
const API_URL = 'http://localhost:3000/api';

// Global variables
let emergencies = [];
let ambulances = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  document.getElementById('emergencyForm').addEventListener('submit', handleEmergencySubmit);
});

// Initialize the application
async function initializeApp() {
  console.log('Initializing Ambulance Dispatcher Dashboard...');
  await refreshData();
  // Refresh data every 5 seconds
  setInterval(refreshData, 5000);
}

// Refresh all data from API
async function refreshData() {
  try {
    const [statsRes, ambulancesRes, emergenciesRes] = await Promise.all([
      fetch(`${API_URL}/stats`),
      fetch(`${API_URL}/ambulances`),
      fetch(`${API_URL}/emergencies`),
    ]);

    const stats = await statsRes.json();
    const ambulancesData = await ambulancesRes.json();
    const emergenciesData = await emergenciesRes.json();

    // Update stats
    if (stats.success) {
      updateStats(stats.data);
    }

    // Update ambulances
    if (ambulancesData.success) {
      ambulances = ambulancesData.data;
      displayAmbulances();
    }

    // Update emergencies
    if (emergenciesData.success) {
      emergencies = emergenciesData.data;
      displayEmergencies();
    }
  } catch (error) {
    console.error('Error refreshing data:', error);
    showNotification('Error refreshing data', 'danger');
  }
}

// Update statistics display
function updateStats(stats) {
  document.getElementById('totalEmergencies').textContent = stats.totalEmergencies;
  document.getElementById('pendingEmergencies').textContent = stats.pendingEmergencies;
  document.getElementById('assignedEmergencies').textContent = stats.assignedEmergencies;
  document.getElementById('completedEmergencies').textContent = stats.completedEmergencies;
  document.getElementById('availableAmbulances').textContent = stats.availableAmbulances;
  document.getElementById('busyAmbulances').textContent = stats.busyAmbulances;
}

// Display ambulances
function displayAmbulances() {
  const container = document.getElementById('ambulancesList');

  if (ambulances.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No ambulances registered</p></div>';
    return;
  }

  container.innerHTML = ambulances
    .map(
      (ambulance) => `
    <div class="ambulance-card">
      <h3>🚑 ${ambulance.id}</h3>
      <div class="ambulance-info">
        <strong>Status:</strong> <span class="ambulance-status status-${ambulance.status.replace('-', '_')}">${ambulance.status.toUpperCase()}</span>
      </div>
      <div class="ambulance-info">
        <strong>Location:</strong><br>
        Lat: ${ambulance.latitude.toFixed(4)}<br>
        Lon: ${ambulance.longitude.toFixed(4)}
      </div>
      ${ambulance.currentEmergency ? `<div class="ambulance-info"><strong>Current Emergency:</strong> #${ambulance.currentEmergency}</div>` : ''}
    </div>
  `
    )
    .join('');
}

// Display emergencies
function displayEmergencies() {
  const container = document.getElementById('emergenciesList');

  if (emergencies.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No active emergencies</p></div>';
    return;
  }

  const sortedEmergencies = emergencies.sort((a, b) => b.severity - a.severity);

  container.innerHTML = sortedEmergencies
    .map((emergency) => {
      const severityClass = `emergency-${getSeverityName(emergency.severity)}`;
      const severityLabel = `Severity ${emergency.severity}/5`;
      const statusBadge = getStatusBadge(emergency.status);
      const timeAgo = getTimeAgo(new Date(emergency.timestamp));

      return `
      <div class="emergency-card ${severityClass}">
        <div class="emergency-info">
          <h3>
            <span class="severity-badge severity-${emergency.severity}">${severityLabel}</span>
          </h3>
          <div class="emergency-detail">
            <strong>Emergency ID:</strong> #${emergency.id}
          </div>
          <div class="emergency-detail">
            <strong>Location:</strong> Lat: ${emergency.latitude.toFixed(4)}, Lon: ${emergency.longitude.toFixed(4)}
          </div>
          <div class="emergency-detail">
            <strong>Description:</strong> ${emergency.description}
          </div>
          <div class="emergency-detail">
            <strong>Reported:</strong> ${timeAgo}
          </div>
          <div class="emergency-detail">
            <strong>Status:</strong> ${statusBadge}
          </div>
        </div>
        <div class="emergency-actions">
          ${emergency.status === 'pending' ? `<button class="btn btn-danger" onclick="dispatchAmbulance(${emergency.id})">🚨 Dispatch Ambulance</button>` : ''}
          ${emergency.status === 'assigned' || emergency.status === 'in-transit' ? `<button class="btn btn-success" onclick="completeEmergency(${emergency.id})">✅ Complete Emergency</button>` : ''}
          ${emergency.status !== 'completed' ? `<button class="btn btn-secondary" onclick="showDetails(${emergency.id})">📋 View Details</button>` : '<p style="text-align: center; color: var(--success-color); font-weight: bold;">✓ Completed</p>'}
        </div>
      </div>
    `;
    })
    .join('');
}

// Handle emergency form submission
async function handleEmergencySubmit(e) {
  e.preventDefault();

  const latitude = parseFloat(document.getElementById('latitude').value);
  const longitude = parseFloat(document.getElementById('longitude').value);
  const severity = parseInt(document.getElementById('severity').value);
  const description = document.getElementById('description').value;

  try {
    const response = await fetch(`${API_URL}/emergency/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        latitude,
        longitude,
        severity,
        description,
      }),
    });

    const data = await response.json();

    if (data.success) {
      showNotification('Emergency created successfully!', 'success');
      document.getElementById('emergencyForm').reset();
      await refreshData();
    } else {
      showNotification(data.message || 'Error creating emergency', 'danger');
    }
  } catch (error) {
    console.error('Error:', error);
    showNotification('Error creating emergency', 'danger');
  }
}

// Dispatch ambulance to emergency
async function dispatchAmbulance(emergencyId) {
  if (!confirm('Dispatch nearest ambulance to this emergency?')) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/dispatch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ emergencyId }),
    });

    const data = await response.json();

    if (data.success) {
      const distance = data.distance;
      const estimatedTime = data.estimatedTime;
      const ambulanceId = data.ambulance.id;

      showNotification(
        `✓ Ambulance ${ambulanceId} dispatched!\nDistance: ${distance} km\nEstimated arrival: ${estimatedTime} minutes`,
        'success'
      );
      await refreshData();
    } else {
      showNotification(data.message || 'Error dispatching ambulance', 'danger');
    }
  } catch (error) {
    console.error('Error:', error);
    showNotification('Error dispatching ambulance', 'danger');
  }
}

// Complete emergency
async function completeEmergency(emergencyId) {
  if (!confirm('Mark this emergency as completed?')) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/emergency/complete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ emergencyId }),
    });

    const data = await response.json();

    if (data.success) {
      showNotification('Emergency marked as completed!', 'success');
      await refreshData();
    } else {
      showNotification(data.message || 'Error completing emergency', 'danger');
    }
  } catch (error) {
    console.error('Error:', error);
    showNotification('Error completing emergency', 'danger');
  }
}

// Clear completed emergencies (frontend only - doesn't remove from backend)
function clearEmergencies() {
  const beforeCount = emergencies.length;
  emergencies = emergencies.filter((e) => e.status !== 'completed');
  const cleared = beforeCount - emergencies.length;

  if (cleared > 0) {
    showNotification(`Cleared ${cleared} completed emergencies from view`, 'success');
    displayEmergencies();
  }
}

// Generate random emergency
async function generateRandomEmergency() {
  const randomLat = 40.7 + (Math.random() - 0.5) * 0.1;
  const randomLon = -74.0 + (Math.random() - 0.5) * 0.1;
  const randomSeverity = Math.floor(Math.random() * 5) + 1;
  const descriptions = [
    'Traffic accident with injuries',
    'Heart attack reported',
    'Choking victim',
    'Fall from height',
    'Severe allergic reaction',
    'Bleeding injury',
    'Difficulty breathing',
    'Suspected stroke',
  ];
  const randomDescription = descriptions[Math.floor(Math.random() * descriptions.length)];

  document.getElementById('latitude').value = randomLat.toFixed(4);
  document.getElementById('longitude').value = randomLon.toFixed(4);
  document.getElementById('severity').value = randomSeverity;
  document.getElementById('description').value = randomDescription;

  showNotification('Random emergency generated. Click "Create Emergency" to submit.', 'info');
}

// Show emergency details
function showDetails(emergencyId) {
  const emergency = emergencies.find((e) => e.id === emergencyId);
  if (emergency) {
    alert(
      `Emergency Details:\n\nID: #${emergency.id}\nSeverity: ${emergency.severity}/5\nStatus: ${emergency.status}\nLocation: ${emergency.latitude.toFixed(4)}, ${emergency.longitude.toFixed(4)}\nDescription: ${emergency.description}\nReported: ${new Date(emergency.timestamp).toLocaleString()}`
    );
  }
}

// Utility: Get severity name
function getSeverityName(severity) {
  switch (severity) {
    case 1:
      return 'minor';
    case 2:
      return 'moderate';
    case 3:
      return 'serious';
    case 4:
    case 5:
      return 'critical';
    default:
      return 'moderate';
  }
}

// Utility: Get status badge HTML
function getStatusBadge(status) {
  const badges = {
    pending: '<span class="status-badge status-pending">⏳ Pending</span>',
    assigned: '<span class="status-badge status-assigned">📍 Assigned</span>',
    'in-transit': '<span class="status-badge status-in-transit-badge">🚗 In Transit</span>',
    completed: '<span class="status-badge status-completed">✅ Completed</span>',
  };
  return badges[status] || '<span class="status-badge">Unknown</span>';
}

// Utility: Get time ago
function getTimeAgo(date) {
  const now = new Date();
  const secondsAgo = Math.floor((now - date) / 1000);

  if (secondsAgo < 60) return `${secondsAgo} seconds ago`;
  if (secondsAgo < 3600) return `${Math.floor(secondsAgo / 60)} minutes ago`;
  if (secondsAgo < 86400) return `${Math.floor(secondsAgo / 3600)} hours ago`;
  return date.toLocaleDateString();
}

// Show notification
function showNotification(message, type = 'info') {
  // Create a simple alert (you could replace this with a toast notification)
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;

  const dashboard = document.querySelector('.dashboard');
  dashboard.insertBefore(alertDiv, dashboard.firstChild);

  // Auto remove alert after 5 seconds
  setTimeout(() => {
    alertDiv.remove();
  }, 5000);
}
