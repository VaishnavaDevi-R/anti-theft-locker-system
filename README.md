# 🔐 SecureLocker – Anti-Theft Locker System

A smart anti-theft locker security system combining **ESP32-based embedded security**, **PIN authentication**, **RFID authentication**, **servo-controlled locking**, **security alarms**, and a **real-time React dashboard**.

The project was developed and tested using **Wokwi for ESP32 hardware simulation** and **Visual Studio Code for the React dashboard and backend**.

---

## 📌 Project Overview

SecureLocker is designed to provide an additional layer of security for lockers and protected storage systems.

The system allows authorized users to access the locker using authentication methods while monitoring failed attempts and activating a security alarm after repeated unauthorized attempts.

The project consists of:

- ESP32 embedded security system
- 4×4 keypad
- RFID reader
- Servo-based locking mechanism
- Buzzer alarm
- PIN authentication
- Security alert mechanism
- React monitoring dashboard
- Express backend API
- Access logs
- Live controller status

---

## ✨ Features

### 🔑 PIN Authentication
- 4-digit PIN authentication
- Default demonstration PIN: `1234`
- Access granted for valid PIN
- Access denied for incorrect PIN
- Failed attempt tracking

### 🚨 Anti-Theft Protection
- Tracks failed authentication attempts
- Maximum of 3 failed attempts
- Activates security alarm after 3 failed attempts
- Displays critical security alerts
- Records security events in access logs

### 💳 RFID Authentication
- MFRC522 RFID reader support in the ESP32/Wokwi prototype
- RFID authentication flow
- RFID authentication simulation in the web dashboard
- Authorized RFID access unlocks the locker

> **Note:** The current React RFID action is a software simulation. Physical RFID-to-dashboard communication can be added when the ESP32 hardware is connected to the backend.

### 🔒 Smart Locker Control
- Lock locker
- Unlock locker
- Servo-controlled locking mechanism
- Real-time locker state display

### 📊 Security Dashboard
- Locker status
- Authentication status
- Failed attempts
- Security alerts
- Access logs
- Device status
- Controller connectivity monitoring

### 🖥️ Live Controller Monitoring
The dashboard monitors the backend/controller connection and displays:

- 🟢 Controller ONLINE
- 🔴 Controller OFFLINE

### 📝 Access Logs
Records important events such as:

- Successful PIN authentication
- Failed authentication
- RFID authentication
- Locker unlocked
- Locker locked
- Security alarm activation

---

## 🏗️ System Architecture

```text
                         SECURELOCKER SYSTEM
                                │
              ┌─────────────────┴─────────────────┐
              │                                   │
       ESP32 Embedded System                Web Dashboard
              │                                   │
      ┌───────┼────────┐                    React + Vite
      │       │        │                         │
    Keypad   RFID    Sensors                     │
      │       │        │                         │
      └───────┼────────┘                         │
              │                                  │
          Authentication                         │
              │                                  │
       ┌──────┴───────┐                          │
       │              │                          │
     Servo          Buzzer                       │
     Lock           Alarm                        │
       │              │                          │
       └──────┬───────┘                          │
              │                                  │
              └─────────────┐                    │
                            │                    │
                       Express API ◄─────────────┘
                       localhost:5000
````

---

## 🔄 Authentication Flow

```text
                 Start
                   │
                   ▼
            Locker is Locked
                   │
                   ▼
        Enter PIN / Scan RFID
                   │
             ┌─────┴─────┐
             │           │
          Valid        Invalid
             │           │
             ▼           ▼
       Access Granted  Failed Attempt
             │           │
             ▼           ▼
       Unlock Locker   Count Attempt
                         │
                    ┌────┴────┐
                    │         │
                   < 3       = 3
                    │         │
                    ▼         ▼
                 Continue   Alarm
                              │
                              ▼
                       Security Alert
