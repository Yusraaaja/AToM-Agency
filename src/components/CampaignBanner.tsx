"use client";

import { useEffect, useState } from "react";
import { siteConfig, type CampaignConfig, type CampaignType } from "@/config/site";
import {
  getActiveCampaign,
  getCampaignStatus,
  getCountdown,
  getSlotInfo,
} from "@/lib/campaign";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon, CheckIcon } from "@/components/icons";

const typeLabels: Record<CampaignType, string> = {
  limited_slots: "Kuota Terbatas",
  introductory_offer: "Harga Perkenalan",
  limited_time_offer: "Penawaran Berbatas Waktu",
  bonus_campaign: "Bonus Kampanye",
};

interface VisibleState {
  campaign: CampaignConfig;
  status: "active" | "expired";
  now: Date;
}

/** Banner kampanye statis. Tidak tampil sama sekali jika tidak ada konfigurasi aktif. */
export function CampaignBanner() {
  const [state, setState] = useState<VisibleState | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const active = getActiveCampaign(siteConfig.campaigns, now);

      if (active) {
        setState({ campaign: active, status: "active", now });
        return;
      }

      const ended = siteConfig.campaigns.find(
        (campaign) =>
          campaign.showWhenExpired &&
          getCampaignStatus(campaign, now) === "expired",
      );
      setState(ended ? { campaign: ended, status: "expired", now } : null);
    };

    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (!state) return null;

  const { campaign, status, now } = state;
  const slots = getSlotInfo(campaign);
  const countdown = status === "active" ? getCountdown(campaign.endDate, now) : null;
  const hasPromo = Boolean(campaign.promotionalPrice);
  const hasValidRegular =
    hasPromo &&
    Boolean(campaign.regularPrice) &&
    campaign.regularPrice !== campaign.promotionalPrice;

  if (status === "expired") {
    return (
      <div className="border-y border-line/70 bg-ink-soft/40">
        <div className="container-page py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60">
            {campaign.endedLabel ?? "Kampanye telah berakhir."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="border-y border-accent/30 bg-accent/10">
      <div className="container-page py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
              {typeLabels[campaign.type]}
            </span>
            <div>
              <p className="font-display text-lg font-bold text-copy">{campaign.name}</p>
              <p className="text-sm text-paper/60">{campaign.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {hasPromo ? (
              <p className="flex items-baseline gap-2">
                {hasValidRegular ? (
                  <span className="text-sm text-paper/45 line-through">
                    {campaign.regularPrice}
                  </span>
                ) : null}
                <span className="font-display text-2xl font-bold text-accent">
                  {campaign.promotionalPrice}
                </span>
              </p>
            ) : null}

            {slots.valid ? (
              <p className="font-mono text-[11px] uppercase tracking-wide text-paper/60">
                Sisa {slots.remaining} dari {slots.max} slot
              </p>
            ) : null}

            {countdown ? (
              <p className="font-mono text-[11px] uppercase tracking-wide text-paper/60">
                Berakhir dalam {countdown.days}h {countdown.hours}j {countdown.minutes}m{" "}
                {countdown.seconds}d
              </p>
            ) : null}

            {campaign.bonusDescription ? (
              <p className="flex items-center gap-1.5 text-xs text-paper/60">
                <CheckIcon className="h-3.5 w-3.5 text-accent" />
                {campaign.bonusDescription}
              </p>
            ) : null}

            {campaign.whatsappMessage ? (
              <WhatsAppLink
                message={campaign.whatsappMessage}
                context={campaign.id}
                eventName="campaign_cta_click"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
              >
                {campaign.ctaLabel}
                <ArrowUpRightIcon className="h-4 w-4" />
              </WhatsAppLink>
            ) : (
              <TrackedLink
                href="#kontak"
                eventName="campaign_cta_click"
                context={campaign.id}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
              >
                {campaign.ctaLabel}
                <ArrowUpRightIcon className="h-4 w-4" />
              </TrackedLink>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
