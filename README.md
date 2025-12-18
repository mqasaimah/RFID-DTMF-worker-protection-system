# Assisted Worker Protection System

A conceptual prototype web application for visualizing an Assisted Worker Protection System based on Radio Frequency (RFID + DTMF) communication rather than internet-based connectivity.

## 🎯 Overview

This system is designed for high-risk frontline environments such as:
- Emergency response
- Disaster relief
- Law enforcement
- Firefighting
- Traffic control operations

The application acts as a command and coordination dashboard, similar to a CRM, but designed for radio-based operations.

## ✨ Features

- **Real-time Responder Tracking** - Monitor active responders via RFID and DTMF signals
- **Emergency Vehicle Monitoring** - Track vehicles using frequency pattern recognition
- **Traffic Signal Control** - Emergency override system for traffic signals
- **Operations Map** - Visual map showing responder locations with status indicators
- **Emergency Alerts** - Real-time alerts and priority signal processing
- **Dark Mode Interface** - Professional, mission-critical aesthetic

## 🎨 Design

- **Color Scheme**: Dark mode with beige accents (#e7d3a8)
- **Emergency Indicators**: Red (#ef4444) reserved exclusively for emergency situations
- **Status Colors**: 
  - Green: Active/Normal
  - Yellow: Warning
  - Red: Emergency

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- No server or backend required

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The dashboard will load with simulated data

## 📁 Project Structure

```
.
├── index.html          # Main dashboard HTML structure
├── styles.css          # All styling and dark mode theme
├── script.js           # JavaScript functionality and data simulation
└── README.md          # This file
```

## 🔧 Technology Stack

- **HTML5** - Structure and layout
- **CSS3** - Styling with CSS Grid and Flexbox
- **Vanilla JavaScript** - No frameworks, pure JavaScript

## 📡 System Architecture

- **Communication**: Radio Frequency (RFID + DTMF)
- **No Internet Dependency**: All operations are radio-based
- **Device Support**: Motorola APX-series radios and similar equipment
- **Signal Processing**: Real-time RFID and DTMF signal analysis

## 🎮 Navigation

The dashboard includes multiple pages accessible via sidebar navigation:
- **Dashboard** - Main overview with KPIs and real-time status
- **Responders** - Detailed responder management
- **Vehicles** - Emergency vehicle tracking
- **Alerts** - Emergency alerts and priority signals
- **Traffic Control** - Traffic signal override management
- **Operations Map** - Full-screen map visualization
- **Settings** - System configuration

## ⚠️ Important Notes

- **Prototype Status**: This is a demonstration prototype
- **Simulated Data**: All data is simulated for demonstration purposes
- **No Real Hardware**: No actual database or hardware integration
- **No Backend**: Pure frontend application

## 🎯 Core Concepts

- Devices communicate via radio frequency, not the internet
- Workers, vehicles, and responders are identified via RFID and DTMF signals
- Emergency vehicles are automatically recognized by frequency patterns
- Traffic signals respond by shifting from red to green during emergencies
- Centralized system monitors all units without cloud or internet dependency

## 📝 License

This is a conceptual prototype demonstration project.

## 👤 Author

Assisted Worker Protection System - Radio Frequency Operations Dashboard

---

**Note**: This prototype is designed to communicate the concept, impact, and architecture vision of a radio-frequency-based worker protection system.
