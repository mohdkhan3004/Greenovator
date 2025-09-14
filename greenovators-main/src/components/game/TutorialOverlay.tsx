import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  ArrowRight, 
  ArrowLeft,
  Target,
  Droplets,
  Leaf,
  Coins,
  CheckCircle,
  Play
} from 'lucide-react';

interface TutorialStep {
  title: string;
  description: string;
  icon: React.ReactNode;
  tips: string[];
  action?: string;
}

const tutorialSteps: TutorialStep[] = [
  {
    title: 'Welcome to Kerala Farm Fables!',
    description: 'Learn sustainable farming practices through an engaging simulation game. Help combat climate change while growing crops and earning rewards!',
    icon: <BookOpen className="w-8 h-8 text-green-600" />,
    tips: [
      'This is a realistic farming simulation',
      'Your choices impact the environment',
      'Sustainable practices earn more rewards',
      'Learn real-world farming techniques'
    ]
  },
  {
    title: 'Your Farm Grid',
    description: 'You have a 5x5 farm grid where you can plant crops. Each plot has soil health and water levels that affect crop growth.',
    icon: <Target className="w-8 h-8 text-blue-600" />,
    tips: [
      'Click empty plots to plant seeds',
      'Click growing crops to water them',
      'Click mature crops to harvest',
      'Different crops have different growth times'
    ],
    action: 'Try planting your first crop!'
  },
  {
    title: 'Water Management',
    description: 'Water is precious! Monitor your water levels and use sustainable irrigation practices like drip irrigation and mulching.',
    icon: <Droplets className="w-8 h-8 text-cyan-600" />,
    tips: [
      'Crops need regular watering to grow',
      'Mulching helps retain water',
      'Drip irrigation saves 40% water',
      'Rain provides natural irrigation'
    ],
    action: 'Water your crops when needed'
  },
  {
    title: 'Sustainable Farming',
    description: 'Choose organic seeds and natural fertilizers to improve your sustainability score and help fight climate change.',
    icon: <Leaf className="w-8 h-8 text-emerald-600" />,
    tips: [
      'Organic crops give sustainability points',
      'Compost improves soil naturally',
      'Neem oil is eco-friendly pest control',
      'Higher sustainability = better rewards'
    ],
    action: 'Try organic farming methods!'
  },
  {
    title: 'Economics & Rewards',
    description: 'Earn coins by harvesting crops, complete quests for bonuses, and spend wisely in the shop for better equipment.',
    icon: <Coins className="w-8 h-8 text-yellow-600" />,
    tips: [
      'Organic crops sell for higher prices',
      'Complete daily quests for bonuses',
      'Shop for better seeds and tools',
      'Manage your energy and rest when needed'
    ],
    action: 'Check your quests and start earning!'
  },
  {
    title: 'Climate Impact',
    description: 'Track your environmental impact and work towards climate goals. Your farming choices affect carbon footprint and soil health.',
    icon: <CheckCircle className="w-8 h-8 text-purple-600" />,
    tips: [
      'Monitor your carbon footprint',
      'Improve soil health with organic methods',
      'Weather affects your farming',
      'Achieve climate goals for rewards'
    ],
    action: 'Start your sustainable farming journey!'
  }
];

interface TutorialOverlayProps {
  onComplete: () => void;
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const currentTutorial = tutorialSteps[currentStep];
  const progress = ((currentStep + 1) / tutorialSteps.length) * 100;

  return (
    <Dialog open={true} onOpenChange={onComplete}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              {currentTutorial.icon}
              {currentTutorial.title}
            </DialogTitle>
            <Badge variant="secondary">
              {currentStep + 1} of {tutorialSteps.length}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Tutorial Progress</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Content */}
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              {currentTutorial.description}
            </p>

            {/* Tips */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <Play className="w-4 h-4 text-blue-600" />
                Key Tips:
              </h4>
              <ul className="space-y-2">
                {currentTutorial.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action */}
            {currentTutorial.action && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-green-600" />
                  <span className="font-semibold text-sm text-green-700">Try This:</span>
                </div>
                <p className="text-sm text-green-600">{currentTutorial.action}</p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6 border-t">
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </Button>
              
              <Button
                variant="ghost"
                onClick={handleSkip}
                className="text-muted-foreground"
              >
                Skip Tutorial
              </Button>
            </div>

            <Button
              onClick={handleNext}
              className="flex items-center gap-2"
            >
              {currentStep === tutorialSteps.length - 1 ? (
                <>
                  Start Farming
                  <Play className="w-4 h-4" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>

          {/* Quick Navigation Dots */}
          <div className="flex justify-center gap-2 pt-4">
            {tutorialSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`
                  w-2 h-2 rounded-full transition-colors
                  ${index === currentStep 
                    ? 'bg-primary' 
                    : index < currentStep 
                      ? 'bg-green-500' 
                      : 'bg-muted-foreground/30'
                  }
                `}
              />
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};