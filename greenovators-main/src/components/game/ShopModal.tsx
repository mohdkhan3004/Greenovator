import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { 
  ShoppingCart, 
  Coins, 
  Package, 
  Shovel, 
  Droplets, 
  Bug, 
  Leaf,
  Plus,
  Star,
  TrendingUp
} from 'lucide-react';
import { useGame } from './GameContext';
import { toast } from 'sonner';

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  icon: string;
  sustainabilityImpact?: number;
  rarity: 'common' | 'rare' | 'epic';
  benefits: string[];
}

const shopItems: ShopItem[] = [
  // Seeds
  {
    id: 'rice_organic',
    name: 'Organic Rice Seeds',
    description: 'Premium organic rice variety with high yield and sustainability bonus',
    price: 25,
    category: 'seeds',
    icon: '🌾',
    sustainabilityImpact: 5,
    rarity: 'common',
    benefits: ['Higher sustainability points', 'Better soil health', 'Premium market price']
  },
  {
    id: 'wheat_organic',
    name: 'Organic Wheat Seeds',
    description: 'Drought-resistant organic wheat perfect for sustainable farming',
    price: 30,
    category: 'seeds',
    icon: '🌾',
    sustainabilityImpact: 4,
    rarity: 'common',
    benefits: ['Water efficient', 'Pest resistant', 'High protein content']
  },
  {
    id: 'tomato_organic',
    name: 'Organic Tomato Seeds',
    description: 'High-value organic tomato variety with excellent taste',
    price: 40,
    category: 'seeds',
    icon: '🍅',
    sustainabilityImpact: 6,
    rarity: 'rare',
    benefits: ['High market value', 'Rich in nutrients', 'Climate adaptive']
  },

  // Tools
  {
    id: 'irrigation_kit',
    name: 'Drip Irrigation Kit',
    description: 'Water-efficient irrigation system that reduces water waste by 40%',
    price: 200,
    category: 'tools',
    icon: '💧',
    sustainabilityImpact: 10,
    rarity: 'rare',
    benefits: ['40% water savings', 'Automated watering', 'Better crop health']
  },
  {
    id: 'advanced_tools',
    name: 'Advanced Farming Tools',
    description: 'High-tech equipment for precision farming and efficiency',
    price: 500,
    category: 'tools',
    icon: '🚜',
    sustainabilityImpact: 8,
    rarity: 'epic',
    benefits: ['50% faster farming', 'Reduced energy use', 'Higher accuracy']
  },

  // Fertilizers
  {
    id: 'compost',
    name: 'Organic Compost',
    description: 'Rich organic compost that improves soil health naturally',
    price: 15,
    category: 'fertilizers',
    icon: '🍃',
    sustainabilityImpact: 3,
    rarity: 'common',
    benefits: ['Improves soil structure', 'Increases water retention', 'Feeds beneficial microbes']
  },
  {
    id: 'bio_fertilizer',
    name: 'Bio-Fertilizer',
    description: 'Advanced biological fertilizer with beneficial microorganisms',
    price: 35,
    category: 'fertilizers',
    icon: '🧪',
    sustainabilityImpact: 7,
    rarity: 'rare',
    benefits: ['Enhanced nutrient uptake', 'Disease resistance', 'Long-lasting effects']
  },

  // Pesticides
  {
    id: 'neem_oil',
    name: 'Neem Oil Pesticide',
    description: 'Natural pest control that is safe for beneficial insects',
    price: 20,
    category: 'pesticides',
    icon: '🌿',
    sustainabilityImpact: 4,
    rarity: 'common',
    benefits: ['Eco-friendly', 'Safe for pollinators', 'Multiple pest control']
  }
];

