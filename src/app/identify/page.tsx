import { AppShell } from '@/components/layout/app-shell';
import { LeafIdentifier } from '@/components/identify/leaf-identifier';

export default function IdentifyPage() {
  return (
    <AppShell>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <LeafIdentifier />
      </main>
    </AppShell>
  );
}
