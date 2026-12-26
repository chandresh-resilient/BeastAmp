/**
 * BEAST AMP™ Product Authenticity Verification Resolver
 * --------------------------------------------------------------------------
 * Validates real 12-digit Batch-001 & preview QR sticker codes against
 * salted SHA-256 hashes (so raw plaintext serial codes are NEVER committed
 * to git or exposed in client-side source).
 *
 * GLOBAL CROSS-DEVICE SINGLE-SCAN TRACKING (Supabase):
 * Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
 * (see `supabase/README.md`). When set, verification calls the atomic
 * `verify_qr_code(p_code_hash)` Postgres RPC so EVERY phone worldwide
 * shares the exact same scan count and history survives redeploys.
 *
 * Fallback (when Supabase env vars are not yet configured):
 * Validates locally against hashed Batch-001 codes with per-browser
 * `localStorage` tracking, and flags `isLocalTrackingOnly: true`.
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
  previousScans: number;
  firstScannedAt?: string;
  verifiedAt: string;
  isDemoPreview: boolean;
  isLocalTrackingOnly: boolean;
  journey: {
    stage: string;
    detail: string;
    completed: boolean;
  }[];
}

interface SupabaseRpcResponse {
  found: boolean;
  batch_label?: string;
  mfg_date?: string;
  exp_date?: string;
  scan_count?: number;
  previous_scans?: number;
  first_scanned_at?: string | null;
  last_scanned_at?: string | null;
}

const SCAN_LOG_KEY = "beastamp-scan-log-v1";

interface LocalScanEntry {
  count: number;
  firstScannedAt: string;
}

export function isGlobalVerificationEnabled(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}

function formatCode12(code12: string): string {
  return `${code12.slice(0, 4)} ${code12.slice(4, 8)} ${code12.slice(8, 12)}`;
}

function formatIndiaTimestamp(isoOrDate?: string | Date | null): string {
  const date = isoOrDate ? new Date(isoOrDate) : new Date();
  if (Number.isNaN(date.getTime())) return String(isoOrDate ?? "");
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function readLocalScanLog(): Record<string, LocalScanEntry> {
  try {
    const raw = window.localStorage.getItem(SCAN_LOG_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, LocalScanEntry>;
    }
  } catch {
    // Ignore storage errors (private mode / quota)
  }
  return {};
}

function recordLocalScan(
  hash: string,
  nowStr: string
): { previousScans: number; scanCount: number; firstScannedAt: string } {
  const log = readLocalScanLog();
  const existing = log[hash];
  const previousScans = existing && typeof existing.count === "number" ? existing.count : 0;
  const firstScannedAt = existing?.firstScannedAt || nowStr;
  const scanCount = previousScans + 1;

  log[hash] = { count: scanCount, firstScannedAt };
  try {
    window.localStorage.setItem(SCAN_LOG_KEY, JSON.stringify(log));
  } catch {
    // Ignore storage errors
  }

  return { previousScans, scanCount, firstScannedAt };
}

function buildVerifiedResult(params: {
  code12: string;
  batchLabel: string;
  mfgDate: string;
  expDate: string;
  scanCount: number;
  previousScans: number;
  firstScannedAt: string;
  verifiedAt: string;
  isLocalTrackingOnly: boolean;
}): VerificationResult {
  const isRepeat = params.previousScans > 0;
  return {
    status: isRepeat ? "warning_duplicate" : "authentic",
    code: formatCode12(params.code12),
    productName: BRAND.productName,
    flavor: BRAND.flavor,
    netWeight: BRAND.netWeight,
    batchNumber: params.batchLabel,
    mfgDate: params.mfgDate,
    expDate: params.expDate,
    manufacturer: BRAND.manufacturer,
    fssai: BRAND.fssai,
    scanCount: params.scanCount,
    previousScans: params.previousScans,
    firstScannedAt: params.firstScannedAt,
    verifiedAt: params.verifiedAt,
    isDemoPreview: false,
    isLocalTrackingOnly: params.isLocalTrackingOnly,
    journey: [
      { stage: "Raw Ingredients Verified", detail: "Open-label dosages verified to spec", completed: true },
      { stage: "Blended & Filled", detail: `Manufactured by ${BRAND.manufacturer} (${BRAND.netWeight} • 30 Servings)`, completed: true },
      { stage: "FSSAI Compliant Label", detail: `License No. ${BRAND.fssai} • Mfd ${params.mfgDate} / Exp ${params.expDate}`, completed: true },
      isRepeat
        ? {
            stage:
              params.previousScans === 1
                ? "Previously Scanned Once"
                : `Previously Scanned ${params.previousScans} Times`,
            detail: `Genuine barcode, but first scanned on ${params.firstScannedAt}`,
            completed: false,
          }
        : {
            stage: "Serialized QR Seal Matched",
            detail: `${params.batchLabel} — first verified scan recorded`,
            completed: true,
          },
    ],
  };
}

const DEMO_RECORDS: Record<
  string,
  Omit<VerificationResult, "verifiedAt" | "isDemoPreview" | "isLocalTrackingOnly">
> = {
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
    previousScans: 0,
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
    scanCount: 2,
    previousScans: 1,
    firstScannedAt: "Earlier Today (Demo)",
    journey: [
      { stage: "Original Batch Registered", detail: `Manufactured by ${BRAND.manufacturer}`, completed: true },
      { stage: "Genuine Barcode Matched", detail: "Matches an official BEAST AMP™ record", completed: true },
      {
        stage: "Previously Scanned Once",
        detail: "This barcode was scanned 1 time before — verify seal integrity",
        completed: false,
      },
    ],
  },
};

export async function verifySerialCode(rawInput: string): Promise<VerificationResult> {
  const trimmed = rawInput.trim().toUpperCase();
  const compactDigits = trimmed.replace(/[\s-]+/g, "");
  const nowStr = formatIndiaTimestamp();

  // 1. Keep interactive demo preview buttons working without touching the live DB
  const demoMatch = DEMO_RECORDS[trimmed];
  if (demoMatch) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    return {
      ...demoMatch,
      verifiedAt: nowStr,
      isDemoPreview: true,
      isLocalTrackingOnly: false,
    };
  }

  // 2. Real 12-digit printed QR / auth codes (with or without spaces/hyphens)
  if (/^\d{12}$/.test(compactDigits) && globalThis.crypto?.subtle) {
    const hash = await sha256Hex(BATCH_001_CODE_SALT + compactDigits);

    // 2a. Global Supabase atomic RPC (when env vars are configured)
    // Strip trailing slashes AND any trailing `/rest/v1` (Supabase's new Data API page includes it).
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
      .replace(/\/+$/, "")
      .replace(/\/rest\/v1$/i, "");
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

    if (supabaseUrl && supabaseAnonKey) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        apikey: supabaseAnonKey,
      };
      // Legacy `anon` JWT keys also use Authorization: Bearer; new `sb_publishable_*` keys use apikey only.
      if (!supabaseAnonKey.startsWith("sb_publishable_")) {
        headers.Authorization = `Bearer ${supabaseAnonKey}`;
      }

      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/verify_qr_code`, {
        method: "POST",
        headers,
        body: JSON.stringify({ p_code_hash: hash }),
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(
          `Verification server returned ${response.status}. Please check your connection and try again.`
        );
      }

      const data = (await response.json()) as SupabaseRpcResponse;
      if (data?.found) {
        const scanCount = Math.max(1, Number(data.scan_count ?? 1));
        const previousScans = Math.max(0, Number(data.previous_scans ?? scanCount - 1));
        return buildVerifiedResult({
          code12: compactDigits,
          batchLabel: data.batch_label || "Batch-001",
          mfgDate: data.mfg_date || "Dec 2026",
          expDate: data.exp_date || "Jun 2028",
          scanCount,
          previousScans,
          firstScannedAt: formatIndiaTimestamp(data.first_scanned_at),
          verifiedAt: nowStr,
          isLocalTrackingOnly: false,
        });
      }

      return {
        status: "invalid",
        code: formatCode12(compactDigits),
        productName: BRAND.productName,
        flavor: "Unknown / Unverified",
        netWeight: "-",
        batchNumber: "Not Found",
        mfgDate: "-",
        expDate: "-",
        manufacturer: "Unverified Source",
        fssai: "-",
        scanCount: 0,
        previousScans: 0,
        verifiedAt: nowStr,
        isDemoPreview: false,
        isLocalTrackingOnly: false,
        journey: [],
      };
    }

    // 2b. Local static fallback (until Supabase env vars are added)
    await new Promise((resolve) => setTimeout(resolve, 400));
    const batchLabel = VALID_BATCH_001_HASHES[hash];
    if (batchLabel) {
      const { previousScans, scanCount, firstScannedAt } = recordLocalScan(hash, nowStr);
      return buildVerifiedResult({
        code12: compactDigits,
        batchLabel,
        mfgDate: "Dec 2026",
        expDate: "Jun 2028",
        scanCount,
        previousScans,
        firstScannedAt,
        verifiedAt: nowStr,
        isLocalTrackingOnly: true,
      });
    }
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
    previousScans: 0,
    verifiedAt: nowStr,
    isDemoPreview: false,
    isLocalTrackingOnly: !isGlobalVerificationEnabled(),
    journey: [],
  };
}
