import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { toast } from 'sonner';

// Game State Types
interface WeatherCondition {
  type: 'sunny' | 'rainy' | 'cloudy' | 'stormy' | 'drought' | 'flood';
  intensity: number; // 1-5
  duration: number; // days remaining
}

interface ClimateData {
  temperature: number;
  humidity: number;
  carbonFootprint: number;
  soilHealth: number;
  waterLevel: number;
}

interface Crop {
  id: string;
  name: string;
  type: 'sustainable' | 'conventional';
  growthStage: number; // 0-4 (empty, planted, growing, mature, harvest)
  health: number; // 0-100
  daysToHarvest: number;
  yield: number;
  sustainabilityPoints: number;
}

interface FarmPlot {
  id: number;
  crop: Crop | null;
  soilHealth: number;
  waterLevel: number;
  isIrrigated: boolean;
  fertilizerType: 'none' | 'organic' | 'chemical';
  pestUsed: boolean;
  mulched: boolean;
}

interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'planting' | 'harvesting' | 'sustainable' | 'climate';
  progress: number;
  target: number;
  reward: number;
  sustainabilityReward: number;
  completed: boolean;
  timeLimit?: number;
}

interface GameState {
  // Player Stats
  energy: number;
  coins: number;
  experience: number;
  level: number;
  sustainabilityScore: number;
  
  // Time & Season
  day: number;
  season: 'spring' | 'summer' | 'monsoon' | 'winter';
  weather: WeatherCondition;
  
  // Game World
  farmPlots: FarmPlot[];
  climate: ClimateData;
  
  // Player Progress
  quests: Quest[];
  completedQuests: string[];
  achievements: string[];
  
  // Inventory
  inventory: {
    seeds: Record<string, number>;
    tools: Record<string, number>;
    fertilizers: Record<string, number>;
    pesticides: Record<string, number>;
  };
  
  // UI State
  selectedTool: string;
  selectedSeed: string;
  showShop: boolean;
  showQuests: boolean;
}

// Initial State
const initialState: GameState = {
  energy: 100,
  coins: 500,
  experience: 0,
  level: 1,
  sustainabilityScore: 50,
  day: 1,
  season: 'spring',
  weather: { type: 'sunny', intensity: 3, duration: 2 },
  farmPlots: Array(25).fill(null).map((_, i) => ({
    id: i,
    crop: null,
    soilHealth: 70,
    waterLevel: 50,
    isIrrigated: false,
    fertilizerType: 'none',
    pestUsed: false,
    mulched: false,
  })),
  climate: {
    temperature: 28,
    humidity: 65,
    carbonFootprint: 75,
    soilHealth: 70,
    waterLevel: 60,
  },
  quests: [
    {
      id: 'plant_organic',
      title: 'Plant Organic Crops',
      description: 'Plant 3 organic crops to start your sustainable journey',
      type: 'sustainable',
      progress: 0,
      target: 3,
      reward: 100,
      sustainabilityReward: 10,
      completed: false,
    },
    {
      id: 'water_efficient',
      title: 'Water Conservation',
      description: 'Use drip irrigation on 5 plots',
      type: 'sustainable',
      progress: 0,
      target: 5,
      reward: 150,
      sustainabilityReward: 15,
      completed: false,
    },
    {
      id: 'mulch_fields',
      title: 'Mulch Your Fields',
      description: 'Apply mulch to 4 plots to conserve water',
      type: 'sustainable',
      progress: 0,
      target: 4,
      reward: 120,
      sustainabilityReward: 12,
      completed: false,
    },
  ],
  completedQuests: [],
  achievements: [],
  inventory: {
    seeds: {
      'rice_organic': 10,
      'wheat_organic': 8,
      'tomato_organic': 6,
      'rice_conventional': 5,
      'wheat_conventional': 5,
    },
    tools: {
      'basic_plow': 1,
      'irrigation_kit': 0,
      'advanced_tools': 0,
    },
    fertilizers: {
      'compost': 5,
      'chemical_npk': 3,
      'bio_fertilizer': 2,
    },
    pesticides: {
      'neem_oil': 3,
      'chemical_spray': 2,
    },
  },
  selectedTool: 'plow',
  selectedSeed: 'rice_organic',
  showShop: false,
  showQuests: false,
};

// Action Types
type GameAction =
  | { type: 'ADVANCE_DAY' }
  | { type: 'USE_ENERGY'; amount: number }
  | { type: 'GAIN_COINS'; amount: number }
  | { type: 'SPEND_COINS'; amount: number }
  | { type: 'PLANT_CROP'; plotId: number; seedType: string }
  | { type: 'HARVEST_CROP'; plotId: number }
  | { type: 'WATER_PLOT'; plotId: number }
  | { type: 'FERTILIZE_PLOT'; plotId: number; fertilizerType: string }
  | { type: 'APPLY_MULCH'; plotId: number }
  | { type: 'INSTALL_IRRIGATION'; plotId: number }
  | { type: 'COMPLETE_QUEST'; questId: string }
  | { type: 'UPDATE_WEATHER' }
  | { type: 'SELECT_TOOL'; tool: string }
  | { type: 'SELECT_SEED'; seed: string }
  | { type: 'TOGGLE_SHOP' }
  | { type: 'TOGGLE_QUESTS' }
  | { type: 'UPDATE_CLIMATE'; changes: Partial<ClimateData> };

