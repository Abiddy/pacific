"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Thumb-reachable call + estimate bar, phones and tablets only. */
export function MobileCallBar() {
  const pathname = usePathname();
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-cream/95 px-3 pt-2.5 backdrop-blur lg:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-xl gap-2.5">
        <a href={site.phoneHref} className="btn btn-outline flex-1 !min-h-[50px] !px-3">
          <Phone className="h-4 w-4" /> Call Now
        </a>
        {pathname !== "/contact" ? (
          <Link href="/contact" className="btn btn-dark flex-[1.3] !min-h-[50px] !px-3">
            Free Estimate
          </Link>
        ) : (
          <a href={site.smsHref} className="btn btn-dark flex-[1.3] !min-h-[50px] !px-3">
            Text Us Photos
          </a>
        )}
      </div>
    </div>
  );
}
