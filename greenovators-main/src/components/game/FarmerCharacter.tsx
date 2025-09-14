import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  User, 
  Heart, 
  Star, 
  Award, 
  Coffee, 
  Zap,
  TrendingUp,
  Calendar,
  Settings
} from 'lucide-react';
import { useGame } from './GameContext';

export const FarmerCharacter = () => {
  const { state, dispatch } = useGame();
  const [showStats, setShowStats] = useState(false);

  const getEnergyColor = (energy: number) => {
    if (energy > 70) return 'text-green-600';
    if (energy > 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getEnergyStatus = (energy: number) => {
    if (energy > 80) return 'Energetic';
    if (energy > 60) return 'Good';
    if (energy > 40) return 'Tired';
    if (energy > 20) return 'Exhausted';
    return 'Very Tired';
  };

  const getLevelTitle = (level: number) => {
    if (level >= 10) return 'Master Farmer';
    if (level >= 7) return 'Expert Farmer';
    if (level >= 5) return 'Skilled Farmer';
    if (level >= 3) return 'Experienced Farmer';
    return 'Novice Farmer';
  };

  const achievements = [
    { 
      id: 'first_harvest', 
      name: 'First Harvest', 
      description: 'Complete your first harvest',
      icon: '🌾',
      unlocked: state.experience > 0
    },
    { 
      id: 'eco_warrior', 
      name: 'Eco Warrior', 
      description: 'Plant 5 organic crops',
      icon: '🌱',
      unlocked: state.sustainabilityScore > 60
    },
    { 
      id: 'water_saver', 
      name: 'Water Saver', 
      description: 'Use mulching on 3 plots',
      icon: '💧',
      unlocked: state.farmPlots.filter(p => p.mulched).length >= 3
    },
    { 
      id: 'dedicated_farmer', 
      name: 'Dedicated Farmer', 
      description: 'Farm for 7 consecutive days',
      icon: '⭐',
      unlocked: state.day >= 7
    }
  ];

  const restoreEnergy = () => {
    if (state.coins >= 20) {
      dispatch({ type: 'SPEND_COINS', amount: 20 });
      dispatch({ type: 'USE_ENERGY', amount: -50 }); // Negative to add energy
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <User className="w-5 h-5 text-blue-600" />
          Farmer Profile
        </h2>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => setShowStats(!showStats)}
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>

      {/* Character Avatar & Basic Info */}
      <div className="text-center mb-6">
        <div className="relative inline-block">
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 via-green-500 to-green-600 rounded-full flex items-center justify-center text-3xl shadow-lg">
            👨‍🌾
          </div>
          <Badge 
            variant="secondary" 
            className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-xs"
          >
            Level {state.level}
          </Badge>
        </div>
        
        <div className="mt-4">
          <h3 className="font-bold text-lg">Kerala Farmer</h3>
          <p className="text-sm text-muted-foreground">{getLevelTitle(state.level)}</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Day {state.day}</span>
          </div>
        </div>
      </div>

      {/* Energy Status */}
      <div className="space-y-4 mb-6">
        <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className={`w-4 h-4 ${getEnergyColor(state.energy)}`} />
              <span className="font-medium text-sm">Energy</span>
            </div>
            <div className="text-right">
              <span className={`text-lg font-bold ${getEnergyColor(state.energy)}`}>
                {state.energy}/100
              </span>
              <div className="text-xs text-muted-foreground">
                {getEnergyStatus(state.energy)}
              </div>
            </div>
          </div>
          <Progress value={state.energy} className="h-3 mb-3" />
          
          {state.energy < 30 && (
            <Button 
              size="sm" 
              variant="outline" 
              className="w-full text-xs"
              onClick={restoreEnergy}
              disabled={state.coins < 20}
            >
              <Coffee className="w-3 h-3 mr-1" />
              Rest & Restore (₹20)
            </Button>
          )}
        </div>

        {/* Experience Progress */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-sm">Experience</span>
            </div>
            <span className="text-sm font-bold text-blue-600">
              {state.experience} XP
            </span>
          </div>
          <Progress value={state.experience % 100} className="h-2" />
          <div className="text-xs text-muted-foreground mt-1">
            {100 - (state.experience % 100)} XP to next level
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      {showStats && (
        <div className="space-y-4 mb-6">
          <h4 className="font-semibold text-sm text-muted-foreground">Statistics</h4>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card/50 rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-yellow-600">₹{state.coins}</div>
              <div className="text-xs text-muted-foreground">Total Coins</div>
            </div>
            
            <div className="bg-card/50 rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-green-600">{state.sustainabilityScore}</div>
              <div className="text-xs text-muted-foreground">Sustainability</div>
            </div>
            
            <div className="bg-card/50 rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-blue-600">
                {state.farmPlots.filter(p => p.crop).length}
              </div>
              <div className="text-xs text-muted-foreground">Active Crops</div>
            </div>
            
            <div className="bg-card/50 rounded-lg p-3 text-center">
              <div className="text-lg font-bold text-purple-600">
                {state.quests.filter(q => q.completed).length}
              </div>
              <div className="text-xs text-muted-foreground">Quests Done</div>
            </div>
          </div>
        </div>
      )}

      {/* Achievements */}
      <div className="space-y-4">
        <h4 className="font-semibold text-sm text-muted-foreground flex items-center gap-2">
          <Award className="w-4 h-4" />
          Achievements
        </h4>
        
        <div className="space-y-2">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id}
              className={`
                flex items-center justify-between p-3 rounded-lg border transition-all
                ${achievement.unlocked 
                  ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' 
                  : 'bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800 opacity-60'
                }
              `}
            >
              <div className="flex items-center gap-3">
                <div className="text-xl">{achievement.icon}</div>
                <div>
                  <h5 className={`text-sm font-medium ${
                    achievement.unlocked ? 'text-green-700 dark:text-green-300' : 'text-gray-600'
                  }`}>
                    {achievement.name}
                  </h5>
                  <p className="text-xs text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </div>
              
              {achievement.unlocked && (
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  ✓
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Daily Bonus */}
      <div className="mt-6 pt-6 border-t">
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-yellow-600" />
            <span className="font-semibold text-sm text-yellow-700">Daily Login Bonus</span>
          </div>
          <p className="text-xs text-yellow-600 mb-3">
            Come back tomorrow for +50 coins and +20 energy!
          </p>
          <div className="flex items-center gap-2">
            <Progress value={(state.day % 7) * 14.28} className="flex-1 h-2" />
            <span className="text-xs text-muted-foreground">{state.day % 7}/7</span>
          </div>
        </div>
      </div>
    </Card>
  );
};