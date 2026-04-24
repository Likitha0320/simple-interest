# Simple Interest Calculator

A full-stack web application for calculating simple interest, built with **React** (frontend) and **Spring Boot** (backend).

![React](https://img.shields.io/badge/React-18.3-blue)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5-green)
![Vite](https://img.shields.io/badge/Vite-8.0-purple)

## 🚀 Features

- **Simple Interest Calculation**: Calculate interest using the formula `SI = (P × R × T) / 100`
- **User-Friendly Interface**: Clean, modern React frontend
- **REST API**: Spring Boot backend exposing a simple interest endpoint
- **Real-time Results**: Instant calculation without page reload

## 🏗️ Project Structure

```
simple_interest/
├── backend/                 # Spring Boot API
│   ├── src/main/java/
│   │   └── com/example/simple_interest/
│   │       ├── CalculatorController.java
│   │       ├── CalculatorService.java
│   │       ├── SimpleInterestCalculator.java
│   │       └── SimpleInterestApplication.java
│   └── pom.xml
│
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React 18, Vite 8 |
| Backend | Spring Boot 3.5, Java 23 |
| Build | Maven (Backend), npm (Frontend) |

## ⚡ Getting Started

### Prerequisites

- **Node.js** (v18+)
- **Java** (v17+)
- **Maven** (included via mvnw)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Likitha0320/simple-interest.git
   cd simple-interest
   ```

2. **Start the Backend**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
   Backend runs on: `http://localhost:8080`

3. **Start the Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on: `http://localhost:5173`

4. **Open in Browser**
   Navigate to `http://localhost:5173` to use the calculator.

### API Usage

**Endpoint**: `GET /si`

| Parameter | Type | Description |
|-----------|------|-------------|
| `principal` | double | Principal amount |
| `rate` | double | Rate of interest (% per year) |
| `time` | double | Time period (years) |

**Example**:
```
http://localhost:8080/si?principal=1000&rate=5&time=2
```

**Response**:
```
Simple Interest = 100.0
```

## 📦 Deployment

### Deploy to Render

1. Create two web services on Render:
   - **Frontend**: Root directory `frontend`, build `npm run build`, start `npx serve dist`
   - **Backend**: Root directory `backend`, build `./mvnw package -DskipTests`, start `java -jar target/*.jar`

2. Update the frontend API URL in `frontend/src/App.jsx` to point to your deployed backend.

## 📄 License

This project is for educational purposes.

## 👤 Author

- **GitHub**: [@Likitha0320](https://github.com/Likitha0320)