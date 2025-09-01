# Raspberry Pi Pico W - IoT Climate Monitor

Este módulo es el encargado de **leer los datos del sensor DHT11** y enviarlos a la API FastAPI en la nube.

## Hardware necesario
- Raspberry Pi Pico W
- Sensor DHT11
- 3 LEDs (verde, rojo, azul) + resistencias 220Ω
- Cables Dupont
- Protoboard

## Conexiones
- **GPIO10 → DHT11 (Data)**
- **3V3 → DHT11 VCC**
- **GND → DHT11 GND**
- **GPIO06 → LED Verde (OK)**
- **GPIO07 → LED Rojo (Error)**
- **GPIO08 → LED Azul (Enviando)**

![Esquema de conexiones](../docs/raspberry/raspberry_schema.png)

## Código principal (resumen)

```python
from machine import Pin
import dht, time, urequests, network, secrets

# LEDs: azul=enviando, verde=OK, rojo=error
led_green = Pin(6, Pin.OUT)
led_red = Pin(7, Pin.OUT)
led_blue = Pin(8, Pin.OUT)

def connect_wifi():
    wlan = network.WLAN(network.STA_IF)
    wlan.active(True)
    wlan.connect(secrets.SSID, secrets.PASSWORD)
    while not wlan.isconnected():
        time.sleep(1)
    return wlan

wlan = connect_wifi()
sensor = dht.DHT11(Pin(10))

while True:
    try:
        led_blue.on()
        sensor.measure()
        data = { "temp": sensor.temperature(), "hum": sensor.humidity() }
        res = urequests.post(secrets.API_URL, json=data,
                             headers={"X-API-Key": secrets.API_KEY})
        led_green.on(); time.sleep(0.5); led_green.off()
        res.close()
    except Exception as e:
        led_red.on(); time.sleep(0.5); led_red.off()
        print("Error:", e)
    finally:
        led_blue.off()
    time.sleep(10)
```

## Variables en `secrets.py`
```python
SSID = "TuWiFi"
PASSWORD = "TuClaveWiFi"
API_URL = "https://tu-api/sensor"
API_KEY = "tu_api_key"
```

## Raspberry setup
![Montaje real](../docs/raspberry/raspberry_setup.jpg)


---
