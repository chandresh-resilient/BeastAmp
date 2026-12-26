/**
 * BEAST AMP™ Product Authenticity Verification Resolver
 * --------------------------------------------------------------------------
 * STATIC PREVIEW MODE:
 * This module currently resolves demo batch/serial codes on the client so the
 * full QR verification UX can be previewed before the live backend launches.
 *
 * TO GO LIVE WITH REAL QR SERIAL VERIFICATION:
 * 1. Create a database table (e.g., Supabase / Postgres) storing unique serial
 *    hashes, batch_id, sku, mfg_date, exp_date, scan_count, and coa_url.
 * 2. Replace `verifySerialCode()` with a `fetch('/api/verify?code=' + encodeURIComponent(code))`
 *    call pointing to your API endpoint (or switch Next.js output mode from
 *    `'export'` to a server/edge runtime, or call an external Worker/API).
 * 3. Point your printed box QR codes to:
 *    https://your-domain.com/verify?code=<UNIQUE_SERIAL_CODE>
 */

import { BRAND } from "@/data/productData";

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
  const code = rawInput.trim().toUpperCase();

  // Brief simulated cryptographic handshake delay for realistic mobile UX
  await new Promise((resolve) => setTimeout(resolve, 650));

  const nowStr = new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const match = DEMO_RECORDS[code];
  if (match) {
    return {
      ...match,
      verifiedAt: nowStr,
      isDemoPreview: true,
    };
  }

  return {
    status: "invalid",
    code: code || "EMPTY",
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
    isDemoPreview: true,
    journey: [],
  };
}
