# Weather App

A React Native weather application built with Expo that provides real-time weather forecasts and location-based weather information.

## Features

- 🌤️ **Real-time Weather Forecasts** - Get current weather conditions and forecasts for any location
- 🔍 **Location Search** - Search for weather information by city name
- 📅 **Extended Forecasts** - View weather predictions for multiple days
- 🎨 **Beautiful UI** - Intuitive interface with weather-specific icons and animations
- 💾 **Local Storage** - Save your favorite locations for quick access

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Native Stack)
- **API**: WeatherAPI.com for weather data
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **HTTP Client**: Axios for API requests
- **Storage**: AsyncStorage for persistent data
- **Icons**: React Native Heroicons

## Project Structure

```
weather/
├── api/
│   └── weather.js           # API calls to WeatherAPI
├── assets/                  # Weather condition images
├── constants/
│   └── index.js            # API key and weather icons mapping
├── Screens/
│   └── HomeScreen.js       # Main weather display screen
├── Theme/
│   └── index.js            # Theme configuration
├── App.js                  # Navigation setup
├── app.json                # Expo configuration
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind CSS configuration
├── babel.config.js         # Babel configuration
└── .env                    # Environment variables (not committed)
```

## Setup Instructions

### Prerequisites
- Node.js and npm installed
- Expo CLI installed globally (`npm install -g expo-cli`)
- A WeatherAPI.com API key (get one at https://www.weatherapi.com/)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd weather
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API Key**
- Create a `.env` file in the root directory
- Add your WeatherAPI key:
```
EXPO_PUBLIC_API_KEY=your_api_key_here
```

4. **Start the application**
```bash
npm start
```

Then choose your platform:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Press `w` for web browser

## API Integration

The app uses the [WeatherAPI.com](https://www.weatherapi.com/) API for weather data.

### Available Endpoints:
- **Forecast**: `/v1/forecast.json` - Get weather forecast for specified days
- **Search**: `/v1/search.json` - Search for locations by city name

## Key Files

### [constants/index.js](constants/index.js)
Contains the API key (from `.env`) and weather condition to image mappings.

### [api/weather.js](api/weather.js)
Handles all API calls:
- `fetchWeatherForecast(params)` - Get weather forecast
- `fetchLocations(params)` - Search for locations

### [Screens/HomeScreen.js](Screens/HomeScreen.js)
Main screen displaying weather information and location search functionality.

## Environment Variables

The app uses environment variables for sensitive data:

- `EXPO_PUBLIC_API_KEY` - Your WeatherAPI.com API key

**Note**: The `.env` file is listed in `.gitignore` and should never be committed to version control.

## Scripts

```bash
npm start      # Start Expo development server
npm run android # Start Android emulator
npm run ios     # Start iOS simulator
npm run web     # Start web version
```

## Weather Icons

The app maps weather conditions to custom icons stored in the `assets/` folder:
- Sunny/Clear conditions
- Cloudy/Overcast conditions
- Rain conditions (light, moderate, heavy)
- Mist/Fog conditions

## Security

- API keys are stored in `.env` and never committed to version control
- All sensitive environment variables use the `EXPO_PUBLIC_` prefix for Expo configuration

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the WeatherAPI.com documentation at https://www.weatherapi.com/docs/
2. Review React Native documentation at https://reactnative.dev/
3. Consult Expo documentation at https://docs.expo.dev/