export const ShopModal = () => {
  const { state, dispatch } = useGame();
  const [selectedCategory, setSelectedCategory] = useState('seeds');
  const [purchaseQuantity, setPurchaseQuantity] = useState<Record<string, number>>({});

  const handlePurchase = (item: ShopItem, quantity: number = 1) => {
    const totalCost = item.price * quantity;
    
    if (state.coins < totalCost) {
      toast.error('Not enough coins!');
      return;
    }

    // Here you would dispatch actions to update inventory and coins
    toast.success(`Purchased ${quantity}x ${item.name}!`);
    
    // Reset quantity
    setPurchaseQuantity(prev => ({ ...prev, [item.id]: 1 }));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'seeds': return <Package className="w-4 h-4" />;
      case 'tools': return <Shovel className="w-4 h-4" />;
      case 'fertilizers': return <Droplets className="w-4 h-4" />;
      case 'pesticides': return <Bug className="w-4 h-4" />;
      default: return <ShoppingCart className="w-4 h-4" />;
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50 text-gray-700';
      case 'rare': return 'border-blue-300 bg-blue-50 text-blue-700';
      case 'epic': return 'border-purple-300 bg-purple-50 text-purple-700';
      default: return 'border-gray-300 bg-gray-50 text-gray-700';
    }
  };

  const filteredItems = shopItems.filter(item => item.category === selectedCategory);

  if (!state.showShop) return null;

  return (
    <Dialog open={state.showShop} onOpenChange={() => dispatch({ type: 'TOGGLE_SHOP' })}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <ShoppingCart className="w-5 h-5 text-green-600" />
            Farm Supply Store
            <Badge variant="secondary" className="ml-2">
              <Coins className="w-3 h-3 mr-1" />
              ₹{state.coins}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="seeds" className="flex items-center gap-2">
              {getCategoryIcon('seeds')}
              Seeds
            </TabsTrigger>
            <TabsTrigger value="tools" className="flex items-center gap-2">
              {getCategoryIcon('tools')}
              Tools
            </TabsTrigger>
            <TabsTrigger value="fertilizers" className="flex items-center gap-2">
              {getCategoryIcon('fertilizers')}
              Fertilizers
            </TabsTrigger>
            <TabsTrigger value="pesticides" className="flex items-center gap-2">
              {getCategoryIcon('pesticides')}
              Pesticides
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <Card key={item.id} className="p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <h3 className="font-semibold text-sm">{item.name}</h3>
                        <Badge 
                          variant="outline" 
                          className={`text-xs mt-1 ${getRarityColor(item.rarity)}`}
                        >
                          {item.rarity}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-600">
                        ₹{item.price}
                      </div>
                      {item.sustainabilityImpact && (
                        <div className="flex items-center gap-1 text-xs text-green-600">
                          <Leaf className="w-3 h-3" />
                          +{item.sustainabilityImpact}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mb-3">
                    {item.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-1 mb-4">
                    {item.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Purchase Controls */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border rounded">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => setPurchaseQuantity(prev => ({
                          ...prev,
                          [item.id]: Math.max(1, (prev[item.id] || 1) - 1)
                        }))}
                      >
                        -
                      </Button>
                      <span className="px-3 text-sm">
                        {purchaseQuantity[item.id] || 1}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => setPurchaseQuantity(prev => ({
                          ...prev,
                          [item.id]: Math.min(10, (prev[item.id] || 1) + 1)
                        }))}
                      >
                        +
                      </Button>
                    </div>
                    
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => handlePurchase(item, purchaseQuantity[item.id] || 1)}
                      disabled={state.coins < item.price * (purchaseQuantity[item.id] || 1)}
                    >
                      <ShoppingCart className="w-3 h-3 mr-1" />
                      Buy ₹{item.price * (purchaseQuantity[item.id] || 1)}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Special Offers */}
        <div className="mt-6 pt-6 border-t">
          <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-orange-500" />
            Special Offers
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-sm text-orange-700">Sustainability Bundle</h4>
                <Badge className="bg-orange-100 text-orange-700">-20%</Badge>
              </div>
              <p className="text-xs text-orange-600 mb-3">
                Organic seeds + Compost + Neem oil combo
              </p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-orange-700">₹150</span>
                <Button size="sm" variant="outline" className="border-orange-300 text-orange-700">
                  Buy Bundle
                </Button>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-sm text-green-700">Climate Hero Pack</h4>
                <Badge className="bg-green-100 text-green-700">-30%</Badge>
              </div>
              <p className="text-xs text-green-600 mb-3">
                Irrigation kit + Bio-fertilizer for climate action
              </p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-green-700">₹200</span>
                <Button size="sm" variant="outline" className="border-green-300 text-green-700">
                  Buy Pack
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};