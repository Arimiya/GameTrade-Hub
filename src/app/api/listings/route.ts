import { NextResponse } from "next/server";
import { z } from "zod";

const listingSchema = z.object({
  gameName: z.string().min(2),
  title: z.string().min(6),
  accountLevel: z.string().min(1),
  rank: z.string().optional(),
  price: z.number().positive(),
  country: z.string().min(2),
  description: z.string().min(20),
  media: z.array(z.object({ url: z.string().url(), type: z.enum(["image", "video"]) })).default([])
});

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Approved listings endpoint. Add Prisma listing.findMany({ where: { status: 'APPROVED' } })."
  });
}

export async function POST(request: Request) {
  const body = listingSchema.parse(await request.json());
  return NextResponse.json({
    message: "Listing submitted for admin review. Sensitive login details are not accepted here.",
    status: "PENDING_REVIEW",
    listing: body
  }, { status: 201 });
}
