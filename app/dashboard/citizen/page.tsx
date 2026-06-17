import { CalendarClock, Clock3, FileUp, ListChecks } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { StatusPill } from "@/components/status-pill";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getBranchName, getServiceName } from "@/lib/demo-data";
import { getCitizenDashboard } from "@/lib/repositories/civicflow-repository";
import { formatMinutes } from "@/lib/utils";

export default async function CitizenDashboardPage() {
  const data = await getCitizenDashboard();
  const activeTicket = data.activeTickets[0];

  return (
    <AppShell
      active="citizen"
      title={`Welcome, ${data.user.displayName}`}
      description="Join a queue remotely, manage appointments, upload supporting documents, and receive live status updates."
    >
      <div className="dashboard-grid">
        <div className="col-span-12 md:col-span-4">
          <StatCard
            label="Active ticket"
            value={activeTicket?.queueNumber ?? "None"}
            detail={activeTicket ? getServiceName(activeTicket.serviceId) : "Join a queue to begin"}
            icon={ListChecks}
          />
        </div>
        <div className="col-span-12 md:col-span-4">
          <StatCard
            label="Current position"
            value={activeTicket ? `#${activeTicket.position}` : "-"}
            detail={activeTicket ? `${formatMinutes(activeTicket.estimatedWaitMinutes)} estimated wait` : "No active queue"}
            icon={Clock3}
          />
        </div>
        <div className="col-span-12 md:col-span-4">
          <StatCard
            label="Upcoming appointments"
            value={data.appointments.length}
            detail="Across all services"
            icon={CalendarClock}
          />
        </div>

        <Card className="col-span-12 lg:col-span-7">
          <CardHeader>
            <CardTitle>Queue management</CardTitle>
            <CardDescription>Remote queue entry with live position and waiting time.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {activeTicket ? (
              <div className="rounded-lg border bg-muted/35 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{getBranchName(activeTicket.branchId)}</p>
                    <p className="mt-1 text-3xl font-semibold tracking-normal">{activeTicket.queueNumber}</p>
                  </div>
                  <StatusPill status={activeTicket.status} />
                </div>
                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Queue progress</span>
                    <span>{Math.max(0, 12 - activeTicket.position)}/12 called</span>
                  </div>
                  <Progress value={Math.min(100, ((12 - activeTicket.position) / 12) * 100)} />
                </div>
              </div>
            ) : null}
            <form className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Branch</Label>
                <Select defaultValue="branch-cape-town">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {data.branches.map((branch) => (
                      <SelectItem key={branch.id} value={branch.id}>
                        {branch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Service</Label>
                <Select defaultValue="smart-id-card">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {data.services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button className="w-full" type="button">
                  Join queue
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-5">
          <CardHeader>
            <CardTitle>Status updates</CardTitle>
            <CardDescription>Push and email notification timeline.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.notifications.map((notification) => (
              <div key={notification.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium">{notification.title}</p>
                  <Badge variant={notification.channel === "push" ? "success" : "secondary"}>{notification.channel}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{notification.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-7">
          <CardHeader>
            <CardTitle>Appointments</CardTitle>
            <CardDescription>Book, reschedule, or cancel public service appointments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>{getServiceName(appointment.serviceId)}</TableCell>
                    <TableCell>{getBranchName(appointment.branchId)}</TableCell>
                    <TableCell>{new Intl.DateTimeFormat("en-ZA", { dateStyle: "medium", timeStyle: "short" }).format(new Date(appointment.dateTime))}</TableCell>
                    <TableCell>
                      <Badge variant={appointment.status === "booked" ? "success" : "warning"}>{appointment.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Reschedule</Button>
                      <Button variant="ghost" size="sm">Cancel</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-5">
          <CardHeader>
            <CardTitle>Documents</CardTitle>
            <CardDescription>Upload PDFs or images for faster counter processing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Label htmlFor="documents" className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-muted/35 p-4 text-center">
              <FileUp className="mb-2 size-6 text-primary" />
              <span className="font-medium">Upload supporting document</span>
              <span className="mt-1 text-sm text-muted-foreground">PDF, JPG, or PNG</span>
              <Input id="documents" type="file" accept="application/pdf,image/*" className="sr-only" />
            </Label>
            <div className="space-y-2">
              {data.documents.map((document) => (
                <div key={document.id} className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                  <span className="truncate">{document.fileName}</span>
                  <Badge variant={document.status === "verified" ? "success" : "warning"}>{document.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
