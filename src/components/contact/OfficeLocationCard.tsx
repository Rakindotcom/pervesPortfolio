import { MapPin, Mail, Phone, Clock, Building2, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { DhakaLiveClock } from "@/components/layout/FooterActions";

export function OfficeLocationCard() {
  const office = siteConfig.agency.office;

  return (
    <div className="space-y-5">
      {/* Direct Channels Card */}
      <div className="rounded-3xl border border-white/10 bg-[#101119]/90 p-6 sm:p-7 backdrop-blur-md shadow-xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Direct channels
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Online
          </span>
        </div>

        <ul className="mt-5 space-y-3">
          <li className="flex items-center justify-between gap-2 rounded-2xl border border-white/8 bg-background/50 p-3 transition-colors hover:border-white/20">
            <a
              href={`mailto:${siteConfig.author.email}`}
              className="group flex min-w-0 flex-1 items-center gap-3"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <Mail className="size-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Email
                </div>
                <div className="mt-0.5 truncate text-sm font-semibold text-white group-hover:text-primary transition-colors">
                  {siteConfig.author.email}
                </div>
              </div>
            </a>
            <CopyEmailButton email={siteConfig.author.email} compact className="shrink-0" />
          </li>

          <li>
            <a
              href={`tel:${siteConfig.author.phone}`}
              className="group flex items-center gap-3 rounded-2xl border border-white/8 bg-background/50 p-3 transition-colors hover:border-white/20"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                <Phone className="size-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Phone / Direct
                </div>
                <div className="mt-0.5 text-sm font-semibold text-white group-hover:text-primary transition-colors">
                  {siteConfig.author.phone}
                </div>
              </div>
            </a>
          </li>

          <li className="flex items-center gap-3 rounded-2xl border border-white/8 bg-background/50 p-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
              <Clock className="size-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>Local time</span>
                <span className="text-border">·</span>
                <DhakaLiveClock />
              </div>
              <div className="mt-0.5 text-xs sm:text-sm font-medium text-foreground/90">
                {office?.hours || "Saturday – Thursday: 9:00 AM – 7:00 PM (GMT+6)"}
              </div>
            </div>
          </li>
        </ul>

        <a
          href={`https://wa.me/${siteConfig.author.phone.replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/20 active:scale-[0.98]"
        >
          <MessageCircle className="size-4" />
          <span>Chat on WhatsApp</span>
          <ArrowUpRight className="size-4" />
        </a>
      </div>

      {/* Office Card */}
      <div className="rounded-3xl border border-white/10 bg-[#101119]/90 p-6 sm:p-7 backdrop-blur-md shadow-xl">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
            <Building2 className="size-4" />
          </span>
          <div>
            <h3 className="text-sm font-display font-bold text-white">
              <a
                href="https://framecipher.info"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-primary"
              >
                FrameCipher
              </a>
            </h3>
            <p className="font-mono text-[11px] text-muted-foreground">Dhaka · Remote Worldwide</p>
          </div>
        </div>

        <a
          href={office.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 flex items-start gap-2.5 rounded-2xl border border-white/8 bg-background/50 p-3.5 text-xs sm:text-sm leading-relaxed text-muted-foreground transition-colors hover:border-white/20 hover:text-white"
        >
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="text-foreground/90 group-hover:text-white transition-colors">
              {office.address}
            </p>
            <p className="mt-0.5">
              {office.city} {office.postalCode}, {office.country}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-primary">
              <span>View on Google Maps</span>
              <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </a>
      </div>
    </div>
  );
}
