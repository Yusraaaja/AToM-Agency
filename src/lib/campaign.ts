import type { CampaignConfig } from "@/config/site";

export type CampaignStatus = "active" | "expired" | "inactive";

/**
 * Menentukan status kampanye secara deterministik dari konfigurasi statis.
 * Tidak ada angka kuota acak dan tidak ada klaim berdasarkan asumsi.
 */
export function getCampaignStatus(
  campaign: CampaignConfig,
  now: Date = new Date(),
): CampaignStatus {
  if (!campaign.active) return "inactive";

  if (campaign.startDate) {
    const start = new Date(campaign.startDate);
    if (!Number.isNaN(start.getTime()) && now.getTime() < start.getTime()) {
      return "inactive";
    }
  }

  if (campaign.endDate) {
    const end = new Date(campaign.endDate);
    if (!Number.isNaN(end.getTime()) && now.getTime() > end.getTime()) {
      return "expired";
    }
  }

  if (
    campaign.remainingSlots !== undefined &&
    campaign.remainingSlots !== null &&
    campaign.remainingSlots <= 0
  ) {
    return "expired";
  }

  return "active";
}

export function getActiveCampaign(
  campaigns: readonly CampaignConfig[],
  now: Date = new Date(),
): CampaignConfig | null {
  return campaigns.find((campaign) => getCampaignStatus(campaign, now) === "active") ?? null;
}

export function getSlotInfo(campaign: CampaignConfig): {
  max: number;
  remaining: number;
  valid: boolean;
} {
  const max = campaign.maxSlots ?? 0;
  const remaining = campaign.remainingSlots ?? 0;
  const valid =
    Number.isFinite(max) &&
    Number.isFinite(remaining) &&
    max > 0 &&
    remaining >= 0 &&
    remaining <= max;

  return { max, remaining, valid };
}

export function getCountdown(endDate: string | undefined, now: Date = new Date()) {
  if (!endDate) return null;
  const end = new Date(endDate).getTime();
  if (Number.isNaN(end)) return null;

  const diff = Math.max(0, end - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}
