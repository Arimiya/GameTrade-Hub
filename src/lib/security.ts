import crypto from "crypto";

const sensitivePatterns = [
  /password\s*[:=]/i,
  /recovery\s*(email|code|phone)/i,
  /\b\d{6}\b/,
  /verification\s*code/i,
  /momo\s*number/i,
  /whatsapp/i,
  /pay\s*(me|outside|direct)/i
];

export function containsSensitiveTransferData(message: string) {
  return sensitivePatterns.some((pattern) => pattern.test(message));
}

export function encryptTransferDetails(value: string, key = process.env.ENCRYPTION_KEY || "dev-only-32-byte-key-change-now!") {
  const normalizedKey = crypto.createHash("sha256").update(key).digest();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", normalizedKey, iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [iv.toString("hex"), tag.toString("hex"), encrypted.toString("hex")].join(":");
}
