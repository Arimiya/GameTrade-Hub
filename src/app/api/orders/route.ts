import { NextResponse } from "next/server";
import { z } from "zod";
import { calculateCommission } from "@/lib/commission";

const orderSchema = z.object({
  listingId: z.string(),
  buyerId: z.string(),
  sellerId: z.string(),
  amount: z.number().positive()
});

export async function POST(request: Request) {
  const body = orderSchema.parse(await request.json());
  const breakdown = calculateCommission(body.amount);

  return NextResponse.json({
    message: "Order created in escrow pending payment confirmation.",
    orderStatus: "PENDING_PAYMENT",
    paymentStatus: "PENDING",
    breakdown
  }, { status: 201 });
}
