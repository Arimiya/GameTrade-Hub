import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["BUYER", "SELLER"]).default("BUYER"),
  displayName: z.string().min(2)
});

export async function POST(request: Request) {
  const body = registerSchema.parse(await request.json());
  const passwordHash = await bcrypt.hash(body.password, 12);

  return NextResponse.json({
    message: "Registration payload validated. Connect Prisma create user/profile here.",
    user: {
      email: body.email,
      role: body.role,
      displayName: body.displayName,
      passwordHashPreview: passwordHash.slice(0, 12)
    }
  }, { status: 201 });
}
