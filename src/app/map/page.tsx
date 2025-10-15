import { AppShell } from '@/components/layout/app-shell';
import { BiodiversityMap } from '@/components/map/biodiversity-map';

export default function MapPage() {
  return (
    <AppShell>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <BiodiversityMap />
      </main>
    </AppShell>
  );
}
