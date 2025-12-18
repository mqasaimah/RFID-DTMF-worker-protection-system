// Assisted Worker Protection System - Simulated Radio Frequency Data
// All data is simulated for demonstration purposes

// Simulated Data Structures
let responders = [];
let vehicles = [];
let alerts = [];
let trafficSignals = [];

// Initialize simulated data
function initializeData() {
    // Initialize Responders with San Antonio locations (lat/lng converted to map coordinates) and profile pictures
    responders = [
        { id: 'RF-001', name: 'Officer Martinez', role: 'Law Enforcement', status: 'active', rfid: 'RFID-7A3B', dtmf: 'DTMF-1234', signalStrength: 85, lastUpdate: Date.now(), lat: 29.4241, lng: -98.4936, mapX: 25, mapY: 30, avatar: 'https://ui-avatars.com/api/?name=Officer+Martinez&background=8b1515&color=fff&size=128&bold=true' },
        { id: 'RF-002', name: 'Firefighter Chen', role: 'Fire Rescue', status: 'emergency', rfid: 'RFID-8C4D', dtmf: 'DTMF-5678', signalStrength: 92, lastUpdate: Date.now(), lat: 29.4316, lng: -98.4856, mapX: 45, mapY: 25, avatar: 'https://ui-avatars.com/api/?name=Firefighter+Chen&background=a01a1a&color=fff&size=128&bold=true' },
        { id: 'RF-003', name: 'Paramedic Johnson', role: 'Medical Response', status: 'active', rfid: 'RFID-9E5F', dtmf: 'DTMF-9012', signalStrength: 78, lastUpdate: Date.now(), lat: 29.4167, lng: -98.5000, mapX: 15, mapY: 50, avatar: 'https://ui-avatars.com/api/?name=Paramedic+Johnson&background=2d7a2d&color=fff&size=128&bold=true' },
        { id: 'RF-004', name: 'Traffic Officer Lee', role: 'Traffic Control', status: 'active', rfid: 'RFID-1A2B', dtmf: 'DTMF-3456', signalStrength: 88, lastUpdate: Date.now(), lat: 29.4289, lng: -98.4897, mapX: 60, mapY: 40, avatar: 'https://ui-avatars.com/api/?name=Traffic+Officer+Lee&background=8b1515&color=fff&size=128&bold=true' },
        { id: 'RF-005', name: 'Disaster Relief Worker', role: 'Emergency Response', status: 'warning', rfid: 'RFID-2C3D', dtmf: 'DTMF-7890', signalStrength: 65, lastUpdate: Date.now(), lat: 29.4100, lng: -98.5100, mapX: 75, mapY: 60, avatar: 'https://ui-avatars.com/api/?name=Disaster+Relief&background=b8860b&color=fff&size=128&bold=true' }
    ];

    // Initialize Vehicles
    vehicles = [
        { id: 'VH-001', type: 'Fire Engine', frequency: '462.125 MHz', status: 'emergency', rfid: 'RFID-VEH-001', pattern: 'PATTERN-A', location: 'Zone 3', signalStrength: 95 },
        { id: 'VH-002', type: 'Ambulance', frequency: '462.175 MHz', status: 'active', rfid: 'RFID-VEH-002', pattern: 'PATTERN-B', location: 'Zone 1', signalStrength: 82 },
        { id: 'VH-003', type: 'Police Cruiser', frequency: '462.225 MHz', status: 'active', rfid: 'RFID-VEH-003', pattern: 'PATTERN-C', location: 'Zone 2', signalStrength: 90 },
        { id: 'VH-004', type: 'Command Vehicle', frequency: '462.275 MHz', status: 'active', rfid: 'RFID-VEH-004', pattern: 'PATTERN-D', location: 'Zone 4', signalStrength: 98 }
    ];

    // Initialize Traffic Signals
    trafficSignals = [
        { id: 'TS-001', location: 'Main St & 1st Ave', status: 'green', override: true, rfid: 'RFID-TS-001' },
        { id: 'TS-002', location: 'Highway 101 & Oak St', status: 'green', override: true, rfid: 'RFID-TS-002' },
        { id: 'TS-003', location: 'Elm St & Park Blvd', status: 'red', override: false, rfid: 'RFID-TS-003' },
        { id: 'TS-004', location: 'Commerce Dr & 5th St', status: 'green', override: true, rfid: 'RFID-TS-004' }
    ];

    // Initialize Alerts
    alerts = [
        { id: 'ALT-001', type: 'emergency', title: 'Emergency Response Activated', message: 'Firefighter Chen requesting immediate backup. Signal strength critical.', source: 'RFID-8C4D', timestamp: Date.now() - 120000 },
        { id: 'ALT-002', type: 'priority', title: 'Traffic Signal Override', message: 'Emergency vehicle detected. Traffic signals switched to green on Main St & 1st Ave.', source: 'RFID-VEH-001', timestamp: Date.now() - 60000 },
        { id: 'ALT-003', type: 'priority', title: 'Low Signal Strength Warning', message: 'Disaster Relief Worker signal strength below threshold. DTMF signal intermittent.', source: 'RFID-2C3D', timestamp: Date.now() - 30000 }
    ];
}

