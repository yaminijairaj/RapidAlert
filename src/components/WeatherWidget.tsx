import { Cloud, Thermometer, Droplets, Wind, Sun, CloudRain, CloudSnow, CloudLightning } from "lucide-react";
import { useEffect, useState } from "react";

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

export function WeatherWidget() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Coordinates for Kochi, Kerala
        const lat = 9.9312;
        const lon = 76.2673;
        
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
        );
        
        if (!response.ok) throw new Error("Failed to fetch weather");
        
        const result = await response.json();
        const current = result.current;
        
        setData({
          temperature: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          windSpeed: current.wind_speed_10m,
          weatherCode: current.weather_code,
        });
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const getWeatherIcon = (code: number) => {
    if (code === 0 || code === 1) return <Sun className="w-10 h-10 text-yellow-500" />;
    if (code === 2 || code === 3) return <Cloud className="w-10 h-10 text-gray-400" />;
    if (code >= 51 && code <= 67) return <CloudRain className="w-10 h-10 text-blue-400" />;
    if (code >= 71 && code <= 77) return <CloudSnow className="w-10 h-10 text-blue-200" />;
    if (code >= 95) return <CloudLightning className="w-10 h-10 text-purple-500" />;
    return <Cloud className="w-10 h-10 text-primary" />;
  };

  const getWeatherDescription = (code: number) => {
    if (code === 0) return "Sunny";
    if (code === 1 || code === 2 || code === 3) return "Partly Cloudy";
    if (code >= 51 && code <= 67) return "Rainy";
    if (code >= 71 && code <= 77) return "Snowy";
    if (code >= 95) return "Stormy";
    return "Cloudy";
  };

  if (loading) {
    return (
      <div className="glass rounded-xl p-4 animate-pulse">
        <div className="h-4 bg-muted rounded w-1/3 mb-4"></div>
        <div className="h-20 bg-muted rounded"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="glass rounded-xl p-4">
        <div className="text-center text-red-500">
          <p>Unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Current Weather</p>
          <p className="text-sm font-medium text-foreground">Kochi, Kerala</p>
          <p className="text-xs font-bold text-primary mt-1">
             {getWeatherDescription(data.weatherCode)}
          </p>
        </div>
        {getWeatherIcon(data.weatherCode)}
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <Thermometer className="w-5 h-5 mx-auto mb-1 text-alert-warning" />
          <p className="text-lg font-bold text-foreground">{Math.round(data.temperature)}°C</p>
          <p className="text-[10px] text-muted-foreground">Temp</p>
        </div>
        <div className="text-center">
          <Droplets className="w-5 h-5 mx-auto mb-1 text-alert-info" />
          <p className="text-lg font-bold text-foreground">{data.humidity}%</p>
          <p className="text-[10px] text-muted-foreground">Humidity</p>
        </div>
        <div className="text-center">
          <Wind className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
          <p className="text-lg font-bold text-foreground">{Math.round(data.windSpeed)} km/h</p>
          <p className="text-[10px] text-muted-foreground">Wind</p>
        </div>
      </div>
    </div>
  );
}