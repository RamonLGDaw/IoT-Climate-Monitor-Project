"""
=========================================
   Indicador LED - Raspberry Pi Pico W
=========================================

Azul (LED_BLUE):
  - Parpadeo lento → Intentando conectar a WiFi
  - Fijo           → Enviando datos a la API

Verde (LED_GREEN):
  - 1 destello corto → WiFi conectado con éxito
  - 2 destellos      → Datos enviados OK

Rojo (LED_RED):
  - 2 destellos      → Error al conectar WiFi
  - 3 destellos      → Error al enviar datos (POST fallido)
  - Parpadeo rápido  → Error al leer sensor DHT11
  - 3 destellos      → Error general inesperado
"""


from machine import Pin
import dht
import time
import urequests
import network
import secrets

# ------------------------ LEDs --------------------------
LED_GREEN = Pin(6, Pin.OUT)   # éxito
LED_RED   = Pin(7, Pin.OUT)   # error
LED_BLUE  = Pin(8, Pin.OUT)   # conectando / enviando


def all_off():
    LED_RED.value(0)
    LED_BLUE.value(0)
    LED_GREEN.value(0)

def blink(pin: Pin, times=2, on_ms=120, off_ms=120):
    for _ in range(times):
        pin.value(1)
        time.sleep_ms(on_ms)
        pin.value(0)
        time.sleep_ms(off_ms)

# ----------------- WiFi -----------------
def connect_wifi():
    wlan = network.WLAN(network.STA_IF)
    wlan.active(True)

    if not wlan.isconnected():
        print("Conectando Wi-Fi...")
        wlan.connect(secrets.SSID, secrets.PASSWORD)

        timeout = 12  # 12 s total (blink 0.5 s)
        while timeout > 0 and not wlan.isconnected():
            # azul blink lento mientras intenta conectar
            LED_BLUE.value(1)
            time.sleep(0.25)
            LED_BLUE.value(0)
            time.sleep(0.25)
            timeout -= 1

    if wlan.isconnected():
        print("Conectado:", wlan.ifconfig())
        # blink corto verde para confirmar conexión
        blink(LED_GREEN, times=1, on_ms=100, off_ms=0)
        return wlan
    else:
        print("No se pudo conectar")
        # aviso rojo breve
        blink(LED_RED, times=2, on_ms=120, off_ms=120)
        return None

# ----------------- Programa principal -----------------
wlan = connect_wifi()
sensor = dht.DHT11(Pin(10))

SEND_INTERVAL_S = 10

while True:
    try:
        # Reintenta Wi-Fi si se perdió
        if not wlan or not wlan.isconnected():
            wlan = connect_wifi()

        # Lee sensor
        try:
            sensor.measure()
            temp = sensor.temperature()
            hum = sensor.humidity()
            print("Temp:", temp, "Hum:", hum)
        except Exception as se:
            print("Error sensor:", se)
            # rojo rápido 1 s
            blink(LED_RED, times=6, on_ms=80, off_ms=80)
            time.sleep(SEND_INTERVAL_S)
            continue

        data = {"temp": temp, "hum": hum}
        headers = {
            "Content-Type": "application/json",
            "X-API-Key": secrets.API_KEY,
        }

        # Azul fijo = enviando
        all_off()
        LED_BLUE.value(1)

        try:
            response = urequests.post(secrets.API_URL, json=data, headers=headers)
            print("Respuesta API:", response.status_code, response.text)
            ok = 200 <= response.status_code < 300
            response.close()
        except Exception as pe:
            print("Error POST:", pe)
            ok = False

        # fin envío -> apagar azul y dar feedback
        LED_BLUE.value(0)
        if ok:
            blink(LED_GREEN, times=2, on_ms=120, off_ms=120)
        else:
            blink(LED_RED, times=3, on_ms=120, off_ms=120)

    except Exception as e:
        # fallback por cualquier otra excepción
        print("Error general:", e)
        blink(LED_RED, times=3, on_ms=120, off_ms=120)

    # reposo entre lecturas/envíos
    all_off()
    time.sleep(SEND_INTERVAL_S)


