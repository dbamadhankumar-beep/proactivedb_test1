import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Server } from "lucide-react";
import type { OsDrive } from "@/lib/types";
import { cn } from "@/lib/utils";

export function OsStorageCard({ data }: { data: OsDrive[] }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Server className="h-6 w-6" />
                    <CardTitle className="font-headline">OS Drive/Mountpoint Usage</CardTitle>
                </div>
                <CardDescription>Usage details for each drive or mountpoint on the OS.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Mount Point</TableHead>
                            <TableHead className="text-right">Total Size (GB)</TableHead>
                            <TableHead className="text-right">Used (GB)</TableHead>
                            <TableHead className="w-[150px]">Usage</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((drive) => (
                            <TableRow key={drive.mountPoint} className={cn(drive.usedPercent > 90 && "bg-destructive/20 hover:bg-destructive/30")}>
                                <TableCell className="font-medium">{drive.mountPoint}</TableCell>
                                <TableCell className="text-right">{drive.totalSizeGB.toLocaleString()}</TableCell>
                                <TableCell className="text-right">{drive.usedSizeGB.toLocaleString()}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Progress value={drive.usedPercent} className="h-2" />
                                        <span className="text-xs text-muted-foreground w-12 text-right">{drive.usedPercent.toFixed(1)}%</span>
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
