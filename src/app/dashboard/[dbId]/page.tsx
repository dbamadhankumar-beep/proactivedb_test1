import { notFound } from 'next/navigation';
import { getDatabaseDetails, getDatabases } from '@/lib/mock-data';
import { OverviewMetrics } from '@/components/dashboard/overview-metrics';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TablespaceCard } from '@/components/dashboard/cards/tablespace-card';
import { RmanBackupCard } from '@/components/dashboard/cards/rman-backup-card';
import { AlertLogCard } from '@/components/dashboard/cards/alert-log-card';
import { OsStorageCard } from '@/components/dashboard/cards/os-storage-card';
import { WaitEventsCard } from '@/components/dashboard/cards/wait-events-card';
import { ActiveSessionsCard } from '@/components/dashboard/cards/active-sessions-card';
import { StandbyInfoCard } from '@/components/dashboard/cards/standby-info-card';
import { PerformanceHistoryCard } from '@/components/dashboard/cards/performance-history-card';
import { ScrollArea } from '@/components/ui/scroll-area';

export async function generateStaticParams() {
  const databases = getDatabases();
  return databases.map((db) => ({
    dbId: db.id,
  }));
}

export default function DatabaseDetailPage({ params }: { params: { dbId: string } }) {
  const dbDetails = getDatabaseDetails(params.dbId);

  if (!dbDetails) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-headline md:text-3xl">{dbDetails.name}</h1>
        <p className="text-muted-foreground">Detailed dashboard for {dbDetails.name}</p>
      </div>
      <OverviewMetrics db={dbDetails} />

      <Tabs defaultValue="performance">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="health">Health & Logs</TabsTrigger>
          <TabsTrigger value="storage">Storage</TabsTrigger>
          <TabsTrigger value="standby" disabled={!dbDetails.isStandby}>Standby</TabsTrigger>
        </TabsList>
        <TabsContent value="performance" className="mt-4 space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                <WaitEventsCard dbId={params.dbId} initialData={dbDetails.topWaitEvents} />
                <ActiveSessionsCard dbId={params.dbId} initialData={dbDetails.activeSessionsList} />
            </div>
            <PerformanceHistoryCard dbId={params.dbId} initialData={dbDetails.performanceHistory} />
        </TabsContent>
        <TabsContent value="health" className="mt-4 space-y-4">
            <RmanBackupCard data={dbDetails.rmanBackups} />
            <AlertLogCard data={dbDetails.alertLogErrors} />
        </TabsContent>
        <TabsContent value="storage" className="mt-4 space-y-4">
            <TablespaceCard dbId={params.dbId} initialData={dbDetails.tablespaces} />
            <OsStorageCard data={dbDetails.osDrives} />
        </TabsContent>
        <TabsContent value="standby" className="mt-4">
            {dbDetails.standbyInfo && <StandbyInfoCard data={dbDetails.standbyInfo} />}
        </TabsContent>
      </Tabs>
    </div>
  );
}
