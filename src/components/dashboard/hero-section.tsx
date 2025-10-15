import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Sprout } from 'lucide-react';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="relative rounded-lg overflow-hidden h-80 flex items-center justify-center text-center p-8 bg-card shadow-md">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
      <div className="relative z-10 text-white max-w-2xl">
        <h2 className="font-headline text-4xl md:text-5xl font-bold">
          Discover the World Around You
        </h2>
        <p className="mt-4 text-lg text-slate-200">
          Snap a leaf, unlock its secrets. Identify plants, learn their
          stories, and contribute to global biodiversity data.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
        >
          <Link href="/identify">
            <Sprout className="mr-2" />
            Identify a Leaf
          </Link>
        </Button>
      </div>
    </div>
  );
}
