import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';

const allGalleryItems = [
  { id: 'oak-leaf', name: 'Oak', location: 'California, USA', user: 'Alex' },
  { id: 'maple-leaf', name: 'Maple', location: 'Kyoto, Japan', user: 'Yuki' },
  {
    id: 'fern-leaf',
    name: 'Boston Fern',
    location: 'Amazon Rainforest',
    user: 'Maria',
  },
  {
    id: 'ginkgo-leaf',
    name: 'Ginkgo Biloba',
    location: 'Beijing, China',
    user: 'Li',
  },
  {
    id: 'rose-leaf',
    name: 'Wild Rose',
    location: 'English Garden',
    user: 'Jane',
  },
  {
    id: 'pine-leaf',
    name: 'Scots Pine',
    location: 'Scottish Highlands',
    user: 'Angus',
  },
  {
    id: 'eucalyptus-leaf',
    name: 'Eucalyptus',
    location: 'Sydney, Australia',
    user: 'Bruce',
  },
  { id: 'bamboo-leaf', name: 'Bamboo', location: 'Anji, China', user: 'Wei' },
];

export function CommunityGallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {allGalleryItems.map((item, index) => {
        const image = PlaceHolderImages.find((img) => img.id === item.id);
        if (!image) return null;
        return (
          <Card key={index} className="overflow-hidden group">
            <CardHeader className="p-0">
              <div className="relative aspect-4/3">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <h3 className="font-headline text-lg font-semibold">
                {item.name}
              </h3>
              <p className="text-sm text-muted-foreground">{item.location}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <p className="text-xs text-muted-foreground">
                Found by {item.user}
              </p>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
