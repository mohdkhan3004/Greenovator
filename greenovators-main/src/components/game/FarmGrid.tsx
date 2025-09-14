import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Droplets, 
  Leaf, 
  Sprout, 
  Wheat, 
  FlowerIcon,
  TreePine,
  Hammer,
  Shovel,
  WandIcon
} from 'lucide-react';
import { useGame } from './GameContext';
import { toast } from 'sonner';

export const FarmGrid = () => {
  const { state, dispatch } = useGame();

  const handlePlotAction = (plotId: number) => {
    const plot = state.farmPlots[plotId];
    const hasEnergy = state.energy >= 5;

    if (!hasEnergy) {
      toast.error('Not enough energy! Rest to recover.');
      return;
    }

    // If plot is empty and we have a seed selected
    if (!plot.crop && state.selectedSeed && state.inventory.seeds[state.selectedSeed] > 0) {
      dispatch({ type: 'PLANT_CROP', plotId, seedType: state.selectedSeed });
      toast.success(`Planted ${state.selectedSeed.replace('_', ' ')}!`);
      return;
    }

    // If crop is ready to harvest
    if (plot.crop && plot.crop.growthStage >= 4) {
      dispatch({ type: 'HARVEST_CROP', plotId });
      toast.success(`Harvested ${plot.crop.name}!`);
      return;
    }

    // Otherwise, water the plot
    if (plot.crop && plot.waterLevel < 80) {
      dispatch({ type: 'WATER_PLOT', plotId });
      toast.success('Watered the plot!');
      return;
    }

    toast.info('Plot is already well maintained!');
  };

  const handleMulch = (plotId: number) => {
    if (state.inventory.fertilizers.compost > 0 && state.energy >= 5) {
      dispatch({ type: 'APPLY_MULCH', plotId });
      toast.success('Applied mulch for water conservation!');
    } else {
      toast.error('Need compost and energy to apply mulch!');
    }
  };

  const getCropIcon = (crop: any) => {
    if (!crop) return null;
    
    switch (crop.growthStage) {
      case 1: return <Leaf className="w-4 h-4 text-green-400" />;
      case 2: return <Sprout className="w-5 h-5 text-green-500" />;
      case 3: return <FlowerIcon className="w-6 h-6 text-green-600" />;
      case 4: return <Wheat className="w-7 h-7 text-yellow-600" />;
      default: return null;
    }
  };

  const getCropStageText = (growthStage: number) => {
    switch (growthStage) {
      case 1: return 'Seedling';
      case 2: return 'Growing';
      case 3: return 'Flowering';
      case 4: return 'Ready to Harvest';
      default: return 'Empty';
    }
  };

  const getPlotHealthColor = (plot: any) => {
    const health = plot.soilHealth + plot.waterLevel;
    if (health >= 140) return 'border-green-400 bg-green-50 dark:bg-green-950';
    if (health >= 100) return 'border-lime-400 bg-lime-50 dark:bg-lime-950';
    if (health >= 60) return 'border-yellow-400 bg-yellow-50 dark:bg-yellow-950';
    return 'border-red-400 bg-red-50 dark:bg-red-950';
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <TreePine className="w-5 h-5 text-green-600" />
          Your Farm (5x5 Grid)
        </h2>
        <div className="flex gap-2">
          <Badge variant="outline" className="text-xs">
            🌱 Click empty plot to plant
          </Badge>
          <Badge variant="outline" className="text-xs">
            💧 Click growing crop to water
          </Badge>
          <Badge variant="outline" className="text-xs">
            🌾 Click mature crop to harvest
          </Badge>
        </div>
      </div>

      {/* Tool Selection */}
      <div className="mb-4 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-sm font-medium">Selected Seed:</span>
          <select 
            value={state.selectedSeed}
            onChange={(e) => dispatch({ type: 'SELECT_SEED', seed: e.target.value })}
            className="px-3 py-1 rounded border bg-background"
          >
            {Object.entries(state.inventory.seeds)
              .filter(([_, count]) => count > 0)
              .map(([seed, count]) => (
                <option key={seed} value={seed}>
                  {seed.replace('_', ' ')} ({count} left)
                </option>
              ))
            }
          </select>
        </div>
      </div>

      {/* Farm Grid */}
      <div className="grid grid-cols-5 gap-3">
        {state.farmPlots.map((plot) => (
          <Card 
            key={plot.id}
            className={`
              relative p-3 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md
              min-h-[120px] flex flex-col justify-between
              ${getPlotHealthColor(plot)}
            `}
            onClick={() => handlePlotAction(plot.id)}
          >
            {/* Plot Header */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground">
                Plot {plot.id + 1}
              </span>
              {plot.mulched && (
                <Badge variant="secondary" className="text-xs">
                  <Leaf className="w-3 h-3 mr-1" />
                  Mulched
                </Badge>
              )}
            </div>

            {/* Crop Display */}
            <div className="flex-1 flex items-center justify-center flex-col">
              {plot.crop ? (
                <>
                  <div className="mb-2">
                    {getCropIcon(plot.crop)}
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-medium text-foreground">
                      {plot.crop.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {getCropStageText(plot.crop.growthStage)}
                    </div>
                    {plot.crop.daysToHarvest > 0 && (
                      <div className="text-xs text-muted-foreground">
                        {plot.crop.daysToHarvest} days
                      </div>
                    )}
                  </div>
                  
                  {/* Crop Progress */}
                  <div className="w-full mt-2">
                    <Progress 
                      value={(plot.crop.growthStage / 4) * 100} 
                      className="h-1"
                    />
                  </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Shovel className="w-8 h-8 mx-auto mb-1 opacity-50" />
                  <div className="text-xs">Empty Plot</div>
                </div>
              )}
            </div>

            {/* Plot Status */}
            <div className="space-y-1 mt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-blue-500" />
                  Water
                </span>
                <span className={`
                  ${plot.waterLevel > 70 ? 'text-blue-600' : 
                    plot.waterLevel > 40 ? 'text-yellow-600' : 'text-red-600'}
                `}>
                  {plot.waterLevel}%
                </span>
              </div>
              <Progress value={plot.waterLevel} className="h-1" />
            </div>

            {/* Quick Actions */}
            {plot.crop && !plot.mulched && state.inventory.fertilizers.compost > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="mt-2 text-xs h-6"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMulch(plot.id);
                }}
              >
                <Leaf className="w-3 h-3 mr-1" />
                Mulch
              </Button>
            )}

            {/* Sustainability Indicator */}
            {plot.crop?.type === 'sustainable' && (
              <div className="absolute top-1 right-1">
                <Leaf className="w-4 h-4 text-green-500" />
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Farm Statistics */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-3">
          <div className="text-lg font-bold text-blue-700">
            {state.farmPlots.filter(p => p.crop).length}
          </div>
          <div className="text-xs text-blue-600">Planted Plots</div>
        </div>
        <div className="bg-green-50 dark:bg-green-950 rounded-lg p-3">
          <div className="text-lg font-bold text-green-700">
            {state.farmPlots.filter(p => p.crop?.type === 'sustainable').length}
          </div>
          <div className="text-xs text-green-600">Organic Crops</div>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-950 rounded-lg p-3">
          <div className="text-lg font-bold text-yellow-700">
            {state.farmPlots.filter(p => p.crop?.growthStage === 4).length}
          </div>
          <div className="text-xs text-yellow-600">Ready to Harvest</div>
        </div>
        <div className="bg-purple-50 dark:bg-purple-950 rounded-lg p-3">
          <div className="text-lg font-bold text-purple-700">
            {Math.round(state.farmPlots.reduce((sum, p) => sum + p.soilHealth, 0) / state.farmPlots.length)}%
          </div>
          <div className="text-xs text-purple-600">Avg Soil Health</div>
        </div>
      </div>
    </Card>
  );
};
