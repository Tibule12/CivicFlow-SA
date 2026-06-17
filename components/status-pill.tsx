import type { TicketStatus } from "@/lib/types";

import { Badge } from "@/components/ui/badge";

const labels: Record<TicketStatus, string> = {
  waiting: "Waiting",
  arrived: "Arrived",
  "being-served": "Being served",
  completed: "Completed",
  "no-show": "No show",
  transferred: "Transferred",
};

export function StatusPill({ status }: { status: TicketStatus }) {
  if (status === "completed") {
    return <Badge variant="success">{labels[status]}</Badge>;
  }

  if (status === "no-show") {
    return <Badge variant="destructive">{labels[status]}</Badge>;
  }

  if (status === "being-served" || status === "arrived") {
    return <Badge variant="warning">{labels[status]}</Badge>;
  }

  return <Badge variant="secondary">{labels[status]}</Badge>;
}
