import { getDatabases } from '@/lib/mock-data';
import { DatabaseCard } from '@/components/dashboard/database-card';

export default function DashboardOverviewPage() {
  const databases = getDatabases();

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Databases Overview</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
        {databases.map((db) => (
          <DatabaseCard key={db.id} db={db} />
        ))}
      </div>
    </>
  );
}
