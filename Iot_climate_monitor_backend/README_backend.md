# IoT Climate Monitor – Backend 🌡️

Backend desarrollado con **FastAPI** que expone una API REST para almacenar y consultar lecturas de temperatura y humedad desde la Raspberry Pi Pico W.  

Los datos se guardan en **PostgreSQL** (hosteado en Render) y son consumidos por el frontend en React.

---

## Tecnologías usadas
- [FastAPI](https://fastapi.tiangolo.com/) (framework backend)
- [SQLAlchemy Async](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html) (ORM asíncrono)
- [PostgreSQL](https://www.postgresql.org/) (base de datos)
- [Uvicorn](https://www.uvicorn.org/) (servidor ASGI)
- [Render](https://render.com/) (deployment en la nube)

---

## Estructura del proyecto
```
IoT_climate_monitor_backend/
│── app.py                 # Punto de entrada principal FastAPI
│── config/
│   ├── db.py              # Configuración de la base de datos
│   └── settings.py        # Variables de entorno y configuración
│── routers/
│   └── sensor_data_router.py # Endpoints de la API
│── schemas/
│   └── sensor_data_schema.py # Modelos Pydantic (validación)
│── services/
│   ├── create_row.py      # Lógica para insertar datos
│   ├── read_data.py       # Lógica para leer todos los datos
│   └── read_data_by_id.py # Lógica para leer por ID
│── Dockerfile             # Configuración de imagen Docker
│── requirements.txt       # Dependencias del proyecto
```

---

## Instalación local
1. Clonar el repo:
   ```bash
   git clone https://github.com/<tu-usuario>/IoT_climate_monitor_project.git
   cd IoT_climate_monitor_backend
   ```

2. Crear y activar entorno virtual:
   ```bash
   python -m venv venv
   source venv/bin/activate   # Linux/Mac
   venv\Scripts\activate      # Windows
   ```

3. Instalar dependencias:
   ```bash
   pip install -r requirements.txt
   ```

4. Crear un archivo `.env` con las variables necesarias:
   ```
   DATABASE_URL=postgresql+asyncpg://user:password@host:port/dbname
   SENSOR_API_KEY=clave_ultrasecreta
   ```

5. Lanzar el servidor:
   ```bash
   uvicorn app:app --reload
   ```

---

## Docker
También puedes levantar el backend con Docker:

```bash
docker build -t iot-backend .
docker run -p 8000:8000 --env-file .env iot-backend
```

---

## Endpoints principales
### **POST** `/sensor/`
- Inserta una nueva lectura de temperatura y humedad.  
- Requiere cabecera `X-API-Key`.  

Ejemplo de body:
```json
{
  "temp": 25,
  "hum": 60
}
```

### **GET** `/sensor/`
- Obtiene lecturas con filtros opcionales:
  - `limit`, `offset`
  - `start`, `end` (filtro por fecha/hora)
  - `order` (`asc` | `desc`)

### **GET** `/sensor/{id}`
- Devuelve una lectura por su ID.

### **GET** `/health_check`
- Verifica estado de la API y conexión con la base de datos.

---

## Swagger UI
Una vez corriendo, la documentación automática está en:

 [http://localhost:8000/docs](http://localhost:8000/docs)  
 [http://localhost:8000/redoc](http://localhost:8000/redoc)

---

## Seguridad
- El endpoint **POST** requiere API Key (cabecera `X-API-Key`).  
- Los endpoints de **GET** son públicos (para permitir al frontend consultar).  
- CORS configurado para aceptar peticiones solo desde el frontend en Vercel.

---

##x Licencia
MIT License. Libre para usar y modificar con atribución.
