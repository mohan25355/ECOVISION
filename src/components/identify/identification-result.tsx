import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { IdentifyLeafFromImageOutput } from '@/ai/flows/leaf-identification-from-image';

interface IdentificationResultProps {
  result: IdentifyLeafFromImageOutput;
  imagePreview: string | null;
}

export function IdentificationResult({
  result,
  imagePreview,
}: IdentificationResultProps) {
  const { plantIdentification } = result;
  const confidencePercent = Math.round(plantIdentification.confidence * 100);

  return (
    <Card className="w-full">
      <CardHeader>
        {imagePreview && (
          <div className="relative h-48 w-full rounded-lg overflow-hidden mb-4">
            <Image
              src={imagePreview}
              alt="Identified leaf"
              fill
              className="object-cover"
            />
          </div>
        )}
        <CardTitle className="font-headline text-3xl">
          {plantIdentification.commonName}
        </CardTitle>
        <CardDescription className="italic text-lg">
          {plantIdentification.scientificName}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm font-medium">Confidence</p>
            <p className="text-sm font-bold text-primary">
              {confidencePercent}%
            </p>
          </div>
          <Progress value={confidencePercent} />
        </div>
        <div>
          <p className="text-sm font-medium mb-1">Species</p>
          <Badge variant="secondary">{plantIdentification.species}</Badge>
        </div>
        <div>
          <p className="text-sm font-medium mb-1">Description</p>
          <p className="text-muted-foreground">
            {plantIdentification.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
