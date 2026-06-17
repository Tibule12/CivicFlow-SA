import { NextResponse } from "next/server";

import { createTicket, getStaffDashboard } from "@/lib/repositories/civicflow-repository";

export async function GET() {
  const data = await getStaffDashboard();
  return NextResponse.json({ tickets: data.queue });
}

export async function POST(request: Request) {
  const body = await request.json();
  const ticket = await createTicket(body);

  return NextResponse.json({ ticket }, { status: 201 });
}
