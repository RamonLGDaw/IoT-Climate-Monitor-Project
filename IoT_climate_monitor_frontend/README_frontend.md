# IoT Climate Monitor — Frontend

Aplicación web desarrollada en **React + Vite** que permite visualizar los datos de temperatura y humedad recogidos por la Raspberry Pi y almacenados en la base de datos a través de la API FastAPI.  

El frontend se centra en ofrecer una **interfaz clara, responsiva y funcional**, que facilita el análisis de los datos ambientales.

---

## ✨ Funcionalidades principales

- 📊 **Gráfico interactivo** con las últimas lecturas de temperatura y humedad.  
- 📅 **Filtros por rango de fechas y horas** para consultas específicas.  
- 📑 **Tabla ordenable** con paginación.  
- ⬇️ **Exportación a CSV** de los datos filtrados.  
- 📱 **Diseño responsive**, accesible tanto en ordenador como en móvil.  

---

## Tecnologías utilizadas

- [React](https://react.dev/) — Librería principal para la construcción de la interfaz.  
- [Vite](https://vitejs.dev/) — Entorno de desarrollo rápido.  
- [TailwindCSS](https://tailwindcss.com/) — Framework de utilidades CSS para estilos responsivos.  
- [Recharts](https://recharts.org/) — Librería de gráficos.  
- [Day.js](https://day.js.org/) — Manejo y formateo de fechas.  

---

##  Capturas de pantalla

### Versión escritorio
![Desktop Screenshot](../docs/screenshots/dashboard_desktop.png)

### Versión móvil
![Mobile Screenshot](../docs/screenshots/dashboard_mobile.png)

---

## Instalación y uso

1. Clonar este repositorio (o el monorepo completo):

   ```bash
   git clone https://github.com/tu-usuario/IoT_climate_monitor_project.git
   cd IoT_climate_monitor_frontend
   ```

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Ejecutar en modo desarrollo:

   ```bash
   npm run dev
   ```

4. Acceder en el navegador:  
   [http://localhost:5173](http://localhost:5173)

---

## Configuración

La URL del backend (FastAPI) se define en el archivo:

```js
// src/lib/api.js
const API_BASE = "https://<tu-backend>.onrender.com/sensor";
```

Cambia esta constante si el backend se despliega en otra URL.

---

## Licencia

MIT License — Este proyecto es de uso abierto para fines educativos, experimentales y de demostración.
