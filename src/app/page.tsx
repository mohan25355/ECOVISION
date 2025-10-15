import { AppShell } from '@/components/layout/app-shell';
import { HeroSection } from '@/components/dashboard/hero-section';
import { CommunityPreview } from '@/components/dashboard/community-preview';
import { MapPreview } from '@/components/dashboard/map-preview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <AppShell>
      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8">
        <HeroSection />
        <Separator />
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Community Discoveries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CommunityPreview />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Biodiversity Hotspots
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MapPreview />
            </CardContent>
          </Card>
        </div>
      </main>
    </AppShell>
  );
}
