import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Coins, Zap, Leaf, Star, Calendar } from 'lucide-react';
import { useGame } from './GameContext';

export const GameHeader = () => {
  const { state } = useGame();

  const getSeasonIcon = (season: string) => {
    switch (season) {
      case 'spring': return '🌱';
      case 'summer': return '☀️';
      case 'monsoon': return '🌧️';
      case 'winter': return '❄️';
      default: return '🌱';
    }
  };

  const getSustainabilityLevel = (score: number) => {
    if (score >= 80) return { level: 'Eco Champion', color: 'bg-green-500', textColor: 'text-green-700' };
    if (score >= 60) return { level: 'Green Farmer', color: 'bg-lime-500', textColor: 'text-lime-700' };
    if (score >= 40) return { level: 'Learning', color: 'bg-yellow-500', textColor: 'text-yellow-700' };
    return { level: 'Beginner', color: 'bg-orange-500', textColor: 'text-orange-700' };
  };

  const sustainabilityInfo = getSustainabilityLevel(state.sustainabilityScore);

  return (
    <div className="bg-card/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border mb-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Player Info */}
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg">
            L{state.level}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Greenovators</h1>
            <div className="flex items-center gap-4 mt-2">
              <Badge variant="secondary" className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Day {state.day} - {getSeasonIcon(state.season)} {state.season}
              </Badge>
              <Badge variant="outline" className={sustainabilityInfo.textColor}>
                <Leaf className="w-4 h-4 mr-1" />
                {sustainabilityInfo.level}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full lg:w-auto">
          {/* Energy */}
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-700">Energy</span>
            </div>
            <div className="text-lg font-bold text-orange-800">{state.energy}/100</div>
            <Progress value={state.energy} className="h-2 mt-1" />
          </div>

          {/* Coins */}
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Coins className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-700">Coins</span>
            </div>
            <div className="text-lg font-bold text-yellow-800">₹{state.coins}</div>
          </div>

          {/* Experience */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">Experience</span>
            </div>
            <div className="text-lg font-bold text-blue-800">{state.experience} XP</div>
            <Progress value={(state.experience % 100)} className="h-2 mt-1" />
          </div>

          {/* Sustainability */}
          <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Sustainability</span>
            </div>
            <div className="text-lg font-bold text-green-800">{state.sustainabilityScore}/100</div>
            <Progress value={state.sustainabilityScore} className="h-2 mt-1" />
          </div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
          <span>Level {state.level} Progress</span>
          <span>{state.experience % 100}/100 XP</span>
        </div>
        <Progress value={state.experience % 100} className="h-3" />
      </div>
    </div>
  );
};