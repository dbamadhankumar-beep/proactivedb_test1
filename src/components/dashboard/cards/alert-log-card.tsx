import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle } from "lucide-react";
import type { AlertLogError } from "@/lib/types";

export function AlertLogCard({ data }: { data: AlertLogError[] }) {
    return (
        <Card>
            <CardHeader>
                 <div className="flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6 text-yellow-500" />
                    <CardTitle className="font-headline">Alert Log Errors (Last 2 Days)</CardTitle>
                </div>
                <CardDescription>Critical ORA- errors reported in the alert log.</CardDescription>
            </CardHeader>
            <CardContent>
                {data.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[200px]">Timestamp</TableHead>
                                <TableHead>Message</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map((error) => (
                                <TableRow key={error.id}>
                                    <TableCell>{error.timestamp}</TableCell>
                                    <TableCell className="font-mono text-xs">{error.message}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="text-center text-muted-foreground py-8">
                        No ORA- errors found in the last 2 days.
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
