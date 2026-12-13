# 🌦️ Weathix — Weather Application

A modern and responsive weather application that provides real-time weather information through **HTML, CSS, JavaScript, Node.js, and the OpenWeatherMap API**.

Weathix started as a customization of an existing weather application and has since been enhanced with a Node.js backend, server-side API integration, and environment-based API key management.

---

## ✨ Features

- 🌍 Search for weather information by city name
- 🌡️ Display current temperature and feels-like temperature
- ☁️ Show current weather conditions
- 💧 Display humidity levels
- 💨 Show wind speed
- 👁️ Display visibility information
- 🌅 Show sunrise and sunset times
- 🎨 Dynamic weather-related visual effects and animations
- 📱 Responsive user interface for different screen sizes
- ⚡ Retrieve weather information through a backend API

---

## 🛠️ Tech Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=html,css,javascript,nodejs" alt="Technology Stack"/>

</div>

| Technology            | Purpose                                    |
| --------------------- | ------------------------------------------ |
| HTML5                 | Application structure                      |
| CSS3                  | Styling, layouts and responsive design     |
| JavaScript            | Frontend logic and DOM manipulation        |
| Node.js               | Backend server                             |
| Node.js HTTP Module   | HTTP server and API routing                |
| OpenWeatherMap API    | Real-time weather data                     |
| Native Fetch API      | HTTP requests between frontend and backend |
| Environment Variables | Secure API key configuration               |

---

## 🎯 Key Highlights

🔹 **Backend Integration:** Implemented a Node.js backend to handle weather API requests.

🔹 **Server-Side API Requests:** Weather API requests are processed through the backend instead of exposing the API key in frontend JavaScript.

🔹 **Environment-Based Configuration:** API credentials are stored in a local `.env` file.

🔹 **Dynamic DOM Manipulation:** JavaScript updates weather information dynamically based on API responses.

🔹 **Responsive Interface:** Designed to provide a consistent experience across desktop and mobile devices.

🔹 **Animated Experience:** Includes dynamic visual effects and weather-related animations.

---

## 🏗️ Application Architecture

Weathix follows a simple frontend-backend architecture.

```text
              USER
                |
                v
       FRONTEND (Browser)
        HTML / CSS / JS
                |
                | Fetch Request
                v
        NODE.JS BACKEND
             server.js
                |
                | API Request
                v
       OPENWEATHERMAP API
                |
                | Weather Data (JSON)
                v
        NODE.JS BACKEND
                |
                | JSON Response
                v
       FRONTEND (Browser)
                |
                v
       DISPLAY WEATHER DATA
```

The frontend communicates with the Node.js backend through the `/api/weather` endpoint. The backend retrieves weather information from OpenWeatherMap and returns the response to the frontend.

---

## 📁 Project Structure

```text
weathix-weather-app/
│
├── public/
│   ├── index.html
│   ├── script.js
│   ├── styles.css
│   └── animation.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env.example
└── README.md
```

**Important:** The `.env` file is created locally and is intentionally excluded from Git. Never commit your actual API key.

---

## 🚀 Getting Started

Follow these steps to run Weathix locally.

### 1. Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)
- An OpenWeatherMap API key

### 2. Clone the Repository

```bash
git clone https://github.com/shreya-1310/weathix-weather-app.git
```

### 3. Navigate to the Project Folder

```bash
cd weathix-weather-app
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Configure Environment Variables

Create a `.env` file in the root directory:

```env
OPENWEATHER_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your own OpenWeatherMap API key.

**Note:** Keep your `.env` file private. Do not upload it to GitHub.

### 6. Start the Application

Run the following command:

```bash
node --env-file=.env server.js
```

### 7. Open in Browser

Visit:

```text
http://localhost:3000
```

The Node.js server serves the frontend and handles weather API requests.

**Important:** Run the application through the Node.js server. Opening `index.html` directly or using VS Code Live Server will not provide the backend API functionality.

---

## 🌐 Backend API

Weathix exposes a backend endpoint for retrieving weather information.

### Get Weather by City

| Property        | Value          |
| --------------- | -------------- |
| Endpoint        | `/api/weather` |
| Method          | `GET`          |
| Query Parameter | `city`         |
| Response        | JSON           |

**Example request:**

```http
GET http://localhost:3000/api/weather?city=Nagpur
```

The backend uses the requested city to retrieve weather information from OpenWeatherMap and returns the API response to the frontend.

---

## 🔐 Security

- The OpenWeatherMap API key is stored in an environment variable.
- Weather API requests are handled by the Node.js backend.
- The API key is not included in frontend JavaScript.
- The `.env` file is excluded from version control through `.gitignore`.

---

## 🗺️ Future Improvements

- Improve frontend and backend error handling.
- Refine timezone-aware sunrise and sunset calculations.
- Add automated testing.
- Improve accessibility and user experience.
- Explore deployment of the complete frontend-backend application.

---

## 🙏 Acknowledgements

Weathix was initially developed as a customization of the weather application by **Moinak Ghosh**.

Original project: [Weathix — Weather Application](https://github.com/moinakgh99/Weathix-Weather-Application)

Subsequent modifications include backend integration, server-side weather API handling, environment-based API key configuration, and other application improvements. AI-assisted development tools were also used during parts of the implementation.

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star ⭐

---

<div align="center">

### 🌦️ Weather Insights at Your Fingertips

**Weathix — A Weather Application**

</div>
