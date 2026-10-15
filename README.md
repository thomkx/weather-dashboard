# Weather Dashboard

A responsive weather application built with React and TypeScript.

The application allows users to search for a city and displays current weather information using the Open-Meteo API.

## Features

- Search for weather by city
- Display current temperature and wind speed
- Display weather conditions with matching weather icons
- Loading state while fetching data
- Error handling for invalid searches and failed API requests
- Responsive layout for desktop and mobile devices

## Technologies

- React
- TypeScript
- Vite
- CSS
- Open-Meteo API
- Git & GitHub

## How It Works

1. The user enters a city name.
2. The Open-Meteo Geocoding API converts the city name into geographic coordinates.
3. The coordinates are used to request current weather data from the Open-Meteo Forecast API.
4. The application displays the temperature, wind speed and current weather condition.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/thomkx/weather-dashboard.git
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```