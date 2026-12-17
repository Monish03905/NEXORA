import type { RegionCode } from "../types/catalog";

export const regions: Record<
  RegionCode,
  { label: string; currency: string; rate: number; locale: string }
> = {
  US: { label: "US · USD ($)", currency: "USD", rate: 1, locale: "en-US" },
  IN: { label: "India · INR (₹)", currency: "INR", rate: 83, locale: "en-IN" },
  EU: { label: "Europe · EUR (€)", currency: "EUR", rate: 0.92, locale: "en-IE" },
  UK: { label: "UK · GBP (£)", currency: "GBP", rate: 0.79, locale: "en-GB" },
  JP: { label: "Japan · JPY (¥)", currency: "JPY", rate: 150, locale: "ja-JP" },
};

export function formatDemoPrice(amountUsd: number, region: RegionCode): string {
  const config = regions[region];
  const fractionDigits = region === "IN" || region === "JP" ? 0 : 2;
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amountUsd * config.rate);
}
