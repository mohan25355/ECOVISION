'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Leaf } from 'lucide-react';

const hotspots = [
  { name: 'Amazon Rainforest', x: '35%', y: '60%' },
  { name: 'Congo Basin', x: '53%', y: '55%' },
  { name: 'Southeast Asia', x: '80%', y: '58%' },
  { name: 'California Floristic Province', x: '15%', y: '40%' },
  { name: 'Madagascar', x: '63%', y: '70%' },
];

export function BiodiversityMap() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-preview');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">
          Global Biodiversity Map
        </CardTitle>
        <CardDescription>
          Explore plant species distribution and biodiversity hotspots based on
          community data.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted">
          {mapImage && (
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              data-ai-hint={mapImage.imageHint}
              fill
              className="object-cover opacity-70"
            />
          )}
          {hotspots.map((spot) => (
            <div
              key={spot.name}
              className="absolute group"
              style={{ left: spot.x, top: spot.y }}
            >
              <div className="relative">
                <Leaf className="text-primary h-6 w-6 animate-pulse" />
                <div className="absolute h-6 w-6 rounded-full bg-primary/30 animate-ping -z-10 top-0 left-0"></div>
              </div>
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-card text-card-foreground px-2 py-1 rounded-md text-sm shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {spot.name}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
