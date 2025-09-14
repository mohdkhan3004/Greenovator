import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  CheckCircle, 
  Clock, 
  Coins, 
  Leaf, 
  Calendar,
  Award,
  TrendingUp
} from 'lucide-react';
import { useGame } from './GameContext';

export const QuestPanel = () => {
  const { state } = useGame();

  const getQuestIcon = (type: string) => {
    switch (type) {
      case 'planting': return <Target className="w-4 h-4 text-green-600" />;
      case 'harvesting': return <Award className="w-4 h-4 text-yellow-600" />;
      case 'sustainable': return <Leaf className="w-4 h-4 text-emerald-600" />;
      case 'climate': return <TrendingUp className="w-4 h-4 text-blue-600" />;
      default: return <Target className="w-4 h-4 text-gray-600" />;
    }
  };

  const getQuestTypeColor = (type: string) => {
    switch (type) {
      case 'planting': return 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300';
      case 'harvesting': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300';
      case 'sustainable': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300';
      case 'climate': return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-950 dark:text-gray-300';
    }
  };

  const activeQuests = state.quests.filter(quest => !quest.completed);
  const completedQuests = state.quests.filter(quest => quest.completed);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Target className="w-5 h-5 text-green-600" />
          Daily Quests
        </h2>
        <Badge variant="secondary">
          {completedQuests.length}/{state.quests.length} Complete
        </Badge>
      </div>

      {/* Active Quests */}
      <div className="space-y-4 mb-6">
        <h3 className="font-semibold text-sm text-muted-foreground flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Active Quests ({activeQuests.length})
        </h3>
        
        {activeQuests.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">All quests completed!</p>
            <p className="text-xs">New quests available tomorrow.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activeQuests.map((quest) => (
              <div key={quest.id} className="border rounded-lg p-4 bg-card/50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getQuestIcon(quest.type)}
                      <h4 className="font-medium text-sm">{quest.title}</h4>
                      <Badge variant="outline" className={`text-xs ${getQuestTypeColor(quest.type)}`}>
                        {quest.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      {quest.description}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span>Progress</span>
                    <span className="font-medium">
                      {quest.progress}/{quest.target}
                    </span>
                  </div>
                  <Progress 
                    value={(quest.progress / quest.target) * 100} 
                    className="h-2"
                  />
                </div>

                {/* Rewards */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t">
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1 text-yellow-600">
                      <Coins className="w-3 h-3" />
                      <span>₹{quest.reward}</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <Leaf className="w-3 h-3" />
                      <span>+{quest.sustainabilityReward}</span>
                    </div>
                  </div>
                  {quest.timeLimit && (
                    <div className="flex items-center gap-1 text-xs text-red-600">
                      <Clock className="w-3 h-3" />
                      <span>{quest.timeLimit}h left</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Quests */}
      {completedQuests.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-sm text-muted-foreground flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            Completed Today ({completedQuests.length})
          </h3>
          
          <div className="space-y-2">
            {completedQuests.slice(-3).map((quest) => (
              <div key={quest.id} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">
                    {quest.title}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-yellow-600">₹{quest.reward}</span>
                  <span className="text-green-600">+{quest.sustainabilityReward}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quest Summary */}
      <div className="mt-6 pt-6 border-t">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-yellow-50 dark:bg-yellow-950 rounded-lg p-3">
            <div className="text-lg font-bold text-yellow-700">
              ₹{state.quests.filter(q => q.completed).reduce((sum, q) => sum + q.reward, 0)}
            </div>
            <div className="text-xs text-yellow-600">Coins Earned</div>
          </div>
          <div className="bg-green-50 dark:bg-green-950 rounded-lg p-3">
            <div className="text-lg font-bold text-green-700">
              +{state.quests.filter(q => q.completed).reduce((sum, q) => sum + q.sustainabilityReward, 0)}
            </div>
            <div className="text-xs text-green-600">Sustainability Points</div>
          </div>
        </div>
      </div>
    </Card>
  );
};