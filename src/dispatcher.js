// DATA STRUCTURES AND ALGORITHMS FOR AMBULANCE DISPATCHER

// Priority Queue Implementation (Min Heap)
class PriorityQueue {
  constructor() {
    this.items = [];
  }

  enqueue(element, priority) {
    const queueElement = { element, priority };
    let added = false;

    for (let i = 0; i < this.items.length; i++) {
      if (queueElement.priority < this.items[i].priority) {
        this.items.splice(i, 0, queueElement);
        added = true;
        break;
      }
    }

    if (!added) {
      this.items.push(queueElement);
    }
  }

  dequeue() {
    if (this.items.length === 0) return null;
    return this.items.shift().element;
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  peek() {
    if (this.items.length === 0) return null;
    return this.items[0].element;
  }
}

// Graph Implementation for City Map
class Graph {
  constructor() {
    this.vertices = [];
    this.adjacencyList = {};
  }

  addVertex(vertex) {
    this.vertices.push(vertex);
    this.adjacencyList[vertex] = [];
  }

  addEdge(vertex1, vertex2, weight = 1) {
    this.adjacencyList[vertex1].push({ node: vertex2, weight });
    this.adjacencyList[vertex2].push({ node: vertex1, weight });
  }

  // Dijkstra's Algorithm - Find shortest path
  dijkstra(startVertex) {
    const distances = {};
    const previous = {};
    const pq = new PriorityQueue();

    for (let vertex of this.vertices) {
      distances[vertex] = Infinity;
      previous[vertex] = null;
    }

    distances[startVertex] = 0;
    pq.enqueue(startVertex, 0);

    while (!pq.isEmpty()) {
      const current = pq.dequeue();

      for (let neighbor of this.adjacencyList[current]) {
        const distance = distances[current] + neighbor.weight;

        if (distance < distances[neighbor.node]) {
          distances[neighbor.node] = distance;
          previous[neighbor.node] = current;
          pq.enqueue(neighbor.node, distance);
        }
      }
    }

    return { distances, previous };
  }

  // Find shortest path between two vertices
  findShortestPath(startVertex, endVertex) {
    const { previous } = this.dijkstra(startVertex);
    const path = [];
    let current = endVertex;

    while (current !== null) {
      path.unshift(current);
      current = previous[current];
    }

    return path[0] === startVertex ? path : [];
  }
}

// Emergency Request Class
class EmergencyRequest {
  constructor(id, latitude, longitude, severity, description) {
    this.id = id;
    this.latitude = latitude;
    this.longitude = longitude;
    this.severity = severity; // 1-5 (1 = low, 5 = critical)
    this.description = description;
    this.timestamp = new Date();
    this.status = 'pending'; // pending, assigned, in-transit, arrived
  }
}

// Ambulance Class
class Ambulance {
  constructor(id, latitude, longitude) {
    this.id = id;
    this.latitude = latitude;
    this.longitude = longitude;
    this.status = 'available'; // available, in-transit, at-hospital
    this.currentEmergency = null;
    this.distanceTraveled = 0;
  }

  updateLocation(latitude, longitude) {
    this.latitude = latitude;
    this.longitude = longitude;
  }

  setStatus(status) {
    this.status = status;
  }

  assignEmergency(emergencyId) {
    this.currentEmergency = emergencyId;
    this.status = 'in-transit';
  }

  releaseEmergency() {
    this.currentEmergency = null;
    this.status = 'available';
  }
}

// Dispatcher System - Main Logic
class AmbulanceDispatcher {
  constructor() {
    this.emergencies = new Map(); // id -> EmergencyRequest
    this.ambulances = new Map(); // id -> Ambulance
    this.emergencyQueue = new PriorityQueue(); // Priority queue of emergencies
    this.cityMap = new Graph();
    this.emergencyCounter = 0;
  }

  // Add hospital/location to map
  addLocationToMap(location) {
    this.cityMap.addVertex(location);
  }

  // Connect locations with distance
  connectLocations(location1, location2, distance) {
    this.cityMap.addEdge(location1, location2, distance);
  }

  // Register ambulance
  registerAmbulance(ambulanceId, latitude, longitude) {
    const ambulance = new Ambulance(ambulanceId, latitude, longitude);
    this.ambulances.set(ambulanceId, ambulance);
    return ambulance;
  }

  // Create emergency request
  createEmergency(latitude, longitude, severity, description) {
    this.emergencyCounter++;
    const emergency = new EmergencyRequest(
      this.emergencyCounter,
      latitude,
      longitude,
      severity,
      description
    );
    this.emergencies.set(emergency.id, emergency);
    this.emergencyQueue.enqueue(emergency, 6 - severity); // Lower priority number = higher priority
    return emergency;
  }

  // Calculate distance between two coordinates (Haversine formula)
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // Find nearest available ambulance to emergency (Greedy Algorithm)
  findNearestAmbulance(emergency) {
    let nearestAmbulance = null;
    let minDistance = Infinity;

    for (let ambulance of this.ambulances.values()) {
      if (ambulance.status === 'available') {
        const distance = this.calculateDistance(
          ambulance.latitude,
          ambulance.longitude,
          emergency.latitude,
          emergency.longitude
        );

        if (distance < minDistance) {
          minDistance = distance;
          nearestAmbulance = ambulance;
        }
      }
    }

    return { ambulance: nearestAmbulance, distance: minDistance };
  }

  // Dispatch ambulance to emergency
  dispatchAmbulance(emergencyId) {
    const emergency = this.emergencies.get(emergencyId);
    if (!emergency) return { success: false, message: 'Emergency not found' };

    const { ambulance, distance } = this.findNearestAmbulance(emergency);
    if (!ambulance) return { success: false, message: 'No available ambulance' };

    ambulance.assignEmergency(emergencyId);
    emergency.status = 'assigned';

    return {
      success: true,
      ambulance: {
        id: ambulance.id,
        location: { lat: ambulance.latitude, lon: ambulance.longitude },
      },
      distance: distance.toFixed(2),
      estimatedTime: (distance / 40 * 60).toFixed(0), // Assuming 40 km/h average speed
    };
  }

  // Get all emergencies
  getAllEmergencies() {
    return Array.from(this.emergencies.values());
  }

  // Get all ambulances
  getAllAmbulances() {
    return Array.from(this.ambulances.values());
  }

  // Update ambulance location
  updateAmbulanceLocation(ambulanceId, latitude, longitude) {
    const ambulance = this.ambulances.get(ambulanceId);
    if (ambulance) {
      ambulance.updateLocation(latitude, longitude);
      return true;
    }
    return false;
  }

  // Complete emergency
  completeEmergency(emergencyId) {
    const emergency = this.emergencies.get(emergencyId);
    if (!emergency) return false;

    emergency.status = 'completed';

    if (emergency.id) {
      const ambulance = Array.from(this.ambulances.values()).find(
        (a) => a.currentEmergency === emergencyId
      );
      if (ambulance) {
        ambulance.releaseEmergency();
      }
    }

    return true;
  }

  // Get next emergency from queue
  getNextEmergency() {
    return this.emergencyQueue.peek();
  }
}

module.exports = { AmbulanceDispatcher, Ambulance, EmergencyRequest, PriorityQueue, Graph };
