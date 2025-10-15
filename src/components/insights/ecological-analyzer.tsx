'use client';

import { useState } from 'react';
import {
  getEcologicalInsights,
  EcologicalInsightsOutput,
} from '@/ai/flows/ecological-insights-from-plant-data';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BrainCircuit, Loader2 } from 'lucide-react';

const samplePlantData = `- Quercus robur (Common Oak), found in a temperate forest in England, alongside Ilex aquifolium (Holly) and Hedera helix (Ivy). Soil is moist and loamy.
- Acer saccharum (Sugar Maple), dominant in a deciduous forest in Vermont, USA. Growing with Fagus grandifolia (American Beech) and Betula alleghaniensis (Yellow Birch).
- Adansonia digitata (Baobab), located in a dry savannah in Madagascar. Few other species nearby, soil is sandy.
- Selaginella lepidophylla (Resurrection Plant), observed in the Chihuahuan Desert, Mexico. Growing on rocky outcrops.`;

export function EcologicalAnalyzer() {
  const [insights, setInsights] = useState<EcologicalInsightsOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    setIsLoading(true);
    setInsights(null);
    try {
      const result = await getEcologicalInsights({ plantData: samplePlantData });
      setInsights(result);
    } catch (error) {
      console.error('Error getting ecological insights:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description:
          'There was an error generating the ecological insights. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">
          AI-Powered Ecological Analytics
        </CardTitle>
        <CardDescription>
          Generate ecological insights based on a sample of plant data collected
          across different biomes.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-2">Sample Data</h3>
          <pre className="p-4 bg-muted/50 rounded-md text-sm text-muted-foreground whitespace-pre-wrap font-body">
            {samplePlantData}
          </pre>
        </div>
        <Button onClick={handleAnalyze} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <BrainCircuit className="mr-2 h-4 w-4" />
          )}
          Analyze Ecosystem Data
        </Button>

        {isLoading && (
          <div className="space-y-4 animate-pulse pt-6 border-t">
            <div className="h-6 w-1/4 bg-muted rounded"></div>
            <div className="h-4 w-full bg-muted rounded"></div>
            <div className="h-4 w-full bg-muted rounded"></div>
            <div className="h-4 w-3/4 bg-muted rounded"></div>
          </div>
        )}

        {insights && (
          <div className="space-y-4 pt-6 border-t">
            <h3 className="font-headline text-2xl">Ecological Insights</h3>
            <div className="space-y-4 text-foreground">
              <p className="leading-relaxed">{insights.ecologicalInsights}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
