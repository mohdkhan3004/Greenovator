import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Shovel, 
  Droplets, 
  Bug, 
  Leaf, 
  ShoppingCart,
  Plus,
  Minus,
  Info
} from 'lucide-react';
import { useGame } from './GameContext';

export const InventoryPanel = () => {
  const { state, dispatch } = useGame();
  const [selectedCategory, setSelectedCategory] = useState('seeds');

  const getItemIcon = (category: string, itemKey: string) => {
    if (category === 'seeds') return '🌱';
    if (category === 'tools') {
      if (itemKey.includes('plow')) return '🚜';
      if (itemKey.includes('irrigation')) return '💧';
      return '🔧';
    }
    if (category === 'fertilizers') {
      if (itemKey.includes('organic') || itemKey.includes('compost')) return '🍃';
      if (itemKey.includes('bio')) return '🧪';
      return '🧪';
    }
    if (category === 'pesticides') {
      if (itemKey.includes('neem')) return '🌿';
      return '💨';
    }
    return '📦';
  };

  const getItemName = (itemKey: string) => {
    return itemKey
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getItemDescription = (category: string, itemKey: string) => {
    const descriptions: Record<string, Record<string, string>> = {
      seeds: {
        'rice_organic': 'Sustainable rice variety. Higher sustainability points, longer growth time.',
        'wheat_organic': 'Organic wheat seeds. Good yield with environmental benefits.',
        'tomato_organic': 'Organic tomato seeds. High value crop with sustainability bonus.',
        'rice_conventional': 'Fast-growing rice. Higher yield but lower sustainability.',
        'wheat_conventional': 'Conventional wheat. Quick harvest, moderate yield.'
      },
      tools: {
        'basic_plow': 'Essential farming tool for preparing soil.',
        'irrigation_kit': 'Efficient water delivery system. Reduces water waste.',
        'advanced_tools': 'High-tech farming equipment. Increases efficiency.'
      },
      fertilizers: {
        'compost': 'Organic fertilizer. Improves soil health and sustainability.',
        'chemical_npk': 'Fast-acting chemical fertilizer. Quick results but environmental impact.',
        'bio_fertilizer': 'Biological fertilizer. Enhances soil microbes and health.'
      },
      pesticides: {
        'neem_oil': 'Natural pest control. Safe for environment and beneficial insects.',
        'chemical_spray': 'Synthetic pesticide. Effective but harmful to environment.'
      }
    };

    return descriptions[category]?.[itemKey] || 'Standard farming item.';
  };

  const getSustainabilityImpact = (category: string, itemKey: string) => {
    if (itemKey.includes('organic') || itemKey.includes('compost') || itemKey.includes('neem') || itemKey.includes('bio')) {
      return { impact: 'positive', text: '+Sustainability', color: 'text-green-600' };
    }
    if (itemKey.includes('chemical')) {
      return { impact: 'negative', text: '-Sustainability', color: 'text-red-600' };
    }
    return { impact: 'neutral', text: 'Neutral', color: 'text-gray-600' };
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'seeds': return <Package className="w-4 h-4" />;
      case 'tools': return <Shovel className="w-4 h-4" />;
      case 'fertilizers': return <Droplets className="w-4 h-4" />;
      case 'pesticides': return <Bug className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const renderInventoryItems = (category: string) => {
    const items = state.inventory[category as keyof typeof state.inventory];
    const itemEntries = Object.entries(items);

    if (itemEntries.length === 0) {
      return (
        <div className="text-center py-8 text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-sm">No items in this category</p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2"
            onClick={() => dispatch({ type: 'TOGGLE_SHOP' })}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Visit Shop
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {itemEntries.map(([itemKey, quantity]) => {
          const sustainability = getSustainabilityImpact(category, itemKey);
          
          return (
            <Card key={itemKey} className="p-4 bg-card/50">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {getItemIcon(category, itemKey)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{getItemName(itemKey)}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {getItemDescription(category, itemKey)}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="ml-2">
                  {quantity}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${sustainability.color}`}
                  >
                    <Leaf className="w-3 h-3 mr-1" />
                    {sustainability.text}
                  </Badge>
                </div>
                
                {category === 'seeds' && quantity > 0 && (
                  <Button
                    size="sm"
                    variant={state.selectedSeed === itemKey ? "default" : "outline"}
                    onClick={() => dispatch({ type: 'SELECT_SEED', seed: itemKey })}
                    className="text-xs h-7"
                  >
                    {state.selectedSeed === itemKey ? 'Selected' : 'Select'}
                  </Button>
                )}
              </div>

              {/* Low stock warning */}
              {quantity <= 2 && quantity > 0 && (
                <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-950 rounded border border-yellow-200 dark:border-yellow-800">
                  <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-300">
                    <Info className="w-3 h-3" />
                    <span className="text-xs">Low stock - Consider restocking</span>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-600" />
          Inventory
        </h2>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => dispatch({ type: 'TOGGLE_SHOP' })}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Shop
        </Button>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-1 mb-4">
          <TabsTrigger value="seeds" className="flex items-center gap-2 text-xs">
            {getCategoryIcon('seeds')}
            <span className="hidden lg:inline">Seeds</span>
            <Badge variant="secondary" className="ml-1 text-xs">
              {Object.values(state.inventory.seeds).reduce((sum, count) => sum + count, 0)}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="tools" className="flex items-center gap-2 text-xs">
            {getCategoryIcon('tools')}
            <span className="hidden lg:inline">Tools</span>
            <Badge variant="secondary" className="ml-1 text-xs">
              {Object.values(state.inventory.tools).reduce((sum, count) => sum + count, 0)}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="fertilizers" className="flex items-center gap-2 text-xs">
            {getCategoryIcon('fertilizers')}
            <span className="hidden lg:inline">Fertilizers</span>
            <Badge variant="secondary" className="ml-1 text-xs">
              {Object.values(state.inventory.fertilizers).reduce((sum, count) => sum + count, 0)}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="pesticides" className="flex items-center gap-2 text-xs">
            {getCategoryIcon('pesticides')}
            <span className="hidden lg:inline">Pesticides</span>
            <Badge variant="secondary" className="ml-1 text-xs">
              {Object.values(state.inventory.pesticides).reduce((sum, count) => sum + count, 0)}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="seeds" className="mt-0">
          {renderInventoryItems('seeds')}
        </TabsContent>
        
        <TabsContent value="tools" className="mt-0">
          {renderInventoryItems('tools')}
        </TabsContent>
        
        <TabsContent value="fertilizers" className="mt-0">
          {renderInventoryItems('fertilizers')}
        </TabsContent>
        
        <TabsContent value="pesticides" className="mt-0">
          {renderInventoryItems('pesticides')}
        </TabsContent>
      </Tabs>

      {/* Quick Stats */}
      <div className="mt-6 pt-6 border-t">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-green-50 dark:bg-green-950 rounded-lg p-3">
            <div className="text-lg font-bold text-green-700">
              {Object.entries(state.inventory.seeds)
                .filter(([key]) => key.includes('organic'))
                .reduce((sum, [_, count]) => sum + count, 0)}
            </div>
            <div className="text-xs text-green-600">Organic Seeds</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-3">
            <div className="text-lg font-bold text-blue-700">
              {Object.values(state.inventory.tools).reduce((sum, count) => sum + count, 0)}
            </div>
            <div className="text-xs text-blue-600">Tools Available</div>
          </div>
        </div>
      </div>
    </Card>
  );
};