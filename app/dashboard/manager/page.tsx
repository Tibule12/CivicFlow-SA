import { Activity, Clock3, LineChart, ListOrdered, UsersRound } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { TrafficChart } from "@/components/traffic-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getManagerDashboard } from "@/lib/repositories/civicflow-repository";
import { formatMinutes, percentage } from "@/lib/utils";

export default async function ManagerDashboardPage() {
  const data = await getManagerDashboard();

  return (
    <AppShell
      active="manager"
      title="Branch manager dashboard"
      description="Monitor throughput, waiting times, no-shows, service completion, staffing, and branch service configuration."
    >
      <div className="dashboard-grid">
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="People served today" value={data.metrics.peopleServedToday} detail={data.branch.name} icon={UsersRound} />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="Average wait" value={formatMinutes(data.metrics.averageWaitMinutes)} detail="Across active services" icon={Clock3} />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="No-show rate" value={percentage(data.metrics.noShowRate)} detail="Today" icon={Activity} />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="Queue length" value={data.metrics.queueLength} detail={`${percentage(data.metrics.serviceCompletionRate)} completion`} icon={ListOrdered} />
        </div>

        <Card className="col-span-12 lg:col-span-8">
          <CardHeader>
            <CardTitle>Traffic analytics</CardTitle>
            <CardDescription>Hourly, daily, and weekly demand by service category.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="hourly">
              <TabsList>
                <TabsTrigger value="hourly">Hourly</TabsTrigger>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
              </TabsList>
              <TabsContent value="hourly">
                <TrafficChart data={data.traffic.hourly} />
              </TabsContent>
              <TabsContent value="daily">
                <TrafficChart data={data.traffic.daily} />
              </TabsContent>
              <TabsContent value="weekly">
                <TrafficChart data={data.traffic.weekly} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-4">
          <CardHeader>
            <CardTitle>Performance metrics</CardTitle>
            <CardDescription>Operational signals for {data.branch.name}.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ["Service completion", percentage(data.metrics.serviceCompletionRate)],
              ["No-show rate", percentage(data.metrics.noShowRate)],
              ["Queue pause state", data.branch.isQueuePaused ? "Paused" : "Running"],
              ["Opening hours", data.branch.openingHours],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-6">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Manage staff</CardTitle>
              <CardDescription>Branch staff allocation and availability.</CardDescription>
            </div>
            <Button size="sm">Add staff</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.staff.map((staff) => (
                  <TableRow key={staff.id}>
                    <TableCell className="font-medium">{staff.name}</TableCell>
                    <TableCell>{staff.role}</TableCell>
                    <TableCell>
                      <Badge variant={staff.status === "Serving" ? "warning" : staff.status === "Available" ? "success" : "secondary"}>
                        {staff.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-6">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Manage service types</CardTitle>
              <CardDescription>Service availability and expected handling times.</CardDescription>
            </div>
            <Button size="sm">
              <LineChart />
              Metrics
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.services.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell className="font-medium">{service.name}</TableCell>
                    <TableCell>{service.durationMinutes} min</TableCell>
                    <TableCell>
                      <Badge variant={service.isActive ? "success" : "secondary"}>{service.isActive ? "Active" : "Disabled"}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
