import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Clock, ChevronsRight } from "lucide-react";
import type { StandbyInfo } from "@/lib/types";

const InfoRow = ({ label, value }: { label: string, value: string | number }) => (
    <div className="flex justify-between items-center text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}</span>
    </div>
);

export function StandbyInfoCard({ data }: { data: StandbyInfo }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Copy className="h-6 w-6" />
                    <CardTitle className="font-headline">Standby Database Status</CardTitle>
                </div>
                <CardDescription>Details of the physical standby database and replication.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                    <InfoRow label="Status" value={data.status} />
                    {data.syncStatus === 'LAGGING' && <Badge variant="destructive">LAGGING</Badge>}
                </div>
                <InfoRow label="Open Mode" value={data.openMode} />
                <InfoRow label="Sequence Applying" value={data.sequenceApplying.toLocaleString()} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t mt-4">
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> Transport Lag</span>
                        <span className="font-mono text-lg">{data.transportLag}</span>
                    </div>
                     <div className="flex flex-col items-center gap-1">
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> Apply Lag</span>
                        <span className="font-mono text-lg">{data.applyLag}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><ChevronsRight className="h-3 w-3" /> Apply Rate</span>
                         <span className="font-mono text-lg">{data.applyRateKBs.toFixed(2)} KB/s</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
