import { createHmac, randomInt, timingSafeEqual } from "crypto";

const CAPTCHA_TTL_MS = 15 * 60 * 1000;

function getCaptchaSecret(): string {
  return (
    process.env.CAPTCHA_SECRET ||
    process.env.SMTP_PASS ||
    "btech-bmw-math-captcha-secret"
  );
}

function signPayload(payloadB64: string): string {
  return createHmac("sha256", getCaptchaSecret())
    .update(payloadB64)
    .digest("hex");
}

export interface CaptchaChallenge {
  question: string;
  token: string;
}

export function createCaptchaChallenge(): CaptchaChallenge {
  let a = randomInt(1, 11);
  let b = randomInt(1, 11);
  const op = randomInt(0, 2) === 0 ? "+" : "-";

  if (op === "-" && a < b) {
    [a, b] = [b, a];
  }

  const answer = op === "+" ? a + b : a - b;
  const expiresAt = Date.now() + CAPTCHA_TTL_MS;
  const payloadB64 = Buffer.from(`${answer}:${expiresAt}`, "utf8").toString(
    "base64url"
  );
  const signature = signPayload(payloadB64);

  return {
    question: `${a} ${op} ${b}`,
    token: `${payloadB64}.${signature}`,
  };
}

export function verifyCaptchaToken(
  token: string,
  userAnswer: string
): { valid: boolean; reason?: string } {
  const parts = token.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "Invalid captcha token." };
  }

  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) {
    return { valid: false, reason: "Invalid captcha token." };
  }

  const expectedSig = signPayload(payloadB64);
  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");

  if (
    providedBuf.length !== expectedBuf.length ||
    !timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { valid: false, reason: "Invalid captcha signature." };
  }

  let decoded: string;
  try {
    decoded = Buffer.from(payloadB64, "base64url").toString("utf8");
  } catch {
    return { valid: false, reason: "Malformed captcha token." };
  }

  const [answerStr, expiresStr] = decoded.split(":");
  const expectedAnswer = Number(answerStr);
  const expiresAt = Number(expiresStr);

  if (!Number.isInteger(expectedAnswer) || !Number.isFinite(expiresAt)) {
    return { valid: false, reason: "Invalid captcha payload." };
  }

  if (Date.now() > expiresAt) {
    return {
      valid: false,
      reason: "Captcha expired. Please refresh and try again.",
    };
  }

  const trimmed = userAnswer.trim();
  if (!/^-?\d+$/.test(trimmed)) {
    return { valid: false, reason: "Please enter a valid number for the captcha." };
  }

  if (Number(trimmed) !== expectedAnswer) {
    return { valid: false, reason: "Incorrect math captcha answer." };
  }

  return { valid: true };
}
