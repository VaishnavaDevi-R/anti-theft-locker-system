import { useEffect, useState } from "react";

function App() {
  const [page, setPage] = useState("dashboard");
  const [locked, setLocked] = useState(true);
  const [pin, setPin] = useState("");
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(0);
  const [alarm, setAlarm] = useState(false);
  const [logs, setLogs] = useState([]);
  const [rfidStatus, setRfidStatus] = useState("READY");
  const [controllerOnline, setControllerOnline] = useState(false);

  const correctPin = "1234";

  useEffect(() => {
    const getStatus = () => {
      fetch("http://localhost:5000/api/status")
        .then((response) => {
          if (!response.ok) {
            throw new Error("API unavailable");
          }

          return response.json();
        })
        .then((data) => {
          setControllerOnline(true);
          setLocked(data.locked);
          setFailed(data.failedAttempts);
          setAlarm(data.alarm);
        })
        .catch(() => {
          setControllerOnline(false);
        });
    };

    getStatus();

    const interval = setInterval(getStatus, 2000);

    return () => clearInterval(interval);
  }, []);

  const addLog = (method, event, status) => {
    const time = new Date().toLocaleTimeString();

    setLogs((oldLogs) => [
      {
        time,
        user:
        status === "DENIED"
          ? "Unknown"
          : status === "ALERT"
          ? "Security System"
          : "Administrator",
        method,
        event,
        status,
      },
      ...oldLogs,
    ]);
  };

  const unlock = async () => {
    try {
      if (pin === correctPin) {
        const response = await fetch(
          "http://localhost:5000/api/unlock",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        setLocked(data.locked);
        setFailed(data.failedAttempts);
        setAlarm(data.alarm);
        setPin("");
        setMessage("✓ Access Granted - Locker Unlocked");

        addLog(
          "PIN / Keypad",
          "Locker Unlocked",
          "GRANTED"
        );
      } else {
        const response = await fetch(
          "http://localhost:5000/api/failed-attempt",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        setFailed(data.failedAttempts);
        setAlarm(data.alarm);
        setPin("");

        if (data.alarm) {
          setMessage(
            "🚨 SECURITY ALERT - ALARM ACTIVATED"
          );

          addLog(
            "Security System",
            "Three Failed Attempts - Alarm Activated",
            "ALERT"
          );
        } else {
          setMessage("✕ Incorrect PIN");

          addLog(
            "PIN / Keypad",
            "Authentication Failed",
            "DENIED"
          );
        }
      }
    } catch (error) {
      console.error("API Error:", error);
      setMessage("⚠ Unable to connect to SecureLocker API");
    }
  };

  const scanRFID = async () => {
    setRfidStatus("SCANNING");
    setMessage("📡 Scanning RFID card...");

    try {
      const response = await fetch(
        "http://localhost:5000/api/rfid",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setRfidStatus("AUTHORIZED");
        setLocked(data.locked);
        setFailed(data.failedAttempts);
        setAlarm(data.alarm);

        setMessage(
          "✓ RFID Access Granted - Locker Unlocked"
        );

        addLog(
          "RFID",
          "Locker Unlocked",
          "GRANTED"
        );
      } else {
        setRfidStatus("DENIED");

        setFailed(data.failedAttempts);
        setAlarm(data.alarm);

        setMessage("✕ RFID Access Denied");

        addLog(
          "RFID",
          "Authentication Failed",
          "DENIED"
        );
      }
    } catch (error) {
      console.error("RFID API Error:", error);

      setRfidStatus("ERROR");
      setMessage(
        "⚠ Unable to connect to SecureLocker API"
      );
    }
  };

  const lock = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/lock",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      setLocked(data.locked);
      setFailed(data.failedAttempts);
      setAlarm(data.alarm);
      setMessage("🔒 Locker Secured");

      addLog(
        "System",
        "Locker Locked",
        "SECURED"
      );
    } catch (error) {
      console.error("API Error:", error);
      setMessage(
        "⚠ Unable to connect to SecureLocker API"
      );
    }
  };
  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>🔐 SecureLocker</h2>
        <p>ANTI-THEFT SYSTEM</p>

        <button onClick={() => setPage("dashboard")}>
          Dashboard
        </button>

        <button onClick={() => setPage("access")}>
          Locker Access
        </button>

        <button onClick={() => setPage("logs")}>
          Access Logs
        </button>

        <button onClick={() => setPage("alerts")}>
          Security Alerts
        </button>

        <button onClick={() => setPage("devices")}>
          Device Status
        </button>

        <button onClick={() => setPage("settings")}>
          Settings
        </button>

        <div className="device">
          {controllerOnline
            ? "🟢 System Online"
            : "🔴 System Offline"}

          <br />

          ESP32 Controller

          <br />

          LOCKER-001
        </div>
      </aside>

      {/* MAIN */}
      <main>

        <header>
          <div>
            <small>SECURITY CONTROL CENTER</small>
            <h1>Anti-Theft Locker Dashboard</h1>
          </div>

          <div>
            <span>
              {controllerOnline ? "🟢 Connected" : "🔴 Offline"}
              &nbsp; 👤 Administrator
            </span>
          </div>
        </header>

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <>
            <h3>Security Overview</h3>
            <p>Real-time status of your electronic locker.</p>

            <section className="cards">

              <div className="card">
                <p>Locker Status</p>

                <h2>
                  {locked ? "LOCKED" : "UNLOCKED"}
                </h2>

                <span>
                  {locked
                    ? "✓ Locker is secured"
                    : "✓ Locker is open"}
                </span>
              </div>

              <div className="card">
                <p>Authentication</p>
                <h2>READY</h2>
                <span>PIN authentication available</span>
              </div>

              <div className="card">
                <p>Failed Attempts</p>
                <h2>{failed} / 3</h2>

                <span>
                  {failed === 0
                    ? "No suspicious attempts"
                    : "Authentication failures detected"}
                </span>
              </div>

              <div className="card">
                <p>Controller</p>
                <h2>
                  {controllerOnline ? "ONLINE" : "OFFLINE"}
                </h2>

                <span>
                  {controllerOnline
                    ? "ESP32 responding normally"
                    : "Controller unavailable"}
                </span>
              </div>

            </section>

            <section className="content">

              <div className="panel">
                <h3>Locker Control</h3>
                <p>Current physical lock state</p>

                <div className="locker">

                  <div className="lock-icon">
                    {locked ? "🔒" : "🔓"}
                  </div>

                  <h2>
                    {locked
                      ? "LOCKER SECURED"
                      : "LOCKER OPEN"}
                  </h2>

                  <p>
                    {locked
                      ? "The electronic locking mechanism is active."
                      : "Authorized access has been granted."}
                  </p>

                </div>

                <div className="buttons">

                  <button
                    onClick={() => setPage("access")}
                  >
                    🔑 Authenticate
                  </button>

                  <button
                    onClick={lock}
                    disabled={locked}
                  >
                    🔒 Lock Locker
                  </button>

                </div>
              </div>

              <div className="panel">

                <h3>Authentication Methods</h3>
                <p>Available access mechanisms</p>

                <div className="method">
                  💳
                  <div>
                    <b>RFID Authentication</b>
                    <small>MFRC522 Reader</small>
                  </div>
                  <strong>READY</strong>
                </div>

                <div className="method">
                  👆
                  <div>
                    <b>Fingerprint</b>
                    <small>Biometric Sensor</small>
                  </div>
                  <strong>READY</strong>
                </div>

                <div className="method">
                  🔢
                  <div>
                    <b>PIN / Keypad</b>
                    <small>4×4 Matrix Keypad</small>
                  </div>
                  <strong>READY</strong>
                </div>

              </div>

            </section>
          </>
        )}

        {/* LOCKER ACCESS */}
        {page === "access" && (
          <section>

            <h3>Locker Access</h3>

            <p>
              Authenticate before unlocking the locker.
            </p>

            <div className="access-panel">

              <div className="pin-box">

                <div className="big-lock">
                  {locked ? "🔒" : "🔓"}
                </div>

                <h2>
                  {locked
                    ? "LOCKER LOCKED"
                    : "LOCKER UNLOCKED"}
                </h2>

                <p>
                  Enter your 4-digit security PIN.
                </p>

                <div className="rfid-section">
                  <p>Or authenticate using RFID</p>

                  <button onClick={scanRFID}>
                    💳 {rfidStatus === "SCANNING"
                      ? "Scanning..."
                      : "Scan RFID Card"}
                  </button>

                  <small>MFRC522 Reader • {rfidStatus}</small>
                </div>

                <div className="pin-display">
                  {pin
                    .padEnd(4, "•")
                    .split("")
                    .map((x, i) => (
                      <span key={i}>{x}</span>
                    ))}
                </div>

                <div className="keypad">

                  {["1", "2", "3",
                    "4", "5", "6",
                    "7", "8", "9"].map(
                    (number) => (
                      <button
                        key={number}
                        onClick={() => {
                          if (pin.length < 4) {
                            setPin(pin + number);
                          }
                        }}
                      >
                        {number}
                      </button>
                    )
                  )}

                  <button
                    onClick={() => setPin("")}
                  >
                    Clear
                  </button>

                  <button
                    onClick={() => {
                      if (pin.length < 4) {
                        setPin(pin + "0");
                      }
                    }}
                  >
                    0
                  </button>

                  <button onClick={unlock}>
                    ✓
                  </button>

                </div>

                {message && (
                  <div className="message">
                    {message}
                  </div>
                )}

                <p className="attempts">
                  Failed Attempts: {failed} / 3
                </p>

              </div>

            </div>

            <button
              className="back-button"
              onClick={() => setPage("dashboard")}
            >
              ← Back to Dashboard
            </button>

          </section>
        )}

        {/* OTHER PAGES */}
        {page === "logs" && (
          <section className="logs-page">

            <h2>Access Logs</h2>

            <p>
              Complete authentication and locker activity.
            </p>

            <div className="log-summary">

              <div>
                <span>Total Events</span>
                <strong>{logs.length}</strong>
              </div>

              <div>
                <span>Successful</span>
                <strong>
                  {logs.filter(
                    (log) => log.status === "GRANTED"
                  ).length}
                </strong>
              </div>

              <div>
                <span>Failed</span>
                <strong>
                  {logs.filter(
                    (log) => log.status === "DENIED"
                  ).length}
                </strong>
              </div>

            </div>

            <div className="panel">

              <table>

                <thead>
                  <tr>
                    <th>TIME</th>
                    <th>USER</th>
                    <th>METHOD</th>
                    <th>EVENT</th>
                    <th>STATUS</th>
                  </tr>
                </thead>

                <tbody>

                  {logs.length === 0 ? (
                    <tr>
                      <td>--:--:--</td>
                      <td>---</td>
                      <td>---</td>
                      <td>No activity recorded</td>
                      <td>WAITING</td>
                    </tr>
                  ) : (
                    logs.map((log, index) => (
                      <tr key={index}>

                        <td>{log.time}</td>

                        <td>{log.user}</td>

                        <td>{log.method}</td>

                        <td>{log.event}</td>

                        <td>
                          <span
                            className={
                              log.status === "DENIED"
                                ? "denied"
                                : log.status === "ALERT"
                                ? "alert"
                                : "granted"
                            }
                          >
                            {log.status}
                          </span>
                        </td>

                      </tr>
                    ))
                  )}

                </tbody>

              </table>

            </div>

          </section>
        )}

        {page === "alerts" && (
          <section className="alerts-page">

            <h2>Security Alerts</h2>

            <p>
              Monitor suspicious authentication activity.
            </p>

            <div
              className={
                failed >= 3
                  ? "alert-box danger"
                  : "alert-box safe"
              }
            >
              <div className="alert-icon">
                {failed >= 3 ? "⚠️" : "🛡️"}
              </div>

              <div>
                <h3>
                  {failed >= 3
                    ? "CRITICAL SECURITY ALERT"
                    : "Security Status: Normal"}
                </h3>

                <p>
                  {failed >= 3
                    ? "Three failed authentication attempts detected. Locker remains secured."
                    : "No suspicious authentication activity detected."}
                </p>
              </div>
            </div>

            <div className="alert-cards">

              <div className="panel">
                <p>Failed Attempts</p>

                <h2>{failed} / 3</h2>

                <span>
                  {failed === 0
                    ? "No failed attempts"
                    : "Authentication failures recorded"}
                </span>
              </div>

              <div className="panel">
                <p>Locker Security</p>

                <h2>
                  {locked ? "SECURED" : "ACTIVE"}
                </h2>

                <span>
                  {locked
                    ? "Electronic lock is engaged"
                    : "Authorized session active"}
                </span>
              </div>

              <div className="panel">
                <p>Threat Level</p>

                <h2>
                  {failed >= 3
                    ? "HIGH"
                    : failed > 0
                    ? "MEDIUM"
                    : "LOW"}
                </h2>

                <span>
                  {failed >= 3
                    ? "Immediate attention required"
                    : "System operating normally"}
                </span>
              </div>

            </div>

            <div className="panel alert-history">

              <h3>Security Event History</h3>

              <p>
                Recent security-related activity
              </p>

              {logs.filter(
                (log) => log.status === "DENIED"
              ).length === 0 ? (

                <div className="no-alerts">
                  🛡️

                  <h3>No Security Incidents</h3>

                  <p>
                    No unauthorized authentication
                    attempts have been recorded.
                  </p>
                </div>

              ) : (

                <div className="alert-list">

                  {logs
                    .filter(
                      (log) => log.status === "DENIED"
                    )
                    .map((log, index) => (

                      <div
                        className="alert-item"
                        key={index}
                      >

                        <span className="warning">
                          ⚠
                        </span>

                        <div>
                          <strong>
                            Authentication Failed
                          </strong>

                          <small>
                            {log.time} • {log.method}
                          </small>
                        </div>

                        <b>DENIED</b>

                      </div>

                    ))}

                </div>

              )}

            </div>

          </section>
        )}
        {page === "devices" && (
          <section className="devices-page">

            <h2>Device Status</h2>

            <p>
              Current status of the locker hardware.
            </p>

            <div className="device-cards">

              <div className="panel">
                <h3>ESP32 Controller</h3>
                <strong className="online">
                  ● ONLINE
                </strong>
                <p>Device ID: LOCKER-001</p>
              </div>

              <div className="panel">
                <h3>RFID Reader</h3>
                <strong className="online">
                  ● READY
                </strong>
                <p>MFRC522 Authentication</p>
              </div>

              <div className="panel">
                <h3>Fingerprint Sensor</h3>
                <strong className="online">
                  ● READY
                </strong>
                <p>Biometric Authentication</p>
              </div>

              <div className="panel">
                <h3>4×4 Keypad</h3>
                <strong className="online">
                  ● READY
                </strong>
                <p>PIN Authentication</p>
              </div>

              <div className="panel">
                <h3>Lock Mechanism</h3>
                <strong className="online">
                  ● {locked ? "ENGAGED" : "RELEASED"}
                </strong>
                <p>
                  {locked
                    ? "Electronic lock is active"
                    : "Locker is currently unlocked"}
                </p>
              </div>

              <div className="panel">
                <h3>Buzzer Alarm</h3>
                <strong
                  className={
                    failed >= 3
                      ? "alarm"
                      : "online"
                  }
                >
                  ● {failed >= 3 ? "ACTIVE" : "STANDBY"}
                </strong>

                <p>
                  {failed >= 3
                    ? "Security alarm triggered"
                    : "No alarm detected"}
                </p>
              </div>

            </div>

            <div className="panel system-health">

              <h3>System Health</h3>

              <div className="health-row">
                <span>ESP32 Controller</span>
                <strong className="online">
                  100%
                </strong>
              </div>

              <div className="health-row">
                <span>Authentication System</span>
                <strong className="online">
                  100%
                </strong>
              </div>

              <div className="health-row">
                <span>Lock System</span>
                <strong className="online">
                  100%
                </strong>
              </div>

              <div className="health-row">
                <span>Security Monitoring</span>
                <strong className="online">
                  100%
                </strong>
              </div>

            </div>

          </section>
        )}

        {page === "settings" && (
          <SimplePage
            title="Settings"
            text="System settings will appear here."
          />
        )}

        <footer>
          SecureLocker Anti-Theft System
          <span>
            Embedded Security Dashboard • v1.0.0
          </span>
        </footer>

      </main>
    </div>
  );
}

function SimplePage({ title, text }) {
  return (
    <section className="simple-page">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

export default App;