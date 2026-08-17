const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let lockerState = {
  locked: true,
  failedAttempts: 0,
  alarm: false,
  controller: "ONLINE"
};

app.get("/api/status", (req, res) => {
  res.json(lockerState);
});

app.post("/api/unlock", (req, res) => {
  lockerState.locked = false;
  lockerState.failedAttempts = 0;
  lockerState.alarm = false;

  res.json({
    success: true,
    message: "Locker unlocked",
    ...lockerState
  });
});

app.post("/api/lock", (req, res) => {
  lockerState.locked = true;

  res.json({
    success: true,
    message: "Locker locked",
    ...lockerState
  });
});

app.post("/api/failed-attempt", (req, res) => {
  lockerState.failedAttempts++;

  if (lockerState.failedAttempts >= 3) {
    lockerState.alarm = true;
  }

  res.json({
    success: false,
    message: "Authentication failed",
    ...lockerState
  });
});

app.listen(5000, () => {
  console.log("SecureLocker API running on port 5000");
});