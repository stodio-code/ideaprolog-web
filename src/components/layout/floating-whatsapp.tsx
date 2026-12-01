"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { currentPath, trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp";

/** Tombol WhatsApp melayang (FR-05). Muncul setelah pengunjung mulai menggulir. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp dengan PT Ideaprolog Indonesia (membuka tab baru)"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => trackEvent("click_whatsapp", { button_location: "floating", page_path: currentPath() })}
      className={cn(
        "group fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40",
        "flex items-center gap-2.5 rounded-full bg-navy-900 py-2 pr-5 pl-2 text-sm font-semibold text-white",
        "shadow-[0_12px_32px_-12px_rgba(10,23,45,0.6)] ring-1 ring-white/10",
        "transition-[opacity,transform,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-800",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span className="flex size-9 items-center justify-center rounded-full bg-[#25D366] text-white">
        <WhatsAppIcon className="size-5" />
      </span>
      <span className="hidden sm:inline">Tanya via WhatsApp</span>
      <span className="sm:hidden">Chat</span>
    </a>
  );
}
