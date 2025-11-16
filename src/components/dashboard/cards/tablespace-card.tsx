'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { HardDrive } from "lucide-react";
import type { Tablespace } from "@/lib/types";
import { getDatabaseDetails } from "@/lib/mock-data";

export function TablespaceCard({ dbId, initialData }: { dbId: string, initialData: Tablespace[]}) {
    const [data, setData] = useState(initialData);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const details = getDatabaseDetails(dbId);
            if (details) {
                setData(details.tablespaces);
            }
        }, 15000); // Refresh every 15 seconds

        return () => clearInterval(intervalId);
    }, [dbId]);

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <HardDrive className="h-6 w-6" />
                    <CardTitle className="font-headline">Tablespace Usage</CardTitle>
                </div>
                <CardDescription>Displaying tablespace usage, ordered by percentage used.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Tablespace</TableHead>
                            <TableHead className="text-right">Total Size (MB)</TableHead>
                            <TableHead className="text-right">Used (MB)</TableHead>
                            <TableHead className="w-[150px]">Usage</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((ts) => (
                            <TableRow key={ts.name}>
                                <TableCell className="font-medium">{ts.name}</TableCell>
                                <TableCell className="text-right">{ts.totalSizeMB.toLocaleString()}</TableCell>
                                <TableCell className="text-right">{ts.usedSizeMB.toLocaleString()}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Progress value={ts.usedPercent} className="h-2" />
                                        <span className="text-xs text-muted-foreground w-12 text-right">{ts.usedPercent.toFixed(1)}%</span>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
