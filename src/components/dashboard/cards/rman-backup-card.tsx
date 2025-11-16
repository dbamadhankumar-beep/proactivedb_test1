import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";
import type { RmanBackup, RmanBackupStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const StatusBadge = ({ status }: { status: RmanBackupStatus }) => {
  const variant = {
    'COMPLETED': 'default',
    'COMPLETED WITH WARNINGS': 'secondary',
    'FAILED': 'destructive',
    'RUNNING': 'outline',
  }[status] as 'default' | 'destructive' | 'secondary' | 'outline';

  const color = {
    'COMPLETED': 'bg-green-500',
    'COMPLETED WITH WARNINGS': 'bg-yellow-500',
    'FAILED': 'bg-red-500',
    'RUNNING': 'bg-blue-500',
  }[status];

  return (
    <Badge variant={variant} className="flex items-center gap-2">
       <span className={cn('h-2 w-2 rounded-full', color)} />
       {status}
    </Badge>
  );
};


export function RmanBackupCard({ data }: { data: RmanBackup[] }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <ShieldCheck className="h-6 w-6" />
                    <CardTitle className="font-headline">RMAN Backup Status (Last 7 Days)</CardTitle>
                </div>
                <CardDescription>Verification of database backup completion and status.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Type</TableHead>
                            <TableHead>Start Time</TableHead>
                            <TableHead>End Time</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((backup) => (
                            <TableRow key={backup.id}>
                                <TableCell className="font-medium">{backup.backupType}</TableCell>
                                <TableCell>{backup.startTime}</TableCell>
                                <TableCell>{backup.endTime}</TableCell>
                                <TableCell><StatusBadge status={backup.status} /></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
