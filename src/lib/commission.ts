export const ADMIN_COMMISSION_RATE = 0.05;
export const ADMIN_PAYOUT_MOMO = "0550164094";

export function calculateCommission(totalAmount: number) {
  const adminCommission = Number((totalAmount * ADMIN_COMMISSION_RATE).toFixed(2));
  const sellerAmount = Number((totalAmount - adminCommission).toFixed(2));

  return {
    totalAmount,
    adminCommission,
    sellerAmount,
    commissionRate: ADMIN_COMMISSION_RATE,
    adminPayoutNumber: ADMIN_PAYOUT_MOMO
  };
}
