const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { AmbulanceDispatcher } = require('./src/dispatcher');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Initialize Dispatcher
const dispatcher = new AmbulanceDispatcher();

// Initialize sample data
function initializeSampleData() {
  // Register ambulances with initial locations
  dispatcher.registerAmbulance('AMB001', 40.7128, -74.006); // New York
  dispatcher.registerAmbulance('AMB002', 40.715, -74.003);
  dispatcher.registerAmbulance('AMB003', 40.717, -74.008);
  dispatcher.registerAmbulance('AMB004', 40.705, -74.01);
  dispatcher.registerAmbulance('AMB005', 40.72, -74.0);

  // Add locations to map
  const locations = ['Hospital_A', 'Hospital_B', 'Station_1', 'Station_2', 'Station_3'];
  locations.forEach((loc) => dispatcher.addLocationToMap(loc));

  // Connect locations
  dispatcher.connectLocations('Hospital_A', 'Station_1', 5);
  dispatcher.connectLocations('Hospital_A', 'Station_2', 8);
  dispatcher.connectLocations('Station_1', 'Station_3', 6);
  dispatcher.connectLocations('Station_2', 'Hospital_B', 7);
  dispatcher.connectLocations('Station_3', 'Hospital_B', 4);
}

// Routes

// Get all emergencies
app.get('/api/emergencies', (req, res) => {
  const emergencies = dispatcher.getAllEmergencies();
  res.json({
    success: true,
    data: emergencies,
    count: emergencies.length,
  });
});

// Get all ambulances
app.get('/api/ambulances', (req, res) => {
  const ambulances = dispatcher.getAllAmbulances();
  const ambulanceData = ambulances.map((amb) => ({
    id: amb.id,
    latitude: amb.latitude,
    longitude: amb.longitude,
    status: amb.status,
    currentEmergency: amb.currentEmergency,
  }));
  res.json({
    success: true,
    data: ambulanceData,
    count: ambulanceData.length,
  });
});

// Create new emergency request
app.post('/api/emergency/create', (req, res) => {
  try {
    const { latitude, longitude, severity, description } = req.body;

    if (!latitude || !longitude || !severity) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: latitude, longitude, severity',
      });
    }

    const emergency = dispatcher.createEmergency(
      latitude,
      longitude,
      severity,
      description || 'Emergency'
    );

    res.json({
      success: true,
      data: emergency,
      message: 'Emergency created successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Dispatch ambulance to emergency
app.post('/api/dispatch', (req, res) => {
  try {
    const { emergencyId } = req.body;

    if (!emergencyId) {
      return res.status(400).json({
        success: false,
        message: 'emergencyId is required',
      });
    }

    const result = dispatcher.dispatchAmbulance(emergencyId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update ambulance location
app.post('/api/ambulance/update-location', (req, res) => {
  try {
    const { ambulanceId, latitude, longitude } = req.body;

    if (!ambulanceId || latitude === undefined || longitude === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
      });
    }

    const success = dispatcher.updateAmbulanceLocation(ambulanceId, latitude, longitude);
    res.json({
      success,
      message: success ? 'Location updated' : 'Ambulance not found',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Complete emergency
app.post('/api/emergency/complete', (req, res) => {
  try {
    const { emergencyId } = req.body;

    if (!emergencyId) {
      return res.status(400).json({
        success: false,
        message: 'emergencyId is required',
      });
    }

    const success = dispatcher.completeEmergency(emergencyId);
    res.json({
      success,
      message: success ? 'Emergency completed' : 'Emergency not found',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get dashboard statistics
app.get('/api/stats', (req, res) => {
  const emergencies = dispatcher.getAllEmergencies();
  const ambulances = dispatcher.getAllAmbulances();

  const stats = {
    totalEmergencies: emergencies.length,
    pendingEmergencies: emergencies.filter((e) => e.status === 'pending').length,
    assignedEmergencies: emergencies.filter((e) => e.status === 'assigned').length,
    completedEmergencies: emergencies.filter((e) => e.status === 'completed').length,
    totalAmbulances: ambulances.length,
    availableAmbulances: ambulances.filter((a) => a.status === 'available').length,
    busyAmbulances: ambulances.filter((a) => a.status === 'in-transit').length,
  };

  res.json({ success: true, data: stats });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  initializeSampleData();
  console.log(`
╔════════════════════════════════════════════╗
║  🚑 AMBULANCE DISPATCHER SYSTEM 🚑         ║
║  Server running on http://localhost:${PORT}  ║
║  Dashboard: http://localhost:${PORT}        ║
╚════════════════════════════════════════════╝
  `);
});
