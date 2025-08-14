from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import os

app = Flask(__name__, static_folder='static', static_url_path='')
CORS(app)  # Permitir peticiones de otros orígenes durante el desarrollo

# Endpoint de la API
@app.route('/api/saludo')
def saludo():
    return jsonify({"mensaje": "PRUEBA"})

# Ruta para servir la aplicación React en producción
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    app.run(debug=True)
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Habilitar CORS para permitir que Angular consuma el backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # en producción especifica la URL del front
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/saludo")
def saludo():
    return {"mensaje": "Hola desde FastAPI"}

# El resto de tus routers (usuarios, etc.)