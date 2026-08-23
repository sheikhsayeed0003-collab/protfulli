"use client";

import { usePathname } from "next/navigation";
import { useSiteContent } from "@/hooks/useSiteContent";
import { trackContact } from "@/utils/gtm";

function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.133-1.6-.79-1.848-.88-.248-.09-.429-.133-.61.134-.18.266-.7.88-.857 1.061-.157.178-.315.2-.582.067-.267-.133-1.128-.415-2.15-1.324-.795-.71-1.332-1.586-1.49-1.853-.156-.267-.017-.411.117-.544.12-.119.267-.31.4-.465.134-.155.178-.266.267-.444.089-.178.045-.333-.022-.466-.067-.133-.61-1.467-.836-2.01-.22-.53-.444-.458-.61-.467-.157-.009-.337-.01-.517-.01-.18 0-.47.067-.717.333-.248.267-.945.923-.945 2.25s.968 2.61 1.103 2.788c.134.178 1.905 2.908 4.614 4.076.646.279 1.15.446 1.543.571.648.206 1.238.177 1.705.107.52-.078 1.6-.653 1.826-1.284.225-.631.225-1.172.157-1.284-.067-.112-.247-.178-.544-.311z" />
      <path d="M12.004 2.003c-5.467 0-9.907 4.44-9.907 9.907 0 1.746.457 3.447 1.325 4.945L2.05 21.95l5.23-1.37a9.86 9.86 0 0 0 4.724 1.204h.004c5.466 0 9.907-4.44 9.907-9.907 0-2.647-1.03-5.136-2.902-7.007a9.867 9.867 0 0 0-7.009-2.867zm0 18.137h-.003a8.2 8.2 0 0 1-4.175-1.144l-.3-.178-3.105.814.83-3.028-.196-.311a8.21 8.21 0 0 1-1.26-4.383c0-4.532 3.69-8.221 8.223-8.221a8.17 8.17 0 0 1 5.812 2.408 8.17 8.17 0 0 1 2.408 5.813c0 4.533-3.69 8.23-8.234 8.23z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const pathname = usePathname();
  const { content } = useSiteContent();

  if (pathname.startsWith("/admin")) return null;

  const href = content.contact.whatsapp || "https://wa.me/8801813514791";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      onClick={() => trackContact("whatsapp_float")}
      className="animate-wa-bounce fixed right-3 bottom-[calc(72px+env(safe-area-inset-bottom,0px))] z-[1002] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl md:bottom-5 md:right-5"
    >
      <WhatsAppIcon />
    </a>
  );
}
