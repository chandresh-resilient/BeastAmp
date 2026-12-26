/**
 * BEAST AMP™ Product Authenticity Verification Resolver
 * --------------------------------------------------------------------------
 * Validates real 12-digit Batch-001 & preview QR sticker codes client-side
 * against salted SHA-256 hashes (so raw plaintext serial codes are NEVER
 * committed to git or exposed in client-side source).
 *
 * TO UPGRADE TO GLOBAL REPEAT-SCAN TRACKING:
 * Replace `verifySerialCode()` with a `fetch('/api/verify?code=' + encodeURIComponent(code))`
 * call pointing to your live database (Supabase / Postgres / Cloudflare D1).
 * Printed QR codes already point to:
 *   https://beastamp.in/verify?code=<12-DIGIT-CODE>
 */

import { BRAND } from "@/data/productData";
import { BATCH_001_CODE_SALT, VALID_BATCH_001_HASHES } from "./batch001Hashes";

export type VerificationStatus = "authentic" | "warning_duplicate" | "invalid";

export interface VerificationResult {
  status: VerificationStatus;
  code: string;
  productName: string;
  flavor: string;
  netWeight: string;
  batchNumber: string;
  mfgDate: string;
  expDate: string;
  manufacturer: string;
  fssai: string;
  scanCount: number;
  verifiedAt: string;
  isDemoPreview: boolean;
  journey: {
    stage: string;
    detail: string;
    completed: boolean;
  }[];
}

function formatCode12(code12: string): string {
  return `${code12.slice(0, 4)} ${code12.slice(4, 8)} ${code12.slice(8, 12)}`;
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const DEMO_RECORDS: Record<string, Omit<VerificationResult, "verifiedAt" | "isDemoPreview">> = {
  "BA-BB-2026-001": {
    status: "authentic",
    code: "BA-BB-2026-001",
    productName: BRAND.productName,
    flavor: BRAND.flavor,
    netWeight: BRAND.netWeight,
    batchNumber: "BA-BB-2601 (Demo)",
    mfgDate: "Launch Batch — Pending Print",
    expDate: "18 Months from Mfg",
    manufacturer: BRAND.manufacturer,
    fssai: BRAND.fssai,
    scanCount: 1,
    journey: [
      { stage: "Raw Ingredients Verified", detail: "Active dosages checked to spec", completed: true },
      { stage: "Blended & Filled", detail: `Manufactured by ${BRAND.manufacturer}`, completed: true },
      { stage: "FSSAI Compliant Label", detail: `License No. ${BRAND.fssai}`, completed: true },
      { stage: "Sealed & Serialized", detail: "Tamper-evident cap & QR seal applied", completed: true },
    ],
  },
  "BA-BB-2026-DUP": {
    status: "warning_duplicate",
    code: "BA-BB-2026-DUP",
    productName: BRAND.productName,
    flavor: BRAND.flavor,
    netWeight: BRAND.netWeight,
    batchNumber: "BA-BB-2601 (Demo)",
    mfgDate: "Launch Batch — Pending Print",
    expDate: "18 Months from Mfg",
    manufacturer: BRAND.manufacturer,
    fssai: BRAND.fssai,
    scanCount: 14,
    journey: [
      { stage: "Original Batch Registered", detail: `Manufactured by ${BRAND.manufacturer}`, completed: true },
      { stage: "Repeat Scans Flagged", detail: "Code scanned 14 times — verify seal integrity", completed: false },
    ],
  },
};

export async function verifySerialCode(rawInput: string): Promise<VerificationResult> {
  const trimmed = rawInput.trim().toUpperCase();
  const compactDigits = trimmed.replace(/[\s-]+/g, "");

  // Brief simulated cryptographic handshake delay for realistic mobile UX
  await new Promise((resolve) => setTimeout(resolve, 450));

  const nowStr = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // 1. Validate real 12-digit printed QR / auth codes (with or without spaces/hyphens)
  if (/^\d{12}$/.test(compactDigits) && globalThis.crypto?.subtle) {
    const hash = await sha256Hex(BATCH_001_CODE_SALT + compactDigits);
    const batchLabel = VALID_BATCH_001_HASHES[hash];
    if (batchLabel) {
      return {
        status: "authentic",
        code: formatCode12(compactDigits),
        productName: BRAND.productName,
        flavor: BRAND.flavor,
        netWeight: BRAND.netWeight,
        batchNumber: batchLabel,
        mfgDate: "Dec 2026",
        expDate: "Jun 2028",
        manufacturer: BRAND.manufacturer,
        fssai: BRAND.fssai,
        scanCount: 1,
        verifiedAt: nowStr,
        isDemoPreview: false,
        journey: [
          { stage: "Raw Ingredients Verified", detail: "Open-label dosages verified to spec", completed: true },
          { stage: "Blended & Filled", detail: `Manufactured by ${BRAND.manufacturer} (${BRAND.netWeight} • 30 Servings)`, completed: true },
          { stage: "FSSAI Compliant Label", detail: `License No. ${BRAND.fssai} • Mfd Dec 2026 / Exp Jun 2028`, completed: true },
          { stage: "Serialized QR Seal Matched", detail: `${batchLabel} code verified authentic`, completed: true },
        ],
      };
    }
  }

  // 2. Keep interactive demo preview codes working
  const match = DEMO_RECORDS[trimmed];
  if (match) {
    return {
      ...match,
      verifiedAt: nowStr,
      isDemoPreview: true,
    };
  }

  // 3. Unrecognized code
  return {
    status: "invalid",
    code: /^\d{12}$/.test(compactDigits) ? formatCode12(compactDigits) : trimmed || "EMPTY",
    productName: BRAND.productName,
    flavor: "Unknown / Unverified",
    netWeight: "-",
    batchNumber: "Not Found",
    mfgDate: "-",
    expDate: "-",
    manufacturer: "Unverified Source",
    fssai: "-",
    scanCount: 0,
    verifiedAt: nowStr,
    isDemoPreview: false,
    journey: [],
  };
}
