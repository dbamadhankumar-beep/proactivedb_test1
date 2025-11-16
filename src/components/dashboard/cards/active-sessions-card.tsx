'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users } from "lucide-react";
import type { ActiveSession } from "@/lib/types";
import { getDatabaseDetails } from "@/lib/mock-data";

export function ActiveSessionsCard({ dbId, initialData }: { dbId: string, initialData: ActiveSession[]}) {
    const [data, setData] = useState(initialData);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const details = getDatabaseDetails(dbId);
            if (details) {
                setData(details.activeSessionsList);
            }
        }, 5000); // Refresh every 5 seconds

        return () => clearInterval(intervalId);
    }, [dbId]);

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Users className="h-6 w-6" />
                    <CardTitle className="font-headline">Active Sessions</CardTitle>
                </div>
                <CardDescription>Currently active sessions in the database.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>SID</TableHead>
                            <TableHead>Username</TableHead>
                            <TableHead>Program</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                         {data.slice(0, 5).map((session) => (
                            <TableRow key={session.sid}>
                                <TableCell>{session.sid}</TableCell>
                                <TableCell>{session.username}</TableCell>
                                <TableCell className="truncate">{session.program}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
