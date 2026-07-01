import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    commissionRate: 0.05,
    adminPayoutNumber: "0550164094",
    twoFactorRequiredForAdmins: true,
    listingApprovalRequired: true,
    auditLogsEnabled: true
  });
}