// Render Responders
function renderResponders() {
    const container = document.getElementById('respondersList');
    container.innerHTML = '';
    
    responders.forEach(responder => {
        const card = document.createElement('div');
        card.className = `responder-card-item ${responder.status === 'emergency' ? 'emergency' : responder.status === 'warning' ? 'warning' : ''}`;
        
        const lastUpdate = new Date(responder.lastUpdate);
        const timeString = lastUpdate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        card.innerHTML = `
            <div class="responder-avatar">
                <img src="${responder.avatar}" alt="${responder.name}">
            </div>
            <div class="responder-details">
                <div class="responder-name">${responder.name}</div>
                <div class="responder-role">${responder.role}</div>
                <div class="responder-meta">
                    <div class="responder-meta-item">
                        <span>🕐</span>
                        <span>Last updated Today at ${timeString}</span>
                    </div>
                    <div class="responder-meta-item">
                        <span>📡</span>
                        <span class="signal-strength-value">${Math.round(responder.signalStrength * 10) / 10}%</span>
                    </div>
                    <div class="responder-meta-item">
                        <span>📋</span>
                        <span>${responder.id}</span>
                    </div>
                </div>
                <div class="responder-status-badge status-${responder.status}">
                    <span>●</span>
                    <span>${responder.status.toUpperCase()}</span>
                    <span class="frequency-icon ${responder.status}">
                        ${getFrequencyIcon(responder.status)}
                    </span>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Get frequency icon SVG based on status
function getFrequencyIcon(status) {
    const icons = {
        active: `<svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.16 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z"/>
        </svg>`,
        warning: `<svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
        </svg>`,
        emergency: `<svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>`
    };
    return icons[status] || icons.active;
}

// Render Vehicles
function renderVehicles() {
    const container = document.getElementById('vehiclesList');
    container.innerHTML = '';
    
    vehicles.forEach(vehicle => {
        const card = document.createElement('div');
        card.className = `vehicle-card-item ${vehicle.status === 'emergency' ? 'emergency' : ''}`;
        
        card.innerHTML = `
            <div class="vehicle-header">
                <div class="vehicle-type">${vehicle.type}</div>
                <div class="vehicle-frequency">${vehicle.frequency}</div>
            </div>
            <div class="vehicle-info">
                <div class="vehicle-info-item">
                    <span class="vehicle-info-label">Vehicle ID:</span>
                    <span class="vehicle-info-value">${vehicle.id}</span>
                </div>
                <div class="vehicle-info-item">
                    <span class="vehicle-info-label">RFID:</span>
                    <span class="vehicle-info-value">${vehicle.rfid}</span>
                </div>
                <div class="vehicle-info-item">
                    <span class="vehicle-info-label">Pattern:</span>
                    <span class="vehicle-info-value">${vehicle.pattern}</span>
                </div>
                <div class="vehicle-info-item">
                    <span class="vehicle-info-label">Location:</span>
                    <span class="vehicle-info-value">${vehicle.location}</span>
                </div>
                <div class="vehicle-info-item">
                    <span class="vehicle-info-label">Signal:</span>
                    <span class="vehicle-info-value">${vehicle.signalStrength}%</span>
                </div>
            </div>
            <div class="responder-status-badge status-${vehicle.status}">
                <span>●</span>
                <span>${vehicle.status.toUpperCase()}</span>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Render Alerts
function renderAlerts() {
    const container = document.getElementById('alertsContainer');
    container.innerHTML = '';
    
    // Sort alerts by timestamp (newest first)
    const sortedAlerts = [...alerts].sort((a, b) => b.timestamp - a.timestamp);
    
    sortedAlerts.forEach(alert => {
        const card = document.createElement('div');
        card.className = `alert-card-item ${alert.type === 'priority' ? 'priority' : ''}`;
        
        const timeAgo = Math.floor((Date.now() - alert.timestamp) / 1000);
        const timeString = timeAgo < 60 ? `${timeAgo}s ago` : `${Math.floor(timeAgo / 60)}m ago`;
        
        card.innerHTML = `
            <div class="alert-header">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-time">${timeString}</div>
            </div>
            <div class="alert-message">${alert.message}</div>
            <div class="alert-source">Signal Source: ${alert.source} (Radio Signal-Based)</div>
        `;
        
        container.appendChild(card);
    });
}

// Render Traffic Signals
function renderTrafficSignals() {
    const container = document.getElementById('trafficSignalsGrid');
    container.innerHTML = '';
    
    trafficSignals.forEach(signal => {
        const card = document.createElement('div');
        card.className = 'traffic-signal-card';
        
        card.innerHTML = `
            <div class="traffic-signal-location">${signal.location}</div>
            <div class="traffic-light ${signal.status}"></div>
            <div class="traffic-status ${signal.override ? 'override' : ''}">
                ${signal.override ? 'Emergency Override Active' : 'Normal Operation'}
            </div>
            <div style="margin-top: 8px; font-size: 11px; color: #888;">
                RFID: ${signal.rfid}
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Render City Map with Responder Locations
function renderCityMap(mapContainerId = 'cityMap') {
    const container = document.getElementById(mapContainerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    // Draw street grid (Google Maps-like street layout)
    const streets = [
        { type: 'horizontal', top: '15%' },
        { type: 'horizontal', top: '30%' },
        { type: 'horizontal', top: '45%' },
        { type: 'horizontal', top: '60%' },
        { type: 'horizontal', top: '75%' },
        { type: 'horizontal', top: '90%' },
        { type: 'vertical', left: '10%' },
        { type: 'vertical', left: '25%' },
        { type: 'vertical', left: '40%' },
        { type: 'vertical', left: '55%' },
        { type: 'vertical', left: '70%' },
        { type: 'vertical', left: '85%' }
    ];
    
    streets.forEach(street => {
        const streetEl = document.createElement('div');
        streetEl.className = `map-street ${street.type}`;
        if (street.top) streetEl.style.top = street.top;
        if (street.left) streetEl.style.left = street.left;
        container.appendChild(streetEl);
    });
    
    // Add buildings (Google Maps-like building blocks)
    const buildings = [
        { left: '12%', top: '5%', size: 'small' },
        { left: '28%', top: '8%', size: 'medium' },
        { left: '45%', top: '5%', size: 'large' },
        { left: '62%', top: '10%', size: 'medium' },
        { left: '78%', top: '7%', size: 'small' },
        { left: '15%', top: '20%', size: 'large' },
        { left: '35%', top: '22%', size: 'small' },
        { left: '58%', top: '25%', size: 'medium' },
        { left: '75%', top: '20%', size: 'small' },
        { left: '20%', top: '35%', size: 'medium' },
        { left: '42%', top: '38%', size: 'large' },
        { left: '65%', top: '35%', size: 'small' },
        { left: '82%', top: '38%', size: 'medium' },
        { left: '18%', top: '50%', size: 'small' },
        { left: '38%', top: '52%', size: 'medium' },
        { left: '60%', top: '50%', size: 'large' },
        { left: '80%', top: '53%', size: 'small' },
        { left: '25%', top: '65%', size: 'medium' },
        { left: '48%', top: '68%', size: 'small' },
        { left: '70%', top: '65%', size: 'large' },
        { left: '15%', top: '80%', size: 'small' },
        { left: '35%', top: '82%', size: 'medium' },
        { left: '55%', top: '80%', size: 'small' },
        { left: '75%', top: '83%', size: 'medium' }
    ];
    
    buildings.forEach(building => {
        const buildingEl = document.createElement('div');
        buildingEl.className = `map-building ${building.size}`;
        buildingEl.style.left = building.left;
        buildingEl.style.top = building.top;
        container.appendChild(buildingEl);
    });
    
    // Add responder markers
    responders.forEach(responder => {
        const marker = document.createElement('div');
        marker.className = `responder-marker ${responder.status}`;
        marker.style.left = `${responder.mapX}%`;
        marker.style.top = `${responder.mapY}%`;
        marker.setAttribute('data-responder-id', responder.id);
        
        // Tooltip
        const tooltip = document.createElement('div');
        tooltip.className = 'responder-marker-tooltip';
        tooltip.textContent = `${responder.name} - ${responder.status.toUpperCase()}`;
        marker.appendChild(tooltip);
        
        container.appendChild(marker);
    });
}

// Update Statistics
function updateStatistics() {
    const activeUnits = responders.filter(r => r.status === 'active').length + 
                       vehicles.filter(v => v.status === 'active').length;
    const emergencyAlerts = alerts.filter(a => a.type === 'emergency').length;
    const activeTrafficOverrides = trafficSignals.filter(t => t.override).length;
    
    document.getElementById('activeUnits').textContent = activeUnits;
    document.getElementById('emergencyAlerts').textContent = emergencyAlerts;
    document.getElementById('trafficSignals').textContent = activeTrafficOverrides;
}

// Simulate Real-time Updates
function simulateUpdates() {
    // Randomly update responder signal strength and position
    responders.forEach(responder => {
        const change = (Math.random() - 0.5) * 10;
        responder.signalStrength = Math.max(50, Math.min(100, responder.signalStrength + change));
        responder.lastUpdate = Date.now();
        
        // Slight position movement for realism
        if (Math.random() < 0.3) {
            responder.mapX = Math.max(5, Math.min(95, responder.mapX + (Math.random() - 0.5) * 2));
            responder.mapY = Math.max(5, Math.min(95, responder.mapY + (Math.random() - 0.5) * 2));
        }
    });
    
    // Randomly update vehicle signal strength
    vehicles.forEach(vehicle => {
        const change = (Math.random() - 0.5) * 8;
        vehicle.signalStrength = Math.max(60, Math.min(100, vehicle.signalStrength + change));
    });
    
    // Occasionally generate new alerts
    if (Math.random() < 0.1) {
        const alertTypes = ['emergency', 'priority'];
        const alertMessages = [
            'Low signal strength detected. DTMF communication unstable.',
            'Emergency vehicle approaching. Traffic signal override initiated.',
            'RFID signal lost. Attempting to re-establish connection.',
            'Priority signal received. Responder requesting assistance.',
            'Frequency pattern recognized. Emergency vehicle in transit.'
        ];
        
        const newAlert = {
            id: `ALT-${Date.now()}`,
            type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
            title: alertMessages[Math.floor(Math.random() * alertMessages.length)],
            message: 'Radio frequency signal processing active. DTMF decoder analyzing transmission.',
            source: `RFID-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
            timestamp: Date.now()
        };
        
        alerts.unshift(newAlert);
        if (alerts.length > 10) alerts.pop();
    }
    
    // Occasionally change traffic signal status
    if (Math.random() < 0.15) {
        const signal = trafficSignals[Math.floor(Math.random() * trafficSignals.length)];
        if (signal.status === 'red' && Math.random() < 0.5) {
            signal.status = 'green';
            signal.override = true;
        } else if (signal.status === 'green' && Math.random() < 0.3) {
            signal.status = 'red';
            signal.override = false;
        }
    }
    
    // Occasionally change responder status
    if (Math.random() < 0.08) {
        const responder = responders[Math.floor(Math.random() * responders.length)];
        const statuses = ['active', 'warning', 'emergency'];
        responder.status = statuses[Math.floor(Math.random() * statuses.length)];
    }
}

// Render page-specific content
function renderPageContent(page) {
    if (page === 'responders') {
        const container = document.getElementById('respondersListPage');
        if (container) {
            container.innerHTML = '';
            responders.forEach(responder => {
                const card = document.createElement('div');
                card.className = `responder-card-item ${responder.status === 'emergency' ? 'emergency' : responder.status === 'warning' ? 'warning' : ''}`;
                
                const lastUpdate = new Date(responder.lastUpdate);
                const timeString = lastUpdate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                
                card.innerHTML = `
                    <div class="responder-avatar">
                        <img src="${responder.avatar}" alt="${responder.name}">
                    </div>
                    <div class="responder-details">
                        <div class="responder-name">${responder.name}</div>
                        <div class="responder-role">${responder.role}</div>
                        <div class="responder-meta">
                            <div class="responder-meta-item">
                                <span>🕐</span>
                                <span>Last updated Today at ${timeString}</span>
                            </div>
                            <div class="responder-meta-item">
                                <span>📡</span>
                                <span class="signal-strength-value">${Math.round(responder.signalStrength * 10) / 10}%</span>
                            </div>
                            <div class="responder-meta-item">
                                <span>📋</span>
                                <span>${responder.id}</span>
                            </div>
                            <div class="responder-meta-item">
                                <span>🏷️</span>
                                <span>${responder.rfid}</span>
                            </div>
                        </div>
                        <div class="responder-status-badge status-${responder.status}">
                            <span>●</span>
                            <span>${responder.status.toUpperCase()}</span>
                            <span class="frequency-icon ${responder.status}">
                                ${getFrequencyIcon(responder.status)}
                            </span>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
        }
    } else if (page === 'vehicles') {
        const container = document.getElementById('vehiclesListPage');
        if (container) {
            container.innerHTML = '';
            vehicles.forEach(vehicle => {
                const card = document.createElement('div');
                card.className = `vehicle-card-item ${vehicle.status === 'emergency' ? 'emergency' : ''}`;
                card.innerHTML = `
                    <div class="vehicle-header">
                        <div class="vehicle-type">${vehicle.type}</div>
                        <div class="vehicle-frequency">${vehicle.frequency}</div>
                    </div>
                    <div class="vehicle-info">
                        <div class="vehicle-info-item">
                            <span class="vehicle-info-label">Vehicle ID:</span>
                            <span class="vehicle-info-value">${vehicle.id}</span>
                        </div>
                        <div class="vehicle-info-item">
                            <span class="vehicle-info-label">RFID:</span>
                            <span class="vehicle-info-value">${vehicle.rfid}</span>
                        </div>
                        <div class="vehicle-info-item">
                            <span class="vehicle-info-label">Pattern:</span>
                            <span class="vehicle-info-value">${vehicle.pattern}</span>
                        </div>
                        <div class="vehicle-info-item">
                            <span class="vehicle-info-label">Location:</span>
                            <span class="vehicle-info-value">${vehicle.location}</span>
                        </div>
                        <div class="vehicle-info-item">
                            <span class="vehicle-info-label">Signal:</span>
                            <span class="vehicle-info-value">${vehicle.signalStrength}%</span>
                        </div>
                    </div>
                    <div class="responder-status-badge status-${vehicle.status}">
                        <span>●</span>
                        <span>${vehicle.status.toUpperCase()}</span>
                    </div>
                `;
                container.appendChild(card);
            });
        }
    } else if (page === 'alerts') {
        const container = document.getElementById('alertsContainerPage');
        if (container) {
            container.innerHTML = '';
            const sortedAlerts = [...alerts].sort((a, b) => b.timestamp - a.timestamp);
            sortedAlerts.forEach(alert => {
                const card = document.createElement('div');
                card.className = `alert-card-item ${alert.type === 'priority' ? 'priority' : ''}`;
                const timeAgo = Math.floor((Date.now() - alert.timestamp) / 1000);
                const timeString = timeAgo < 60 ? `${timeAgo}s ago` : `${Math.floor(timeAgo / 60)}m ago`;
                card.innerHTML = `
                    <div class="alert-header">
                        <div class="alert-title">${alert.title}</div>
                        <div class="alert-time">${timeString}</div>
                    </div>
                    <div class="alert-message">${alert.message}</div>
                    <div class="alert-source">Signal Source: ${alert.source} (Radio Signal-Based)</div>
                `;
                container.appendChild(card);
            });
        }
    } else if (page === 'traffic') {
        const container = document.getElementById('trafficSignalsGridPage');
        if (container) {
            container.innerHTML = '';
            trafficSignals.forEach(signal => {
                const card = document.createElement('div');
                card.className = 'traffic-signal-card';
                card.innerHTML = `
                    <div class="traffic-signal-location">${signal.location}</div>
                    <div class="traffic-light ${signal.status}"></div>
                    <div class="traffic-status ${signal.override ? 'override' : ''}">
                        ${signal.override ? 'Emergency Override Active' : 'Normal Operation'}
                    </div>
                    <div style="margin-top: 8px; font-size: 11px; color: #888;">
                        RFID: ${signal.rfid}
                    </div>
                `;
                container.appendChild(card);
            });
        }
    } else if (page === 'map') {
        renderCityMap('cityMapFull');
    }
}

// Navigation routing
function navigateToPage(page) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-page="${page}"]`).closest('.nav-item').classList.add('active');
    
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.querySelector(`[data-page-content="${page}"]`);
    if (targetPage) {
        targetPage.classList.add('active');
        renderPageContent(page);
    }
}

// Main Update Loop
function updateDashboard() {
    simulateUpdates();
    renderResponders();
    renderVehicles();
    renderAlerts();
    renderTrafficSignals();
    updateStatistics();
    renderCityMap('cityMap');
    
    // Update page-specific content if on those pages
    const activePage = document.querySelector('.page-content.active');
    if (activePage) {
        const pageName = activePage.getAttribute('data-page-content');
        if (pageName !== 'dashboard') {
            renderPageContent(pageName);
        }
    }
}

// Initialize and Start
function init() {
    initializeData();
    updateDashboard();
    
    // Setup navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateToPage(page);
        });
    });
    
    // Update dashboard every 3 seconds for real-time feel
    setInterval(updateDashboard, 3000);
}

// Start the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
