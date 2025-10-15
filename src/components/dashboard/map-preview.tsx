import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function MapPreview() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-preview');

  return (
    <div className="space-y-4">
      {mapImage && (
        <div className="relative aspect-video rounded-md overflow-hidden group shadow-sm">
          <Image
            src={mapImage.imageUrl}
            alt={mapImage.description}
            data-ai-hint={mapImage.imageHint}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      )}
      <p className="text-muted-foreground text-sm">
        Explore a live map of plant sightings from the EcoVision community
        around the globe.
      </p>
      <Button asChild variant="link" className="text-accent-foreground p-0">
        <Link href="/map">Explore the Map &rarr;</Link>
      </Button>
    </div>
  );
}
