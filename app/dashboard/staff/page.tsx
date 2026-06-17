import { ArrowRightLeft, Pause, Play, UserCheck } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { StatusPill } from "@/components/status-pill";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { getServiceName } from "@/lib/demo-data";
import { getStaffDashboard } from "@/lib/repositories/civicflow-repository";
import { formatMinutes } from "@/lib/utils";

export default async function StaffDashboardPage() {
  const data = await getStaffDashboard();
  const nextCitizen = data.queue.find((ticket) => ticket.status === "arrived") ?? data.queue[0];

  return (
    <AppShell
      active="staff"
      title="Staff queue operations"
      description="Call citizens, update service states, transfer tickets, review documents, and keep branch notes in one place."
    >
      <div className="dashboard-grid">
        <Card className="col-span-12 lg:col-span-4">
          <CardHeader>
            <CardTitle>Next citizen</CardTitle>
            <CardDescription>{data.branch.name}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-muted/35 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">{nextCitizen.citizenName}</p>
                  <p className="mt-1 text-3xl font-semibold tracking-normal">{nextCitizen.queueNumber}</p>
                  <p className="mt-1 text-sm">{getServiceName(nextCitizen.serviceId)}</p>
                </div>
                <StatusPill status={nextCitizen.status} />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Position #{nextCitizen.position} · {formatMinutes(nextCitizen.estimatedWaitMinutes)} wait
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button>
                <UserCheck />
                Call next
              </Button>
              <Button variant="outline">Arrived</Button>
              <Button variant="outline">Being served</Button>
              <Button variant="outline">Completed</Button>
              <Button variant="destructive">No show</Button>
              <Button variant="secondary">
                <ArrowRightLeft />
                Transfer
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-8">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Today&apos;s queue</CardTitle>
              <CardDescription>Live operational queue for the active branch.</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Pause />
                Pause
              </Button>
              <Button variant="outline" size="sm">
                <Play />
                Resume
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket</TableHead>
                  <TableHead>Citizen</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Wait</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Transfer</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.queue.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.queueNumber}</TableCell>
                    <TableCell>{ticket.citizenName}</TableCell>
                    <TableCell>{getServiceName(ticket.serviceId)}</TableCell>
                    <TableCell>{formatMinutes(ticket.estimatedWaitMinutes)}</TableCell>
                    <TableCell>
                      <StatusPill status={ticket.status} />
                    </TableCell>
                    <TableCell>
                      <Select defaultValue={ticket.serviceId}>
                        <SelectTrigger className="h-9 min-w-40">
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
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-5">
          <CardHeader>
            <CardTitle>Citizen documents</CardTitle>
            <CardDescription>Uploaded documents linked to active tickets and appointments.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {data.documents.map((document) => (
              <div key={document.id} className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                <span className="truncate">{document.fileName}</span>
                <Badge variant={document.status === "verified" ? "success" : "warning"}>{document.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="col-span-12 lg:col-span-7">
          <CardHeader>
            <CardTitle>Staff notes</CardTitle>
            <CardDescription>Capture context before, during, or after service.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea placeholder="Add a note for the selected citizen..." />
            <div className="flex justify-end">
              <Button>Save note</Button>
            </div>
            {data.staffNotes.map((note) => (
              <div key={note.id} className="rounded-lg border bg-muted/35 p-3 text-sm">
                <p>{note.note}</p>
                <p className="mt-2 text-xs text-muted-foreground">Ticket {note.ticketId}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