```

---

## 🧰 Technologies Used

### Frontend

* React
* Vite
* JavaScript
* CSS

### Backend

* Node.js
* Express.js
* CORS
* REST API

### Embedded System

* ESP32
* Arduino framework
* C/C++
* Servo motor
* 4×4 Keypad
* MFRC522 RFID reader
* Buzzer

### Simulation

* Wokwi

### Development Tools

* Visual Studio Code
* Git
* GitHub

---

## 📂 Project Structure

```text
anti-theft-locker-system/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── server/
│   └── server.cjs
│
├── screenshots/
│   ├── 01-dashboard-secure.png
│   ├── 02-locker-access.png
│   ├── 03-pin-access-granted.png
│   ├── 04-failed-authentication.png
│   ├── 05-security-alert.png
│   ├── 06-access-logs.png
│   ├── 08-device-status.png
│   ├── 09-controller-offline.png
│   ├── 10-wokwi-circuit.png
│   ├── 11-wokwi-pin-success.png
│   └── 12-wokwi-security-alarm.png
│
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
├── sketch.ino
└── vite.config.js
```

---

## 🖥️ Dashboard

The SecureLocker dashboard provides a centralized interface for monitoring and controlling the locker system.

### Dashboard

![SecureLocker Dashboard](screenshots/01-dashboard-secure.png)

---

## 🔐 Locker Access

The Locker Access interface provides PIN authentication and RFID authentication.

![Locker Access](screenshots/02-locker-access.png)

---

## ✅ Successful Authentication

A valid PIN unlocks the locker and records the authentication event.

![PIN Access Granted](screenshots/03-pin-access-granted.png)

---

## 🚫 Failed Authentication

Incorrect authentication attempts are tracked by the system.

![Failed Authentication](screenshots/04-failed-authentication.png)

---

## 🚨 Security Alert

After three failed authentication attempts, the system activates the security alert mechanism.

![Security Alert](screenshots/05-security-alert.png)

---

## 📋 Access Logs

The system maintains a record of locker access and security events.

![Access Logs](screenshots/06-access-logs.png)

---

## 📡 Device Status

The Device Status page provides information about the connected security components.

![Device Status](screenshots/07-device-status.png)

---

## 🔌 Controller Monitoring

The dashboard detects whether the SecureLocker backend/controller is available.

![Controller Offline](screenshots/08-controller-offline.png)

---

# 🔧 Wokwi ESP32 Prototype

The embedded portion of SecureLocker was developed and tested using Wokwi.

The prototype includes:

* ESP32
* Servo motor
* Buzzer
* 4×4 keypad
* MFRC522 RFID reader

### Wokwi Circuit

![Wokwi Circuit](screenshots/09-wokwi-circuit.png)

### Successful PIN Authentication

![Wokwi PIN Success](screenshots/10-wokwi-pin-success.png)

### Security Alarm

![Wokwi Security Alarm](screenshots/11-wokwi-security-alarm.png)

---

# 🚀 Installation

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Visual Studio Code
* Git

---

## 1. Clone the Repository

```bash
git clone https://github.com/VaishnavaDevi-R/anti-theft-locker-system.git
```

```bash
cd anti-theft-locker-system
```

---

## 2. Install Dependencies

```bash
npm install
```

---

# ▶️ Running the Project

The project uses two services:

```text
React Frontend → localhost:5173
Express Backend → localhost:5000
```

## Terminal 1 – Start Backend

```bash
node server/server.cjs
```

Expected output:

```text
SecureLocker API running on port 5000
```

---

## Terminal 2 – Start React Dashboard

```bash
npm run dev
```

Open the URL displayed by Vite, normally:

```text
http://localhost:5173
```

---

# 🔌 Backend API

The Express backend provides the following endpoints.

| Method | Endpoint              | Purpose                        |
| ------ | --------------------- | ------------------------------ |
| GET    | `/api/status`         | Get current locker status      |
| POST   | `/api/unlock`         | Unlock the locker              |
| POST   | `/api/lock`           | Lock the locker                |
| POST   | `/api/rfid`           | Process RFID authentication    |
| POST   | `/api/failed-attempt` | Record a failed authentication |

### Example Status Response

```json
{
  "locked": true,
  "failedAttempts": 0,
  "alarm": false,
  "controller": "ONLINE"
}
```

---

# 🔑 Demonstration PIN

For demonstration purposes, the current PIN is:

```text
1234
```

> This PIN is intended only for demonstration/testing and should be changed before deploying the system in a real environment.

---

# 🧪 Testing

The following scenarios were tested during development:

### Test 1 – Correct PIN

```text
PIN: 1234
Result: ACCESS GRANTED
Locker: UNLOCKED
```

### Test 2 – Incorrect PIN

```text
Incorrect PIN
Result: ACCESS DENIED
Failed Attempts: 1 / 3
```

### Test 3 – Three Failed Attempts

```text
Failed Attempts: 3 / 3
Result: SECURITY ALERT
Alarm: ACTIVATED
```

### Test 4 – Locker Lock

```text
Command: LOCK
Result: LOCKER LOCKED
```

### Test 5 – Locker Unlock

```text
Command: UNLOCK
Result: LOCKER UNLOCKED
```

### Test 6 – RFID

```text
RFID Authentication
Result: ACCESS GRANTED
Locker: UNLOCKED
```

---

# 🛡️ Security Features

SecureLocker demonstrates several basic security concepts:

* Authentication
* Access control
* Failed-attempt detection
* Brute-force attempt limitation
* Security alarm activation
* Event logging
* Device monitoring
* Multiple authentication methods

---

# 📸 Project Screenshots

| Feature               | Screenshot                     |
| --------------------- | ------------------------------ |
| Dashboard             | `01-dashboard-secure.png`      |
| Locker Access         | `02-locker-access.png`         |
| PIN Authentication    | `03-pin-access-granted.png`    |
| Failed Authentication | `04-failed-authentication.png` |
| Security Alert        | `05-security-alert.png`        |
| Access Logs           | `06-access-logs.png`           |
| Device Status         | `08-device-status.png`         |
| Controller Monitoring | `09-controller-offline.png`    |
| Wokwi Circuit         | `10-wokwi-circuit.png`         |
| Wokwi PIN Test        | `11-wokwi-pin-success.png`     |
| Wokwi Alarm Test      | `12-wokwi-security-alarm.png`  |

---

# 🔮 Future Enhancements

The following features can be added in future versions:

* Real ESP32-to-backend communication
* Physical RFID authentication connected to the dashboard
* Database-backed access logs
* User management
* PIN change functionality
* Multiple authorized RFID cards
* Email/SMS security notifications
* Mobile application
* Cloud deployment
* Encrypted communication
* Real-time WebSocket updates
* Tamper detection sensor
* Fingerprint authentication

---

# 🎯 Learning Outcomes

This project provides practical experience in:

* Embedded systems
* ESP32 programming
* IoT security
* RFID authentication
* Access control
* React development
* REST API development
* Node.js and Express
* Frontend-backend communication
* Security event logging
* Hardware simulation
* Cybersecurity concepts

---

# 👩‍💻 Developer

**Vaishnava Devi R**

B.Sc. Digital & Cyber Forensic Science

### GitHub

[https://github.com/VaishnavaDevi-R](https://github.com/VaishnavaDevi-R)

---

# 📄 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for more information.

---

## ⭐ Project

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

**SecureLocker – Smart Security. Smarter Protection. 🔐**