// Reducer
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADVANCE_DAY':
      return {
        ...state,
        day: state.day + 1,
        energy: Math.min(100, state.energy + 20),
        season: getSeason(state.day + 1),
        farmPlots: state.farmPlots.map(plot => ({
          ...plot,
          crop: plot.crop ? {
            ...plot.crop,
            daysToHarvest: Math.max(0, plot.crop.daysToHarvest - 1),
            growthStage: plot.crop.daysToHarvest <= 1 ? 4 : Math.min(4, plot.crop.growthStage + 1),
          } : null,
        })),
      };

    case 'PLANT_CROP':
      const cropData = getCropData(action.seedType);
      return {
        ...state,
        energy: state.energy - 10,
        farmPlots: state.farmPlots.map(plot =>
          plot.id === action.plotId
            ? { ...plot, crop: cropData }
            : plot
        ),
        inventory: {
          ...state.inventory,
          seeds: {
            ...state.inventory.seeds,
            [action.seedType]: (state.inventory.seeds[action.seedType] || 0) - 1,
          },
        },
      };

    case 'HARVEST_CROP':
      const plot = state.farmPlots[action.plotId];
      if (!plot.crop || plot.crop.growthStage < 4) return state;
      
      const coins = plot.crop.yield * (plot.crop.type === 'sustainable' ? 15 : 10);
      const sustainabilityPoints = plot.crop.sustainabilityPoints;
      
      return {
        ...state,
        energy: state.energy - 5,
        coins: state.coins + coins,
        experience: state.experience + 20,
        sustainabilityScore: state.sustainabilityScore + sustainabilityPoints,
        farmPlots: state.farmPlots.map(p =>
          p.id === action.plotId
            ? { ...p, crop: null, soilHealth: p.soilHealth - (plot.crop!.type === 'conventional' ? 5 : 0) }
            : p
        ),
      };

    case 'WATER_PLOT':
      return {
        ...state,
        energy: state.energy - 3,
        farmPlots: state.farmPlots.map(plot =>
          plot.id === action.plotId
            ? { ...plot, waterLevel: Math.min(100, plot.waterLevel + 30) }
            : plot
        ),
      };

    case 'APPLY_MULCH':
      return {
        ...state,
        energy: state.energy - 5,
        sustainabilityScore: state.sustainabilityScore + 2,
        farmPlots: state.farmPlots.map(plot =>
          plot.id === action.plotId
            ? { ...plot, mulched: true, waterLevel: Math.min(100, plot.waterLevel + 10) }
            : plot
        ),
        inventory: {
          ...state.inventory,
          fertilizers: {
            ...state.inventory.fertilizers,
            'compost': (state.inventory.fertilizers.compost || 0) - 1,
          },
        },
      };

    case 'SELECT_TOOL':
      return { ...state, selectedTool: action.tool };

    case 'SELECT_SEED':
      return { ...state, selectedSeed: action.seed };

    case 'TOGGLE_SHOP':
      return { ...state, showShop: !state.showShop };

    case 'UPDATE_CLIMATE':
      return {
        ...state,
        climate: { ...state.climate, ...action.changes },
      };

    default:
      return state;
  }
}

// Helper Functions
function getSeason(day: number): 'spring' | 'summer' | 'monsoon' | 'winter' {
  const seasonDay = day % 120;
  if (seasonDay < 30) return 'spring';
  if (seasonDay < 60) return 'summer';
  if (seasonDay < 90) return 'monsoon';
  return 'winter';
}

function getCropData(seedType: string): Crop {
  const crops: Record<string, Omit<Crop, 'id'>> = {
    'rice_organic': {
      name: 'Organic Rice',
      type: 'sustainable',
      growthStage: 1,
      health: 100,
      daysToHarvest: 8,
      yield: 12,
      sustainabilityPoints: 5,
    },
    'wheat_organic': {
      name: 'Organic Wheat',
      type: 'sustainable',
      growthStage: 1,
      health: 100,
      daysToHarvest: 6,
      yield: 10,
      sustainabilityPoints: 4,
    },
    'tomato_organic': {
      name: 'Organic Tomato',
      type: 'sustainable',
      growthStage: 1,
      health: 100,
      daysToHarvest: 5,
      yield: 8,
      sustainabilityPoints: 6,
    },
    'rice_conventional': {
      name: 'Conventional Rice',
      type: 'conventional',
      growthStage: 1,
      health: 100,
      daysToHarvest: 6,
      yield: 15,
      sustainabilityPoints: -2,
    },
  };

  return {
    id: `${seedType}_${Date.now()}`,
    ...crops[seedType],
  };
}

// Context
const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
} | null>(null);

// Provider Component
export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Auto-advance day every 30 seconds (for demo)
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'ADVANCE_DAY' });
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Quest completion checker
  useEffect(() => {
    state.quests.forEach(quest => {
      if (!quest.completed && quest.progress >= quest.target) {
        dispatch({ type: 'COMPLETE_QUEST', questId: quest.id });
        toast.success(`Quest completed: ${quest.title}!`);
      }
    });
  }, [state.quests]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

// Hook
export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};