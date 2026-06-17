import { NextResponse } from "next/server";

import { getCitizenDashboard } from "@/lib/repositories/civicflow-repository";

export async function GET() {
  const data = await getCitizenDashboard();
  return NextResponse.json({ appointments: data.appointments });
}

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json(
    {
      appointment: {
        id: `appt-${Date.now()}`,
        status: "booked",
        ...body,
      },
    },
    { status: 201 },
  );
}
