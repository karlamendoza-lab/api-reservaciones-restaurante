# API de Reservaciones para Restaurante 🍽️

Este proyecto es una API RESTful desarrollada en **Node.js** con el framework **Express**, conectada a una base de datos relacional **PostgreSQL**. El sistema permite gestionar de manera eficiente los usuarios (clientes y administradores), el control de mesas y la programación de reservaciones en un restaurante, asegurando que no existan duplicidades de horarios en una misma mesa.

## Características Principales

* **Autenticación y Seguridad:** Registro e inicio de sesión con contraseñas encriptadas mediante `bcrypt` (10 salt rounds) y protección de rutas con tokens **JWT**.
* **Control de Accesos por Roles:** Restricciones de seguridad diferenciadas para `admin` y `cliente`.
* **Gestión de Mesas:** CRUD completo de mesas con soporte para *Soft Delete* (borrado lógico).
* **Lógica de Reservaciones:** Sistema inteligente que previene dobles reservaciones (bloquea el registro si la mesa ya está ocupada en esa fecha y hora).
* **Documentación Automatizada:** API completamente documentada con **Swagger UI**.

---

##  Requisitos e Instalación

Sigue estos pasos para clonar el proyecto y levantar el servidor en tu entorno local:

### 1. Clonar el repositorio e instalar dependencias
Abre la terminal en la raíz de la carpeta del proyecto y ejecuta:
```bash
npm install

### API en Producción
Puedes probar la API aquí: [https://api-reservaciones-restaurante-1.onrender.com](https://api-reservaciones-restaurante-1.onrender.com)

## TAREA TERMINADA.
