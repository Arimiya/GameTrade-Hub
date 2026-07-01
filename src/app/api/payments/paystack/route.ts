import { NextResponse } from "next/server";
import { z } from "zod";
import { calculateCommission } from "@/lib/commission";

const paymentSchema = z.object({
  orderId: z.string(),
  amount: z.number().positive(),
  method: z.enum(["mobile_money", "bank_transfer", "visa_card"])
});

export async function POST(request: Request) {
  const body = paymentSchema.parse(await request.json());
  const breakdown = calculateCommission(body.amount);

  return NextResponse.json({
    message: "Paystack initialization placeholder. Store reference and verify webhook before marking successful.",
    provider: "paystack",
    method: body.method,
    orderId: body.orderId,
    paymentStatus: "PENDING",
    breakdown
  });
}
