#include <SPI.h>
#include <MFRC522.h>

const byte ROWS = 4;
const byte COLS = 4;

byte rowPins[ROWS] = {14, 27, 26, 25};
byte colPins[COLS] = {33, 32, 16, 17};

char keys[ROWS][COLS] = {
  {'1', '2', '3', 'A'},
  {'4', '5', '6', 'B'},
  {'7', '8', '9', 'C'},
  {'*', '0', '#', 'D'}
};

const int SERVO_PIN = 13;
const int BUZZER_PIN = 12;

#define RFID_SS 5
#define RFID_RST 22

MFRC522 rfid(RFID_SS, RFID_RST);

String correctPIN = "1234";
String enteredPIN = "";

int failedAttempts = 0;

void setup() {

  Serial.begin(115200);

  pinMode(SERVO_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);

  for (int r = 0; r < ROWS; r++) {
    pinMode(rowPins[r], OUTPUT);
    digitalWrite(rowPins[r], HIGH);
  }

  for (int c = 0; c < COLS; c++) {
    pinMode(colPins[c], INPUT_PULLUP);
  }

  SPI.begin();

  rfid.PCD_Init();

  lockLocker();

  Serial.println("================================");
  Serial.println("       SECURELOCKER SYSTEM");
  Serial.println("================================");
  Serial.println("PIN: 1234");
  Serial.println("RFID authentication ready");
  Serial.println("Enter PIN or scan RFID");
}

void loop() {

  checkRFID();

  char key = getKey();

  if (key) {

    if (key >= '0' && key <= '9') {

      if (enteredPIN.length() < 4) {

        enteredPIN += key;

        Serial.print("PIN: ");

        for (int i = 0; i < enteredPIN.length(); i++) {
          Serial.print("*");
        }

        Serial.println();
      }
    }

    else if (key == '*') {

      enteredPIN = "";

      Serial.println("PIN cleared");
    }

    else if (key == '#') {

      checkPIN();
    }
  }
}

char getKey() {

  for (int r = 0; r < ROWS; r++) {

    digitalWrite(rowPins[r], LOW);

    for (int c = 0; c < COLS; c++) {

      if (digitalRead(colPins[c]) == LOW) {

        char key = keys[r][c];

        digitalWrite(rowPins[r], HIGH);

        delay(250);

        return key;
      }
    }

    digitalWrite(rowPins[r], HIGH);
  }

  return 0;
}

void checkPIN() {

  if (enteredPIN == correctPIN) {

    Serial.println("ACCESS GRANTED - PIN");

    failedAttempts = 0;

    unlockLocker();

  } else {

    failedAttempts++;

    Serial.println("ACCESS DENIED - PIN");

    Serial.print("Failed Attempts: ");
    Serial.print(failedAttempts);
    Serial.println(" / 3");

    if (failedAttempts >= 3) {

      Serial.println("SECURITY ALERT");
      alarm();

      failedAttempts = 0;
    }
  }

  enteredPIN = "";
}

void checkRFID() {

  if (!rfid.PICC_IsNewCardPresent()) {
    return;
  }

  if (!rfid.PICC_ReadCardSerial()) {
    return;
  }

  Serial.println("RFID CARD DETECTED");

  String uid = "";

  for (byte i = 0; i < rfid.uid.size; i++) {

    if (rfid.uid.uidByte[i] < 0x10) {
      uid += "0";
    }

    uid += String(rfid.uid.uidByte[i], HEX);
  }

  uid.toUpperCase();

  Serial.print("UID: ");
  Serial.println(uid);

  // Demo RFID access
  Serial.println("ACCESS GRANTED - RFID");

  failedAttempts = 0;

  unlockLocker();

  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();

  delay(1000);
}

void unlockLocker() {

  servoPulse(90);

  Serial.println("LOCKER: UNLOCKED");
}

void lockLocker() {

  servoPulse(0);

  Serial.println("LOCKER: LOCKED");
}

void servoPulse(int angle) {

  int pulseWidth = map(
    angle,
    0,
    180,
    500,
    2400
  );

  for (int i = 0; i < 10; i++) {

    digitalWrite(SERVO_PIN, HIGH);

    delayMicroseconds(pulseWidth);

    digitalWrite(SERVO_PIN, LOW);

    delay(20);
  }
}

void alarm() {

  Serial.println("ALARM: ACTIVATED");

  digitalWrite(BUZZER_PIN, HIGH);

  delay(1000);

  digitalWrite(BUZZER_PIN, LOW);

  Serial.println("ALARM: STOPPED");
}