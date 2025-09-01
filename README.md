# IoT Climate Monitor Project  

![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)  
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)  
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)  
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render)  
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)  
![Raspberry Pi](https://img.shields.io/badge/Raspberry%20Pi-A22846?style=for-the-badge&logo=raspberrypi&logoColor=white)  

## Descripción  

Proyecto IoT para medir y monitorizar en tiempo real la **temperatura y humedad** utilizando un sensor conectado a una **Raspberry Pi**.  
Los datos se envían a una API **FastAPI** desplegada en Render y se visualizan en un **dashboard React** desplegado en Vercel.  

Incluye:  
- Backend con FastAPI y base de datos PostgreSQL  
- Frontend con React + TailwindCSS para mostrar gráficas y tablas  
- Raspberry Pi con sensor DHT11/DHT22 y LEDs indicadores de estado  
- Exportación de datos a CSV  
- Filtros por fecha y paginación  

---

## Demo en producción

👉 [Abrir la aplicación desplegada](https://io-t-climate-monitor-front.vercel.app/)

⚠️ **Nota importante:**  
La interfaz del dashboard se carga de forma inmediata en **Vercel**.  
Sin embargo, el **backend en Render (plan gratuito)** puede entrar en modo reposo tras un periodo de inactividad.  
En ese caso, la primera petición puede tardar entre **30 segundos y 2 minutos** en responder.  
Durante ese tiempo, las gráficas y tablas aparecerán vacías hasta que el servidor vuelva a estar activo.



## Arquitectura del proyecto  

```mermaid
graph TD;
  RaspberryPi["Raspberry Pi<br/>Sensor DHT11 + LEDs"] -->|POST JSON| FastAPI["FastAPI Backend<br/>Render + PostgreSQL"];
  FastAPI -->|REST API| Frontend["React Frontend<br/>Vercel Dashboard"];
  Frontend -->|Visualización<br/>Gráficas + Tablas| Usuario["Usuario"];
```

---

## Estructura  

```
IoT_climate_monitor_project/
│
├── IoT_climate_monitor_backend/   # Backend FastAPI (API + DB)
├── IoT_climate_monitor_frontend/  # Frontend React + Tailwind
└── IoT_climate_monitor_raspberry/ # Código Raspberry Pi (MicroPython)
```

Cada carpeta incluye su propio `README.md` con instrucciones de instalación y despliegue.

---

## Instalación rápida  

### Backend (FastAPI + Render)
1. Clonar el repositorio y entrar en la carpeta `backend`  
2. Crear un archivo `.env` con la conexión a la base de datos y la API key  
3. Ejecutar en local:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend (React + Vercel)
1. Entrar en la carpeta `frontend`  
2. Instalar dependencias:
   ```bash
   npm install
   npm run dev
   ```
3. Abrir en [http://localhost:5173](http://localhost:5173)

### Raspberry Pi (MicroPython)
1. Copiar los archivos al microcontrolador (ESP32 / Raspberry Pi Pico W)  
2. Configurar `secrets.py` con tus credenciales:
   ```python
   SSID = "tu_wifi"
   PASSWORD = "tu_password"
   API_URL = "https://.../sensor"
   API_KEY = "clave_api"
   ```
3. Reiniciar dispositivo y observar LEDs:
   - Azul fijo → enviando datos  
   - Verde parpadeo → envío exitoso  
   - Rojo parpadeo → error  

---

## Capturas  

### Dashboard en escritorio  
![Dashboard Desktop](docs/screenshots/dashboard_desktop.png)  

### Dashboard en móvil  
![Dashboard Mobile](docs/screenshots/dashboard_mobile.png)  

---

## Licencia  

MIT License — libre para usar, modificar y compartir.  

---

## Autor  

Creado por [Ramon Lage](https://www.linkedin.com/in/ramonlagegibert/)  
Portafolio: [ramonlage-portafolio.vercel.app](https://ramonlage-portafolio.vercel.app/)  
