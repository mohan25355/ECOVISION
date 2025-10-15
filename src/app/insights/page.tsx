import { AppShell } from '@/components/layout/app-shell';
import { EcologicalAnalyzer } from '@/components/insights/ecological-analyzer';

export default function InsightsPage() {
  return (
    <AppShell>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <EcologicalAnalyzer />
      </main>
    </AppShell>
  );
}
