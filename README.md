# 🚑 Emergency Ambulance Dispatcher System

A complete web-based emergency ambulance dispatch system using **Data Structures and Algorithms** for optimal ambulance routing and emergency prioritization.

## 📋 Features

✅ **Real-time Dashboard** - Live emergency and ambulance status tracking
✅ **Priority Queue** - Emergency prioritization by severity level
✅ **Dijkstra's Algorithm** - Shortest path calculation for ambulance routing
✅ **Greedy Algorithm** - Nearest ambulance dispatch
✅ **Responsive UI** - Works on desktop and mobile devices
✅ **RESTful API** - Complete backend API for integration

## 🏗️ Project Structure

```
ambulance-dispatcher/
├── public/
│   ├── index.html          # Frontend dashboard
│   ├── style.css           # Styling
│   └── script.js           # Frontend logic
├── src/
│   └── dispatcher.js       # Data structures & algorithms
├── server.js               # Express server
├── package.json            # Dependencies
└── README.md              # This file
```

## 🔧 Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Modern web browser** (Chrome, Firefox, Edge, Safari)
- **Text editor** (VS Code recommended)

## 📦 Installation & Setup

### Step 1: Navigate to Project Directory
```bash
cd C:\ambulance-dispatcher
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- **express** - Web framework
- **cors** - Cross-origin requests
- **body-parser** - JSON parsing

### Step 3: Start the Server
```bash
npm start
```

Expected output:
```
╔════════════════════════════════════════════╗
║  🚑 AMBULANCE DISPATCHER SYSTEM 🚑         ║
║  Server running on http://localhost:3000   ║
║  Dashboard: http://localhost:3000          ║
╚════════════════════════════════════════════╝
```

### Step 4: Open Dashboard in Browser
- Go to: **http://localhost:3000**
- The dashboard will load automatically

## 🚀 Quick Start Guide

### Creating an Emergency
1. Scroll to "Report New Emergency" section
2. Enter or keep default coordinates:
   - Latitude: `40.7128`
   - Longitude: `-74.006`
3. Select severity level (1-5)
4. Add description (e.g., "Heart attack")
5. Click "Create Emergency"

### Dispatching an Ambulance
1. New emergency appears in "Active Emergencies" section
2. Click "🚨 Dispatch Ambulance"
3. Nearest ambulance will be assigned automatically
4. Distance and estimated arrival time displayed

### Completing an Emergency
1. After ambulance arrives, click "✅ Complete Emergency"
2. Emergency status changes to completed
3. Ambulance becomes available again

### Quick Actions
- **🔄 Refresh Data** - Update dashboard manually
- **🗑️ Clear Completed** - Hide completed emergencies
- **🎲 Generate Random** - Create random emergency for testing

## 📊 Data Structures Used

### 1. **Priority Queue (Min Heap)**
- **Purpose**: Prioritize emergencies by severity
- **Location**: `src/dispatcher.js` - `PriorityQueue` class
- **Critical emergencies processed first**

### 2. **Graph**
- **Purpose**: Represent city map and roads
- **Location**: `src/dispatcher.js` - `Graph` class
- **Used for pathfinding algorithms**

### 3. **Hash Maps**
- **Purpose**: Fast O(1) lookup of ambulances and emergencies
- **Implementation**: JavaScript `Map` objects

### 4. **Arrays & Linked Lists**
- **Purpose**: Store ambulance and emergency data
- **Dynamic sizing for real-time updates**

## 🧮 Algorithms Used

### 1. **Dijkstra's Algorithm**
- **Function**: `dijkstra(startVertex)`
- **Purpose**: Find shortest path between locations
- **Complexity**: O(V² + E) with simple implementation
- **Use Case**: Optimal ambulance routing

### 2. **Greedy Algorithm (Nearest Neighbor)**
- **Function**: `findNearestAmbulance(emergency)`
- **Purpose**: Find nearest available ambulance
- **Complexity**: O(n) where n = number of ambulances
- **Use Case**: Quick ambulance dispatch

### 3. **Haversine Formula**
- **Function**: `calculateDistance(lat1, lon1, lat2, lon2)`
- **Purpose**: Calculate real-world distance between coordinates
- **Formula**: Uses latitude/longitude to calculate km distance
- **Accuracy**: Accounts for Earth's curvature

## 🌐 API Endpoints

### Get Statistics
```
GET /api/stats
```
Response:
```json
{
  "success": true,
  "data": {
    "totalEmergencies": 5,
    "pendingEmergencies": 1,
    "assignedEmergencies": 2,
    "completedEmergencies": 2,
    "totalAmbulances": 5,
    "availableAmbulances": 3,
    "busyAmbulances": 2
  }
}
```

### Create Emergency
```
POST /api/emergency/create
```
Request:
```json
{
  "latitude": 40.7128,
  "longitude": -74.006,
  "severity": 4,
  "description": "Heart attack victim"
}
```

### Get All Emergencies
```
GET /api/emergencies
```

### Get All Ambulances
```
GET /api/ambulances
```

### Dispatch Ambulance
```
POST /api/dispatch
```
Request:
```json
{
  "emergencyId": 1
}
```

### Complete Emergency
```
POST /api/emergency/complete
```
Request:
```json
{
  "emergencyId": 1
}
```

### Update Ambulance Location
```
POST /api/ambulance/update-location
```
Request:
```json
{
  "ambulanceId": "AMB001",
  "latitude": 40.715,
  "longitude": -74.003
}
```

## 🎯 Sample Data Initialized

### Ambulances (Pre-registered)
- AMB001: 40.7128, -74.006
- AMB002: 40.7150, -74.003
- AMB003: 40.7170, -74.008
- AMB004: 40.7050, -74.010
- AMB005: 40.7200, -74.000

### City Map Locations
- Hospital_A, Hospital_B, Station_1, Station_2, Station_3

## 🧪 Testing the System

### Test Scenario 1: Single Emergency
```
1. Create emergency (Severity 5)
2. Click "Dispatch Ambulance"
3. Observe nearest ambulance assigned
4. Click "Complete Emergency"
5. Check ambulance status changes to "available"
```

### Test Scenario 2: Multiple Emergencies
```
1. Create 3-5 emergencies with different severities
2. Dispatch ambulances for each
3. Observe priority queue handling
4. Complete emergencies in order
```

### Test Scenario 3: Performance
```
1. Generate 10 random emergencies
2. Dispatch all ambulances
3. Monitor response times
4. Test nearby location calculations
```

## 🔴 Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution**: Run `npm install` in the project directory

### Issue: Port 3000 already in use
**Solution**: 
- Option 1: Close application using port 3000
- Option 2: Change PORT in `server.js` to different number (3001, 3002, etc.)

### Issue: Dashboard not loading
**Solution**:
- Ensure server is running: `npm start`
- Check browser console for errors (F12)
- Try clearing browser cache (Ctrl+Shift+Delete)
- Use incognito/private window

### Issue: Ambulances not appearing
**Solution**:
- Refresh page (Ctrl+R)
- Check browser console for fetch errors
- Verify server is running and accessible

## 📈 Performance Optimization Tips

1. **Batch Updates**: Group multiple API calls
2. **Caching**: Cache ambulance locations for 2-3 seconds
3. **Indexing**: Use Map data structure for O(1) lookups
4. **Algorithm Choice**: 
   - Greedy for speed (real-time dispatch)
   - Dijkstra for accuracy (route planning)

## 🚀 Advanced Features (Extensions)

### Add Real Map Integration
```javascript
// Use Google Maps API or Leaflet.js
const map = L.map('map').setView([40.7128, -74.006], 13);
```

### Add Database
```javascript
// Use MongoDB or PostgreSQL
const db = new Database('mongodb://localhost:27017');
```

### Add Real-time WebSocket
```javascript
// Use Socket.io for live updates
const io = require('socket.io')(server);
```

### Add ML Predictions
```javascript
// Predict emergency severity based on call characteristics
const model = tf.loadLayersModel('model.json');
```

## 📝 Code Explanation

### Priority Queue (src/dispatcher.js)
```javascript
class PriorityQueue {
  enqueue(element, priority) {
    // Insert element maintaining priority order
  }
  dequeue() {
    // Remove and return highest priority element
  }
}
```

### Dijkstra's Algorithm (src/dispatcher.js)
```javascript
dijkstra(startVertex) {
  // Initialize distances (all infinity except start = 0)
  // Use priority queue to always process nearest unvisited vertex
  // Update distances to neighbors if shorter path found
}
```

### Nearest Ambulance Dispatch (src/dispatcher.js)
```javascript
findNearestAmbulance(emergency) {
  // O(n) iteration through all ambulances
  // Calculate distance to emergency location
  // Return ambulance with minimum distance
}
```

## 📚 Resources

- **Node.js Docs**: https://nodejs.org/docs/
- **Express.js Guide**: https://expressjs.com/
- **Algorithm Visualizations**: https://www.visualgo.net/
- **Data Structures**: https://www.geeksforgeeks.org/data-structures/

## 👨‍💻 System Architecture

```
┌─────────────────────────────────────────┐
│         Web Browser (Frontend)          │
│    HTML/CSS/JavaScript Dashboard       │
└────────────────┬────────────────────────┘
                 │ HTTP/JSON
                 ▼
┌─────────────────────────────────────────┐
│      Express.js Server (Backend)        │
│    RESTful API Endpoints                │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│    Dispatcher System (Core Logic)       │
│  • Priority Queue                       │
│  • Dijkstra's Algorithm                 │
│  • Graph Data Structure                 │
│  • Greedy Algorithm                     │
└─────────────────────────────────────────┘
```

## 📄 License

Free to use and modify for educational purposes.

## 🤝 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review API documentation
3. Check browser console for errors
4. Verify all files are in correct locations

---

**Version**: 1.0.0  
**Last Updated**: 2026  
**Status**: ✅ Production Ready
