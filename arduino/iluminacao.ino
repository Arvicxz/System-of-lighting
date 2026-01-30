const int pinSensor = 4;
const int pinRele = 8;

void setup() {
  pinMode(pinSensor, INPUT);
  pinMode(pinRele, OUTPUT);
  digitalWrite(pinRele, HIGH); // relé desligado inicialmente
  Serial.begin(9600);
}

void loop() {
  int sensor = digitalRead(pinSensor);

  if (sensor == HIGH) {
    digitalWrite(pinRele, LOW);
    Serial.println("Lâmpada ligada");
  } else {
    digitalWrite(pinRele, HIGH);
    Serial.println("Lâmpada desligada");
  }
  delay(500);
}
