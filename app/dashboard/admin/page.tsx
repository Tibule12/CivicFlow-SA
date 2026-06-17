import { BellRing, Building2, CalendarCheck, ShieldCheck } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getAdminDashboard } from "@/lib/repositories/civicflow-repository";
import { percentage } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const data = await getAdminDashboard();

  return (
    <AppShell
      active="admin"
      title="System administration"
      description="Manage branches, users, permissions, and system-wide analytics from a single operational console."
    >
      <div className="dashboard-grid">
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="Active branches" value={data.metrics.activeBranches} detail={`${data.branches.length} configured`} icon={Building2} />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="National queue" value={data.metrics.nationalQueueLength} detail="Citizens currently waiting" icon={ShieldCheck} />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="Appointments today" value={data.metrics.appointmentsToday} detail="Booked and rescheduled" icon={CalendarCheck} />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <StatCard label="Notification delivery" value={percentage(data.metrics.notificationDeliveryRate)} detail="Push and email" icon={BellRing} />
        </div>

        <Card className="col-span-12 lg:col-span-7">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Manage branches</CardTitle>
              <CardDescription>Public service offices onboarded to CivicFlow SA.</CardDescription>
            </div>
            <Button size="sm">Add branch</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Branch</TableHead>
                  <TableHead>Province</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.branches.map((branch) => (
                  <TableRow key={branch.id}>
                    <TableCell className="font-medium">{branch.name}</TableCell>
                    <TableCell>{branch.province}</TableCell>
                    <TableCell>{branch.openingHours}</TableCell>
                    <TableCell>
                      <Badge variant={branch.isQueuePaused ? "warning" : "success"}>{branch.isQueuePaused ? "Paused" : "Running"}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-5">
          <CardHeader>
            <CardTitle>System-wide analytics</CardTitle>
            <CardDescription>Current national operating picture.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              ["Queue load", `${data.metrics.nationalQueueLength} waiting`],
              ["Branch availability", `${data.metrics.activeBranches}/${data.branches.length} running`],
              ["Appointment volume", `${data.metrics.appointmentsToday} today`],
              ["Notification health", percentage(data.metrics.notificationDeliveryRate)],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-7">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Manage users</CardTitle>
              <CardDescription>Role assignments for citizens, staff, managers, and administrators.</CardDescription>
            </div>
            <Button size="sm">Invite user</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.displayName}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{user.role}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-5">
          <CardHeader>
            <CardTitle>Manage permissions</CardTitle>
            <CardDescription>Role-based access boundaries for the MVP.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.permissions.map((permission) => (
              <div key={permission.role} className="rounded-lg border p-3">
                <Badge variant="outline">{permission.role}</Badge>
                <p className="mt-2 text-sm text-muted-foreground">{permission.access}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
