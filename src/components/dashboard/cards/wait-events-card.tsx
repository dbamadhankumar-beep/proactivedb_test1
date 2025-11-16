'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Hourglass } from "lucide-react";
import type { WaitEvent } from "@/lib/types";
import { getDatabaseDetails } from "@/lib/mock-data";

export function WaitEventsCard({ dbId, initialData }: { dbId: string, initialData: WaitEvent[] }) {
    const [data, setData] = useState(initialData);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const details = getDatabaseDetails(dbId);
            if (details) {
                setData(details.topWaitEvents);
            }
        }, 5000); // Refresh every 5 seconds

        return () => clearInterval(intervalId);
    }, [dbId]);

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Hourglass className="h-6 w-6" />
                    <CardTitle className="font-headline">Top Wait Events</CardTitle>
                </div>
                <CardDescription>Real-time view of database wait events.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Event</TableHead>
                            <TableHead className="text-right">Waits</TableHead>
                            <TableHead className="text-right">Time Waited (s)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.slice(0, 5).map((event) => (
                            <TableRow key={event.event}>
                                <TableCell className="font-medium">{event.event}</TableCell>
                                <TableCell className="text-right">{event.waits.toLocaleString()}</TableCell>
                                <TableCell className="text-right">{event.timeWaited.toFixed(2)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
