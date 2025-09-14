import React, { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  CloudSnow, 
  Zap,
  Thermometer,
  Droplets,
  Wind,
  AlertTriangle,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { useGame } from './GameContext';

export const WeatherPanel = () => {
  const { state, dispatch } = useGame();

  const getWeatherIcon = (type: string, intensity: number) => {
    const iconProps = { className: `w-8 h-8 ${getWeatherColor(type)}` };
    
    switch (type) {
      case 'sunny': return <Sun {...iconProps} />;
      case 'rainy': return <CloudRain {...iconProps} />;
      case 'cloudy': return <Cloud {...iconProps} />;
      case 'stormy': return <Zap {...iconProps} />;
      case 'drought': return <Sun className="w-8 h-8 text-red-500" />;
      case 'flood': return <CloudRain className="w-8 h-8 text-blue-700" />;
      default: return <Sun {...iconProps} />;
    }
  };

  const getWeatherColor = (type: string) => {
    switch (type) {
      case 'sunny': return 'text-yellow-500';
      case 'rainy': return 'text-blue-500';
      case 'cloudy': return 'text-gray-500';
      case 'stormy': return 'text-purple-500';
      case 'drought': return 'text-red-500';
      case 'flood': return 'text-blue-700';
      default: return 'text-yellow-500';
    }
  };

  const getWeatherDescription = (type: string, intensity: number) => {
    const intensityText = ['Very Light', 'Light', 'Moderate', 'Heavy', 'Extreme'][intensity - 1];
    
    switch (type) {
      case 'sunny': return `${intensityText} Sunshine`;
      case 'rainy': return `${intensityText} Rain`;
      case 'cloudy': return `${intensityText} Cloud Cover`;
      case 'stormy': return `${intensityText} Storm`;
      case 'drought': return `${intensityText} Drought Conditions`;
      case 'flood': return `${intensityText} Flooding`;
      default: return 'Clear Weather';
    }
  };

  const getWeatherImpact = (type: string, intensity: number) => {
    switch (type) {
      case 'sunny':
        if (intensity > 3) return { text: 'High evaporation, water crops frequently', color: 'text-orange-600' };
        return { text: 'Perfect for photosynthesis', color: 'text-green-600' };
      case 'rainy':
        if (intensity > 3) return { text: 'Risk of waterlogging, ensure drainage', color: 'text-red-600' };
        return { text: 'Natural irrigation, save water', color: 'text-blue-600' };
      case 'drought':
        return { text: 'Critical: Implement water conservation immediately', color: 'text-red-600' };
      case 'flood':
        return { text: 'Danger: Protect crops from flood damage', color: 'text-red-700' };
      case 'stormy':
        return { text: 'Secure equipment, protect young plants', color: 'text-purple-600' };
      default:
        return { text: 'Stable conditions for farming', color: 'text-green-600' };
    }
  };

  const getTempColor = (temp: number) => {
    if (temp > 35) return 'text-red-600';
    if (temp > 30) return 'text-orange-600';
    if (temp > 25) return 'text-yellow-600';
    if (temp > 20) return 'text-green-600';
    return 'text-blue-600';
  };

  const getHumidityColor = (humidity: number) => {
    if (humidity > 80) return 'text-blue-600';
    if (humidity > 60) return 'text-green-600';
    if (humidity > 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const impact = getWeatherImpact(state.weather.type, state.weather.intensity);

  // Simulate weather changes
  useEffect(() => {
    const weatherTimer = setInterval(() => {
      const newWeather = generateWeather(state.season);
      dispatch({ type: 'UPDATE_WEATHER' });
    }, 60000); // Change weather every minute for demo

    return () => clearInterval(weatherTimer);
  }, [state.season, dispatch]);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Cloud className="w-5 h-5 text-blue-600" />
          Weather & Climate
        </h2>
        <Badge variant="outline">
          Day {state.day} - {state.season}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Current Weather */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <div className="text-center p-6 bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-950 dark:to-blue-950 rounded-lg">
            <div className="mb-4">
              {getWeatherIcon(state.weather.type, state.weather.intensity)}
            </div>
            <h3 className="text-lg font-semibold mb-1">
              {getWeatherDescription(state.weather.type, state.weather.intensity)}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Duration: {state.weather.duration} days remaining
            </p>
            
            {/* Weather Impact */}
            <div className={`text-sm p-3 rounded-lg bg-white/50 dark:bg-black/20 ${impact.color}`}>
              <div className="flex items-center gap-2 justify-center mb-1">
                <AlertTriangle className="w-4 h-4" />
                <span className="font-medium">Impact</span>
              </div>
              <p className="text-xs">{impact.text}</p>
            </div>
          </div>
        </div>

        {/* Climate Metrics */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground">Climate Conditions</h4>
          
          {/* Temperature */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium">Temperature</span>
              </div>
              <span className={`text-sm font-bold ${getTempColor(state.climate.temperature)}`}>
                {state.climate.temperature}°C
              </span>
            </div>
            <Progress value={(state.climate.temperature / 50) * 100} className="h-2" />
          </div>

          {/* Humidity */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">Humidity</span>
              </div>
              <span className={`text-sm font-bold ${getHumidityColor(state.climate.humidity)}`}>
                {state.climate.humidity}%
              </span>
            </div>
            <Progress value={state.climate.humidity} className="h-2" />
          </div>

          {/* Water Level */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-cyan-500" />
                <span className="text-sm font-medium">Water Reserves</span>
              </div>
              <span className={`text-sm font-bold ${
                state.climate.waterLevel > 70 ? 'text-blue-600' : 
                state.climate.waterLevel > 40 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {state.climate.waterLevel}%
              </span>
            </div>
            <Progress value={state.climate.waterLevel} className="h-2" />
          </div>
        </div>

        {/* Environmental Health */}
        <div className="space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground">Environmental Health</h4>
          
          {/* Soil Health */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-amber-600 rounded-full" />
                <span className="text-sm font-medium">Soil Health</span>
              </div>
              <div className="flex items-center gap-1">
                {state.climate.soilHealth > 70 ? 
                  <TrendingUp className="w-3 h-3 text-green-500" /> : 
                  <TrendingDown className="w-3 h-3 text-red-500" />
                }
                <span className={`text-sm font-bold ${
                  state.climate.soilHealth > 70 ? 'text-green-600' : 
                  state.climate.soilHealth > 40 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {state.climate.soilHealth}%
                </span>
              </div>
            </div>
            <Progress value={state.climate.soilHealth} className="h-2" />
          </div>

          {/* Carbon Footprint */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cloud className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium">Carbon Impact</span>
              </div>
              <div className="flex items-center gap-1">
                {state.climate.carbonFootprint < 50 ? 
                  <TrendingDown className="w-3 h-3 text-green-500" /> : 
                  <TrendingUp className="w-3 h-3 text-red-500" />
                }
                <span className={`text-sm font-bold ${
                  state.climate.carbonFootprint < 30 ? 'text-green-600' : 
                  state.climate.carbonFootprint < 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {state.climate.carbonFootprint}%
                </span>
              </div>
            </div>
            <Progress value={state.climate.carbonFootprint} className="h-2" />
          </div>

          {/* Climate Action Tip */}
          <div className="mt-4 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Climate Tip</span>
            </div>
            <p className="text-xs text-green-600">
              Use organic fertilizers and mulching to reduce carbon footprint and improve soil health!
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

// Helper function to generate weather based on season
function generateWeather(season: string) {
  const weatherPatterns: Record<string, string[]> = {
    spring: ['sunny', 'cloudy', 'rainy'],
    summer: ['sunny', 'drought'],
    monsoon: ['rainy', 'stormy', 'flood'],
    winter: ['cloudy', 'sunny']
  };
  
  const patterns = weatherPatterns[season] || ['sunny'];
  const type = patterns[Math.floor(Math.random() * patterns.length)];
  const intensity = Math.floor(Math.random() * 5) + 1;
  const duration = Math.floor(Math.random() * 3) + 1;
  
  return { type, intensity, duration };
}