"use client";

import { useSyncExternalStore } from "react";

/**
 * Query string halaman saat ini, reaktif terhadap `replaceSearch()` dan tombol back/forward.
 *
 * Dipakai sebagai pengganti `useSearchParams` pada halaman statis: dengan Cache Components
 * + Partial Prefetching (Next 16.4), `useSearchParams` di halaman yang diprerender
 * mengembalikan parameter kosong dan tidak ikut berubah setelah `history.replaceState`.
 * Snapshot server selalu "" sehingga hidrasi aman; nilai asli dipakai tepat setelah hidrasi.
 */

const EVENT = "ideaprolog:search-change";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(EVENT, callback);
  };
}

export function useLocationSearch(): URLSearchParams {
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  return new URLSearchParams(search);
}

/** Ubah query string tanpa reload/scroll, lalu beri tahu pemakai `useLocationSearch`. */
export function replaceSearch(update: (params: URLSearchParams) => void) {
  const url = new URL(window.location.href);
  update(url.searchParams);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(EVENT));
}
