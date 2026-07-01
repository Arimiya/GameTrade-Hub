import { NextResponse } from "next/server";
import { z } from "zod";

const disputeSchema = z.object({
  orderId: z.string(),
  openedById: z.string(),
  reason: z.string().min(5),
  evidenceNote: z.string().min(10)
});

export async function POST(request: Request) {
  const body = disputeSchema.parse(await request.json());
  return NextResponse.json({
    message: "Dispute opened. Escrow release must remain paused until admin review.",
    status: "OPEN",
    dispute: body
  }, { status: 201 });
}
