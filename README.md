# 🌤️ Weather App

A modern and responsive weather application built with **React.js**, **Vite**, and **Material UI**, providing real-time weather information for selected cities in Syria through a clean and user-friendly interface.

## 📌 About The Project

Weather App is a front-end application designed to display current weather conditions and detailed weather information for three selected cities in Syria.

The application fetches weather data using the **OpenWeather API** and presents it in an organized interface with support for Arabic and English languages.

## 🌍 Available Cities

The application currently supports only the following cities in Syria:

- **As-Suwayda** (السّويداء)
- **Aleppo** (حلب)
- **Damascus** (دمشق)

Users can switch between these cities to explore their current weather conditions.

## ✨ Features

- 🌍 **City Selection:** Switch between As-Suwayda, Aleppo, and Damascus.
- 🌡️ **Current Temperature:** Display the current temperature.
- 🌤️ **Weather Conditions:** Show weather descriptions and dynamic weather icons.
- 🌡️ **Feels Like:** Display the perceived temperature.
- 📊 **Min / Max Temperature:** Show minimum and maximum temperatures.
- 💧 **Humidity:** Display current humidity levels.
- 💨 **Wind Speed:** Show wind speed in km/h.
- ☁️ **Cloudiness:** Display cloud coverage percentage.
- 🌡️ **Atmospheric Pressure:** Show atmospheric pressure in hPa.
- 👁️ **Visibility:** Display visibility distance.
- 🌅 **Sunrise & Sunset:** Show sunrise and sunset times.
- 📅 **Local Date:** Display the current date and day.
- 🌐 **Multi-language Support:** Switch between Arabic and English.
- ⏳ **Loading State:** Display a loading indicator while fetching weather data.
- ⚠️ **Error Handling:** Handle unsuccessful API requests and errors.
- 📱 **Responsive Interface:** Provide a clean and user-friendly layout.

## 🛠️ Built With

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite 8 | Development environment and build tool |
| JavaScript (ES6+) | Application logic |
| Material UI (MUI) | UI components and styling |
| Axios | HTTP requests and API communication |
| React Hooks | State and side-effect management |
| i18next | Internationalization |
| React i18next | React integration for translations |
| i18next HTTP Backend | Loading translation files |
| i18next Browser Language Detector | Browser language detection |
| CSS | Custom styling |

## 🌦️ Weather API

The application uses the **OpenWeather API** to retrieve current weather information.

The retrieved data is used to display:

- Current temperature and weather description.
- Weather condition icons.
- Feels-like temperature.
- Minimum and maximum temperatures.
- Humidity and cloudiness.
- Wind speed.
- Atmospheric pressure.
- Visibility.
- Sunrise and sunset times.

Weather data is retrieved through HTTP requests using Axios.

## 🌐 Internationalization (i18n)

The application supports two languages:

- English
- Arabic

Internationalization is implemented using `i18next` and `react-i18next`.

Additional libraries:

- `i18next-http-backend` for loading translation resources.
- `i18next-browser-languagedetector` for detecting the browser language.

Translation files are stored in the `public/locales` directory, organized by language.

```text
public/
└── locales/
    ├── ar/
    │   └── translation.json
    └── en/
        └── translation.json
```

## 📂 Project Structure

```text
react-weather-app/
│
├── public/
│   ├── fonts/
│   ├── locales/
│   │   ├── ar/
│   │   │   └── translation.json
│   │   └── en/
│   │       └── translation.json
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── Components/
│   │   └── MainComponent.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── i18n.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/react-weather-app.git
```

### 2. Navigate to the Project Directory

```bash
cd react-weather-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your OpenWeather API key.

Example:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

Make sure the variable name matches the one used in your application code.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## 🏗️ Build For Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🔒 Security

- Never upload your `.env` file to GitHub.
- Keep environment variables excluded from version control.
- Do not expose private credentials in your source code.

**Note:** Vite variables prefixed with `VITE_` are included in client-side code and are not secret. For sensitive API credentials, a backend proxy is recommended.

## 📸 Screenshots

Screenshots of the application can be added here to showcase its interface.

Example:

```text
screenshots/
└── weather-app.png
```

![Weather App Screenshot](screenshots/weather-app.png)

## 🎯 Learning Objectives

This project was developed to practice and improve practical front-end development skills, including:

- Building React components.
- Managing state using React Hooks.
- Fetching data from external APIs using Axios.
- Handling asynchronous operations with async/await.
- Managing loading and error states.
- Implementing internationalization.
- Working with Material UI.
- Organizing React project files.
- Creating a responsive user interface.

## 👨‍💻 Author

**Taim Aziz**

GitHub: [TaimAziz11](https://github.com/TaimAziz11)

---

⭐ If you find this project useful, feel free to give it a star!