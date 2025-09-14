import React, { useState, useEffect, useCallback } from 'react';
import { GameProvider } from '@/components/game/GameContext';
import { GameHeader } from '@/components/game/GameHeader';
import { FarmGrid } from '@/components/game/FarmGrid';
import { QuestPanel } from '@/components/game/QuestPanel';
import { WeatherPanel } from '@/components/game/WeatherPanel';
import { InventoryPanel } from '@/components/game/InventoryPanel';
import { ShopModal } from '@/components/game/ShopModal';
import { ClimateTracker } from '@/components/game/ClimateTracker';
import { FarmerCharacter } from '@/components/game/FarmerCharacter';
import { TutorialOverlay } from '@/components/game/TutorialOverlay';

const Index = () => {
  const [showTutorial, setShowTutorial] = useState(true);

  return (
    <GameProvider>
      <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-100 dark:from-slate-900 dark:to-green-900">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          {/* Game Header */}
          <GameHeader />
          
          {/* Weather & Climate Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <WeatherPanel />
            </div>
            <div className="lg:col-span-1">
              <ClimateTracker />
            </div>
          </div>

          {/* Main Game Area */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Left Sidebar - Quests & Character */}
            <div className="xl:col-span-1 space-y-6">
              <FarmerCharacter />
              <QuestPanel />
            </div>

            {/* Main Farm Area */}
            <div className="xl:col-span-2">
              <FarmGrid />
            </div>

            {/* Right Sidebar - Inventory & Tools */}
            <div className="xl:col-span-1">
              <InventoryPanel />
            </div>
          </div>

          {/* Tutorial Overlay */}
          {showTutorial && (
            <TutorialOverlay onComplete={() => setShowTutorial(false)} />
          )}

          {/* Shop Modal */}
          <ShopModal />
        </div>
      </div>
    </GameProvider>
  );
};

export default Index;