"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useAuth } from "@/components/auth/use-auth";
import { useAlertsSeen } from "@/components/layout/AlertsSeen";
import { hasUnread } from "@/lib/alerts-seen";
import { alertNewestOptions } from "@/lib/queries";
import { useHydrated } from "@/lib/use-hydrated";

export function AlertsUnreadDot() {
  const t = useTranslations("alerts");
  const hydrated = useHydrated();
  const { status } = useAuth();
  const { seenAt } = useAlertsSeen();
  const { data } = useQuery({
    ...alertNewestOptions,
    enabled: hydrated && Boolean(status?.authenticated),
  });
  if (!hydrated || !hasUnread(data?.events[0]?.occurredAt, seenAt)) {
    return null;
  }

  return (
    <>
      <span className="sr-only">{t("newAlerts")}</span>
      <span
        data-slot="alerts-unread"
        aria-hidden
        className="absolute top-1.5 right-1.5 size-2 rounded-full bg-brand-mark ring-2 ring-sidebar"
      />
    </>
  );
}
