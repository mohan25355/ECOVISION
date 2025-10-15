import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const communityFinds = [
  { id: 'oak-leaf', name: 'Oak' },
  { id: 'maple-leaf', name: 'Maple' },
  { id: 'fern-leaf', name: 'Fern' },
  { id: 'ginkgo-leaf', name: 'Ginkgo' },
];

export function CommunityPreview() {
  const images = communityFinds
    .map((find) => PlaceHolderImages.find((img) => img.id === find.id))
    .filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map(
          (image, index) =>
            image && (
              <div
                key={index}
                className="relative aspect-square rounded-md overflow-hidden group shadow-sm"
              >
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end p-2">
                  <p className="text-white font-semibold text-sm">
                    {communityFinds[index].name}
                  </p>
                </div>
              </div>
            )
        )}
      </div>
      <Button asChild variant="link" className="text-accent-foreground p-0">
        <Link href="/community">View All Discoveries &rarr;</Link>
      </Button>
    </div>
  );
}
