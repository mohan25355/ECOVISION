import { AppShell } from '@/components/layout/app-shell';
import { CommunityGallery } from '@/components/community/community-gallery';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function CommunityPage() {
  return (
    <AppShell>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-3xl">
              Community Discoveries
            </CardTitle>
            <CardDescription>
              Explore recent plant identifications shared by the EcoVision
              community.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CommunityGallery />
          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
