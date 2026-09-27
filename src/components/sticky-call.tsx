import Image from "next/image";

import { Button } from "@/components/ui/button";

/* Phone-first affordance: booking a call almost always happens on a phone, so
   this rides along on mobile and tablet and is hidden from `lg` up, where the
   header CTA is always in view. The design parks it bottom-right against the
   20px page gutter. It sits below the header's z-50, so the mobile nav overlay
   covers it while the menu is open. */
export function StickyCall() {
  return (
    <div
      /* env() resolves to 0 where there is no home indicator, so this is just
         20px on everything else. */
      className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 lg:hidden"
    >
      <Button
        href="tel:+14805550142"
        typeClassName="text-body font-normal"
        className="gap-2 px-6 py-3"
      >
        <Image src="/icons/phone.svg" alt="" width={24} height={24} />
        Call Us
      </Button>
    </div>
  );
}
