# 🚀 STEP-BY-STEP EXECUTION GUIDE

## Phase 1: Environment Setup

### Step 1.1: Install Node.js
1. Go to https://nodejs.org/
2. Download LTS version (recommended)
3. Run installer
4. Check installation:
```bash
node --version
npm --version
```

### Step 1.2: Create Project Folder
1. Open Command Prompt (or PowerShell)
2. Run:
```bash
cd C:\
mkdir ambulance-dispatcher
cd ambulance-dispatcher
```

### Step 1.3: Download Project Files
Files needed:
- `package.json`
- `server.js`
- `src/dispatcher.js`
- `public/index.html`
- `public/style.css`
- `public/script.js`

Place them in: `C:\ambulance-dispatcher\`

Folder structure should be:
```
C:\ambulance-dispatcher\
├── package.json
├── server.js
├── README.md
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── src/
    └── dispatcher.js
```

---

## Phase 2: Installation

### Step 2.1: Install Dependencies
Open Command Prompt in project folder:

**Windows:**
```bash
cd C:\ambulance-dispatcher
npm install
```

**Expected Output:**
```
added 50 packages in 5s
```

**If npm install fails:**
- Clear npm cache: `npm cache clean --force`
- Try again: `npm install`

---

## Phase 3: Running the Application

### Step 3.1: Start the Server

In Command Prompt (in `C:\ambulance-dispatcher`), run:

```bash
npm start
```

**OR**

```bash
node server.js
```

**Expected Output:**
```
╔════════════════════════════════════════════╗
║  🚑 AMBULANCE DISPATCHER SYSTEM 🚑         ║
║  Server running on http://localhost:3000   ║
║  Dashboard: http://localhost:3000          ║
╚════════════════════════════════════════════╝
```

### Step 3.2: Keep Server Running
✅ DO NOT close this terminal window
✅ Server must stay running while using dashboard

---

## Phase 4: Access Dashboard

### Step 4.1: Open Web Browser
1. Open: Chrome, Firefox, Edge, or Safari
2. Go to: **http://localhost:3000**
3. Dashboard loads automatically

### Step 4.2: Dashboard Layout
```
┌─────────────────────────────────────────────┐
│  Header: Emergency Ambulance Dispatcher     │
├─────────────────────────────────────────────┤
│  📊 STATISTICS (6 cards)                    │
│  - Total Emergencies                        │
│  - Pending, Assigned, Completed             │
│  - Available & Busy Ambulances              │
├─────────────────────────────────────────────┤
│  📍 REPORT NEW EMERGENCY                    │
│  - Input: Latitude, Longitude               │
│  - Select: Severity Level                   │
│  - Add: Description                         │
│  - Button: Create Emergency                 │
├─────────────────────────────────────────────┤
│  🚗 AVAILABLE AMBULANCES                    │
│  - Display: All ambulances & status         │
├─────────────────────────────────────────────┤
│  🚨 ACTIVE EMERGENCIES                      │
│  - Display: All emergencies by severity     │
│  - Actions: Dispatch, Complete              │
└─────────────────────────────────────────────┘
```

---

## Phase 5: Testing the System

### Test 1: Creating an Emergency (5 minutes)

**Step 1:** Leave default values (New York coordinates)
- Latitude: `40.7128`
- Longitude: `-74.006`

**Step 2:** Select Severity
- Click dropdown
- Choose: `4 - Critical`

**Step 3:** Add Description
- Type: `Heart attack victim`

**Step 4:** Click "Create Emergency"
- Button turns green when ready
- Notification appears

**Expected Result:**
✅ New emergency appears in "Active Emergencies" section
✅ Statistics update (Total Emergencies: +1)
✅ Emergency card shows severity badge

---

### Test 2: Dispatching an Ambulance (5 minutes)

**Step 1:** Find the emergency you created
- Look in "Active Emergencies" section
- Find the red card (Critical severity)

**Step 2:** Click "🚨 Dispatch Ambulance"
- Confirmation dialog appears
- Click "OK" to confirm

**Expected Result:**
✅ Button changes to "✅ Complete Emergency"
✅ Notification shows:
   - Ambulance ID (e.g., "AMB001")
   - Distance (e.g., "1.2 km")
   - Estimated arrival (e.g., "2 minutes")
✅ Ambulance status changes from "available" to "in-transit"

---

### Test 3: Completing an Emergency (3 minutes)

**Step 1:** Find assigned emergency
- Look for "in-transit" status ambulance

**Step 2:** Click "✅ Complete Emergency"
- Confirmation dialog appears

**Step 3:** Click "OK"

**Expected Result:**
✅ Emergency status changes to "Completed"
✅ Emergency card becomes green
✅ Ambulance status changes back to "available"
✅ Completed emergencies count increases

---

### Test 4: Multiple Emergencies (10 minutes)

**Scenario:** Test system with multiple simultaneous emergencies

**Step 1:** Create 5 emergencies with different coordinates
```
Emergency 1: Lat 40.7128, Lon -74.006, Severity 5 (Heart attack)
Emergency 2: Lat 40.7150, Lon -74.003, Severity 4 (Stroke)
Emergency 3: Lat 40.7170, Lon -74.008, Severity 3 (Bleeding)
Emergency 4: Lat 40.7050, Lon -74.010, Severity 2 (Fracture)
Emergency 5: Lat 40.7200, Lon -74.000, Severity 1 (Minor)
```

**Step 2:** Observe sorting by severity
- Critical (Red) appears first
- Minor (Green) appears last

**Step 3:** Dispatch ambulances for each
- Observe nearest ambulance selection
- Check distances and times

**Step 4:** Complete emergencies in different order
- Complete non-sequentially
- Verify ambulance reassignment

**Expected Result:**
✅ System handles multiple emergencies
✅ Priority queue works (high severity first)
✅ Ambulances reused efficiently
✅ No errors or crashes

---

### Test 5: Generate Random Emergency (5 minutes)

**Step 1:** Click "🎲 Generate Random"
- Form auto-fills with random data
- Random location around New York
- Random severity level
- Random description

**Step 2:** Click "Create Emergency"

**Expected Result:**
✅ Emergency created with random values
✅ Can dispatch ambulance
✅ System responds correctly

---

## Phase 6: Performance Monitoring

### Check System Performance

**Dashboard shows:**
- Real-time statistics (updates every 5 seconds)
- Ambulance locations and status
- Emergency status and severity
- Estimated arrival times

**Browser Console (Ctrl+Shift+I):**
- No errors
- Smooth data loading
- Response times < 1 second

---

## Phase 7: Troubleshooting

### Problem: "Cannot GET /"
**Solution:**
```bash
1. Stop server (Ctrl+C)
2. Verify files in public/ folder
3. npm start
4. Refresh browser
```

### Problem: "Connection refused" at localhost:3000
**Solution:**
```bash
1. Check if npm start is running
2. Look for error messages in terminal
3. Kill any process on port 3000:
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
4. npm start again
```

### Problem: Ambulances not showing
**Solution:**
```bash
1. Refresh page (Ctrl+R or F5)
2. Clear cache (Ctrl+Shift+Delete)
3. Check browser console (F12)
4. Restart server (Ctrl+C, then npm start)
```

### Problem: "Module not found"
**Solution:**
```bash
1. Delete node_modules folder
2. npm install
3. npm start
```

---

## Phase 8: API Testing (Advanced)

### Using PowerShell to Test API

**Test 1: Get Statistics**
```powershell
Invoke-WebRequest -Uri http://localhost:3000/api/stats
```

**Test 2: Get All Ambulances**
```powershell
Invoke-WebRequest -Uri http://localhost:3000/api/ambulances
```

**Test 3: Create Emergency via API**
```powershell
$body = @{
    latitude = 40.7128
    longitude = -74.006
    severity = 5
    description = "Test emergency"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/api/emergency/create `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

---

## Phase 9: Monitoring & Logging

### Server Console Information

When server runs, it shows:
- Request timestamps
- API endpoint calls
- Response times
- Any errors

**Example:**
```
[2026-04-22 10:30:45] GET /api/stats - 5ms
[2026-04-22 10:30:50] POST /api/emergency/create - 12ms
[2026-04-22 10:30:52] POST /api/dispatch - 8ms
```

---

## Phase 10: Stopping & Restarting

### Stop Server
In Command Prompt:
```bash
Ctrl+C
```

**Expected Output:**
```
^C
```

### Restart Server
```bash
npm start
```

---

## Complete Workflow Example

### Scenario: Single Emergency Response

**Time: ~5 minutes**

```
1. [00:00] Open http://localhost:3000
2. [00:30] Create Emergency (Lat: 40.7128, Lon: -74.006, Severity: 5)
3. [01:00] Click "Dispatch Ambulance"
4. [01:30] View notification (AMB001 dispatched, 1.2km, 2 minutes)
5. [02:00] Observe emergency status: "assigned"
6. [02:30] Observe ambulance status: "in-transit"
7. [03:00] Click "Complete Emergency"
8. [03:30] Observe emergency status: "completed"
9. [04:00] Observe ambulance status: "available"
10. [04:30] Create another emergency to repeat
```

---

## Files & Code Summary

### File Purposes

| File | Purpose |
|------|---------|
| `package.json` | Node dependencies configuration |
| `server.js` | Express server & API routes |
| `src/dispatcher.js` | Core algorithms & data structures |
| `public/index.html` | Web interface markup |
| `public/style.css` | Dashboard styling |
| `public/script.js` | Frontend interactivity |

### Key Data Structures

1. **Priority Queue** - Manages emergencies by severity
2. **Graph** - Represents city map
3. **Hash Maps** - Fast lookup (ambulances, emergencies)

### Key Algorithms

1. **Dijkstra's Algorithm** - Shortest path
2. **Greedy Algorithm** - Nearest ambulance
3. **Haversine Formula** - GPS distance calculation

---

## Advanced Configuration

### Change Port Number
Edit `server.js`, line 2:
```javascript
const PORT = 3000;  // Change to 3001, 8000, etc.
```

### Add More Ambulances
Edit `server.js`, function `initializeSampleData()`:
```javascript
dispatcher.registerAmbulance('AMB006', 40.72, -74.01);
dispatcher.registerAmbulance('AMB007', 40.71, -74.02);
```

### Adjust Refresh Rate
Edit `public/script.js`, line 26:
```javascript
setInterval(refreshData, 5000);  // Change 5000 to refresh every X ms
```

---

## Next Steps

After successful testing:

1. ✅ Verify all features work
2. ✅ Test with multiple emergencies
3. ✅ Review code and algorithms
4. ✅ Understand data structures
5. ✅ Ready for deployment or extension

---

## Success Checklist

- [ ] Node.js installed
- [ ] Files in correct locations
- [ ] `npm install` completed successfully
- [ ] Server running (npm start)
- [ ] Dashboard loads at localhost:3000
- [ ] Can create emergency
- [ ] Can dispatch ambulance
- [ ] Can complete emergency
- [ ] Statistics update correctly
- [ ] Multiple emergencies work
- [ ] All features tested

---

**You're ready to use the system!** 🎉

For detailed information, see: **README.md**
