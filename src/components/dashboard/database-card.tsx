import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Database, DatabaseStatus } from '@/lib/types';
import { ArrowRight, Cpu, Database as DatabaseIcon, MemoryStick } from 'lucide-react';
import { cn } from '@/lib/utils';

const StatusBadge = ({ status }: { status: DatabaseStatus }) => {
  const variant = {
    UP: 'default',
    DOWN: 'destructive',
    UNKNOWN: 'secondary',
  }[status] as 'default' | 'destructive' | 'secondary';

  const color = {
    UP: 'bg-green-500',
    DOWN: 'bg-red-500',
    UNKNOWN: 'bg-gray-500',
  }[status];

  return (
    <Badge variant={variant} className="flex items-center gap-2">
       <span className={cn('h-2 w-2 rounded-full', color)} />
      {status}
    </Badge>
  );
};


export function DatabaseCard({ db }: { db: Database }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="font-headline text-lg">{db.name}</CardTitle>
          <Badge variant="outline">{db.os}</Badge>
        </div>
        <CardDescription>{db.version} {db.isEnterprise && '(Enterprise)'}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="font-medium">OS Status</span>
            <StatusBadge status={db.osStatus} />
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="font-medium">DB Status</span>
            <StatusBadge status={db.dbStatus} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Cpu className="h-4 w-4" />
                <span>CPU</span>
              </div>
              <span>{db.cpuUsage}%</span>
            </div>
            <Progress value={db.cpuUsage} aria-label={`${db.cpuUsage}% CPU usage`} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MemoryStick className="h-4 w-4" />
                <span>Memory</span>
              </div>
              <span>{db.memoryUsage}%</span>
            </div>
            <Progress value={db.memoryUsage} aria-label={`${db.memoryUsage}% Memory usage`} />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/dashboard/${db.id}`} className="w-full">
          <Button variant="outline" className="w-full">
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
