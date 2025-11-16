'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getDatabases } from '@/lib/mock-data';
import type { Database, DatabaseStatus } from '@/lib/types';
import { Logo } from '../icons/logo';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

const StatusIndicator = ({ status }: { status: DatabaseStatus }) => {
  const color = {
    UP: 'bg-green-500',
    DOWN: 'bg-red-500',
    UNKNOWN: 'bg-gray-500',
  }[status];
  return <span className={cn('h-2.5 w-2.5 rounded-full', color)} />;
};

export function DashboardSidebar({ isMobile = false }) {
  const pathname = usePathname();
  const databases = getDatabases();

  return (
    <div className={cn("h-full bg-card text-card-foreground border-r", isMobile ? "w-full" : "hidden md:block")}>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-headline">ProactiveDB</span>
          </Link>
        </div>
        <ScrollArea className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <h3 className="px-2 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              All Databases ({databases.length})
            </h3>
            {databases.map((db: Database) => (
              <Link
                key={db.id}
                href={`/dashboard/${db.id}`}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted/50',
                  pathname === `/dashboard/${db.id}` && 'bg-muted text-primary'
                )}
              >
                <div className="flex-1 truncate">{db.name}</div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5" title={`OS: ${db.osStatus}`}>
                        <span className="text-xs">OS</span>
                        <StatusIndicator status={db.osStatus} />
                    </div>
                     <div className="flex items-center gap-1.5" title={`DB: ${db.dbStatus}`}>
                        <span className="text-xs">DB</span>
                        <StatusIndicator status={db.dbStatus} />
                    </div>
                </div>
              </Link>
            ))}
          </nav>
        </ScrollArea>
      </div>
    </div>
  );
}
