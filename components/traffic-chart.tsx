"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useEffect, useState } from "react";

import type { TrafficPoint } from "@/lib/types";

export function TrafficChart({ data }: { data: TrafficPoint[] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-72 min-h-72 w-full" />;
  }

  return (
    <div className="h-72 min-h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: -18, right: 8, top: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#dbe2ec" vertical={false} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip
            cursor={{ fill: "rgba(13, 107, 95, 0.08)" }}
            contentStyle={{
              borderRadius: 8,
              border: "1px solid #dbe2ec",
              boxShadow: "0 12px 30px rgba(23, 32, 51, 0.12)",
            }}
          />
          <Bar dataKey="smartId" name="Smart ID" fill="#0d6b5f" radius={[4, 4, 0, 0]} />
          <Bar dataKey="passport" name="Passport" fill="#2f6fb3" radius={[4, 4, 0, 0]} />
          <Bar dataKey="certificates" name="Certificates" fill="#b7791f" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
