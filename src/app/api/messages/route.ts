import { NextResponse } from "next/server";
import { z } from "zod";
import { containsSensitiveTransferData } from "@/lib/security";

const messageSchema = z.object({
  orderId: z.string().optional(),
  senderId: z.string(),
  receiverId: z.string(),
  body: z.string().min(1).max(2000)
});

export async function POST(request: Request) {
  const body = messageSchema.parse(await request.json());
  const warning = containsSensitiveTransferData(body.body);

  return NextResponse.json({
    message: warning ? "Message flagged. Do not share passwords, recovery codes, or off-platform payment details." : "Message accepted.",
    warning,
    saved: !warning,
    body
  }, { status: warning ? 422 : 201 });
}
