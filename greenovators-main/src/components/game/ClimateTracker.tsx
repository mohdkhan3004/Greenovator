import React from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  Thermometer,
  Droplets,
  Leaf,
  Cloud
} from 'lucide-react';
import { useGame } from './GameContext';

export const ClimateTracker = () => {
  const { state } = useGame();

  const getClimateStatus = (carbonFootprint: number) => {
    if (carbonFootprint <= 30) return { 
      status: 'Excellent', 
      color: 'text-green-600', 
      bgColor: 'bg-green-50 dark:bg-green-950',
      icon: <CheckCircle className="w-4 h-4 text-green-600" />
    };
    if (carbonFootprint <= 50) return { 
      status: 'Good', 
      color: 'text-lime-600', 
      bgColor: 'bg-lime-50 dark:bg-lime-950',
      icon: <TrendingDown className="w-4 h-4 text-lime-600" />
    };
    if (carbonFootprint <= 70) return { 
      status: 'Moderate', 
      color: 'text-yellow-600', 
      bgColor: 'bg-yellow-50 dark:bg-yellow-950',
      icon: <AlertTriangle className="w-4 h-4 text-yellow-600" />
    };
    return { 
      status: 'Critical', 
      color: 'text-red-600', 
      bgColor: 'bg-red-50 dark:bg-red-950',
      icon: <TrendingUp className="w-4 h-4 text-red-600" />
    };
  };

  const climateStatus = getClimateStatus(state.climate.carbonFootprint);

  const sustainablePractices = [
    {
      practice: 'Organic Farming',
      progress: Math.min(100, (state.farmPlots.filter(p => p.crop?.type === 'sustainable').length / state.farmPlots.length) * 100),
      impact: '+15 points',
      color: 'text-green-600'
    },
    {
      practice: 'Water Conservation',
      progress: Math.min(100, (state.farmPlots.filter(p => p.mulched).length / state.farmPlots.length) * 100),
      impact: '+10 points',
      color: 'text-blue-600'
    },
    {
      practice: 'Soil Health',
      progress: state.climate.soilHealth,
      impact: '+8 points',
      color: 'text-amber-600'
    }
  ];

  const climateGoals = [
    {
      goal: 'Reduce Carbon Footprint',
      current: 100 - state.climate.carbonFootprint,
      target: 80,
      unit: '%'
    },
    {
      goal: 'Improve Soil Health',
      current: state.climate.soilHealth,
      target: 90,
      unit: '%'
    },
    {
      goal: 'Water Efficiency',
      current: state.climate.waterLevel,
      target: 85,
      unit: '%'
    }
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Leaf className="w-5 h-5 text-green-600" />
          Climate Impact
        </h2>
        <Badge variant="outline" className={climateStatus.color}>
          {climateStatus.icon}
          {climateStatus.status}
        </Badge>
      </div>

      {/* Climate Status Overview */}
      <div className={`p-4 rounded-lg mb-6 ${climateStatus.bgColor}`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">Farm Climate Status</h3>
          <span className={`text-xl font-bold ${climateStatus.color}`}>
            {state.sustainabilityScore}/100
          </span>
        </div>
        <Progress value={state.sustainabilityScore} className="h-3 mb-2" />
        <p className="text-xs text-muted-foreground">
          Your sustainable farming practices are making a positive impact on the environment!
        </p>
      </div>

      {/* Climate Metrics */}
      <div className="space-y-4 mb-6">
        <h3 className="font-semibold text-sm text-muted-foreground">Environmental Metrics</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-card/50 rounded-lg">
            <div className="flex items-center gap-2">
              <Cloud className="w-4 h-4 text-gray-600" />
              <span className="text-sm">Carbon Footprint</span>
            </div>
            <div className="text-right">
              <div className={`text-sm font-bold ${
                state.climate.carbonFootprint < 30 ? 'text-green-600' : 
                state.climate.carbonFootprint < 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {state.climate.carbonFootprint}%
              </div>
              <Progress value={state.climate.carbonFootprint} className="h-1 w-16 mt-1" />
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-card/50 rounded-lg">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-red-500" />
              <span className="text-sm">Temperature Impact</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-orange-600">
                +{((state.climate.temperature - 25) * 0.1).toFixed(1)}°C
              </div>
              <div className="text-xs text-muted-foreground">vs baseline</div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-card/50 rounded-lg">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-500" />
              <span className="text-sm">Water Usage Efficiency</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-blue-600">
                {Math.max(0, 100 - state.climate.carbonFootprint)}%
              </div>
              <div className="text-xs text-muted-foreground">efficiency</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sustainable Practices */}
      <div className="space-y-4 mb-6">
        <h3 className="font-semibold text-sm text-muted-foreground">Sustainable Practices</h3>
        
        <div className="space-y-3">
          {sustainablePractices.map((practice, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{practice.practice}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs ${practice.color}`}>{practice.impact}</span>
                  <span className="text-xs font-bold">{Math.round(practice.progress)}%</span>
                </div>
              </div>
              <Progress value={practice.progress} className="h-2" />
            </div>
          ))}
        </div>
      </div>

      {/* Climate Goals */}
      <div className="space-y-4">
        <h3 className="font-semibold text-sm text-muted-foreground">Climate Goals</h3>
        
        <div className="space-y-3">
          {climateGoals.map((goal, index) => (
            <div key={index} className="p-3 bg-card/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{goal.goal}</span>
                <span className="text-xs text-muted-foreground">
                  {goal.current}{goal.unit} / {goal.target}{goal.unit}
                </span>
              </div>
              <Progress value={(goal.current / goal.target) * 100} className="h-2" />
              
              {goal.current >= goal.target ? (
                <div className="flex items-center gap-1 mt-2 text-green-600">
                  <CheckCircle className="w-3 h-3" />
                  <span className="text-xs">Goal achieved!</span>
                </div>
              ) : (
                <div className="text-xs text-muted-foreground mt-1">
                  {(goal.target - goal.current).toFixed(0)}{goal.unit} to go
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Challenge */}
      <div className="mt-6 pt-6 border-t">
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-4 h-4 text-green-600" />
            <span className="font-semibold text-sm text-green-700">Weekly Climate Challenge</span>
          </div>
          <p className="text-xs text-green-600 mb-3">
            Plant 10 organic crops to unlock the "Carbon Neutral Farmer" achievement!
          </p>
          <Progress value={40} className="h-2" />
          <div className="text-xs text-muted-foreground mt-1">4/10 organic crops planted</div>
        </div>
      </div>
    </Card>
  );
};