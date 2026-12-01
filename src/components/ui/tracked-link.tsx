"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { type AnalyticsEventName, type AnalyticsEvents, currentPath, trackEvent } from "@/lib/analytics";

type Tracking<E extends AnalyticsEventName> = {
  event: E;
  /** Parameter event. `page_path` / `source_page` diisi otomatis bila bernilai "auto". */
  params: AnalyticsEvents[E];
};

function resolve<E extends AnalyticsEventName>(params: AnalyticsEvents[E]): AnalyticsEvents[E] {
  const out = { ...params } as Record<string, unknown>;
  for (const key of ["page_path", "source_page"]) {
    if (out[key] === "auto") out[key] = currentPath();
  }
  return out as AnalyticsEvents[E];
}

/** Tautan internal (next/link) yang mencatat event analitik saat diklik. */
export function TrackedLink<E extends AnalyticsEventName>({
  event,
  params,
  onClick,
  ...props
}: Tracking<E> & ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        trackEvent(event, resolve(params));
        onClick?.(e);
      }}
    />
  );
}

/** Tautan eksternal / unduhan yang mencatat event analitik saat diklik. */
export function TrackedAnchor<E extends AnalyticsEventName>({
  event,
  params,
  onClick,
  ...props
}: Tracking<E> & ComponentProps<"a">) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(event, resolve(params));
        onClick?.(e);
      }}
    />
  );
}
