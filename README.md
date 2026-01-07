# chronIX 📰

chronIX is a full-stack web application built using **Spring Boot** and **React**.
The project focuses on user authentication, clean UI, and a scalable backend
architecture using JWT (JSON Web Token).

> 🚧 Project is under active development.

---

## 🚀 Features (Implemented)

- User Registration & Login
- JWT-based Authentication
- Secure Spring Boot backend
- React frontend with Login & Signup UI
- Password visibility toggle (eye icon)
- Role-based structure (ROLE_USER)
- CORS configured for frontend-backend communication

---

## 🛠️ Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Maven
- MySQL (configured)

### Frontend
- React.js
- Axios
- React Router DOM
- CSS (custom styling)

---

## 📂 Project Structure

chronIX/
│
├── chronIX/ # Spring Boot backend
│ ├── src/main/java
│ ├── src/main/resources
│ └── pom.xml
│
├── chronix_frontend/ # React frontend
│ ├── src
│ ├── public
│ └── package.json
│
└── README.md

---

## 🔐 Authentication Flow

1. User logs in from React frontend
2. Credentials sent to Spring Boot backend
3. Backend validates credentials
4. JWT token generated and returned
5. Token stored in browser (localStorage)
6. Protected APIs accessed using JWT
