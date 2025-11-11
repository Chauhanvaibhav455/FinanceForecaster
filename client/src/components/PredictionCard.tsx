import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Sparkles } from 'lucide-react';
import { getMockPrediction } from '@/utils/mockData';

export default function PredictionCard() {
  const [prediction, setPrediction] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = () => {
    setIsLoading(true);
    console.log('Predict button clicked - generating mock prediction');
    
    setTimeout(() => {
      const result = getMockPrediction();
      setPrediction(result);
      setIsLoading(false);
      console.log('Prediction generated:', result);
    }, 800);
  };

  return (
    <Card data-testid="card-prediction">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Future Balance Prediction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!prediction ? (
          <div className="text-center py-6">
            <p className="text-muted-foreground mb-4">
              Get an AI-powered prediction of your future balance
            </p>
            <Button 
              onClick={handlePredict}
              disabled={isLoading}
              data-testid="button-predict"
            >
              {isLoading ? 'Analyzing...' : 'Predict Future Balance'}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Current Balance</p>
                <p className="text-2xl font-bold" data-testid="text-current-balance">
                  ${prediction.currentBalance}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Predicted Balance</p>
                <div className="flex items-center gap-2">
                  <p className={`text-2xl font-bold ${prediction.trend === 'up' ? 'text-primary' : 'text-destructive'}`} data-testid="text-predicted-balance">
                    ${prediction.predictedBalance}
                  </p>
                  {prediction.trend === 'up' ? (
                    <TrendingUp className="w-5 h-5 text-primary" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-destructive" />
                  )}
                </div>
              </div>
            </div>
            
            <div className="bg-muted/50 rounded-md p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Timeframe</span>
                <span className="font-medium">{prediction.timeframe}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Confidence</span>
                <span className="font-medium">{prediction.confidence}%</span>
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground text-center">
              This is a mock prediction. Real AI/ML integration coming soon.
            </p>
            
            <Button 
              variant="outline" 
              onClick={handlePredict}
              className="w-full"
              data-testid="button-repredict"
            >
              Generate New Prediction
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
