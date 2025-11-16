import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, MemoryStick, Users, Clock, Monitor } from "lucide-react";
import type { Database } from "@/lib/types";

const MetricCard = ({ title, value, icon: Icon }: { title: string, value: string | number, icon: React.ElementType }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
)

export function OverviewMetrics({ db }: { db: Database }) {
    return (
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-5">
            <MetricCard title="CPU Usage" value={`${db.cpuUsage}%`} icon={Cpu} />
            <MetricCard title="Memory Usage" value={`${db.memoryUsage}%`} icon={MemoryStick} />
            <MetricCard title="Active Sessions" value={db.activeSessions} icon={Users} />
            <MetricCard title="DB Uptime" value={db.dbUptime} icon={Clock} />
            <MetricCard title="OS Platform" value={db.os} icon={Monitor} />
        </div>
    );
}
