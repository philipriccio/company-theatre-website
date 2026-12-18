import Image from "next/image";
import Link from "next/link";
import { SignupButton } from "@/components/SignupModal";

type SearchParams = Record<string, string | string[] | undefined>;

const REVEAL_AT = new Date("2026-03-31T00:00:00-04:00");

export function shouldRevealJackpotTwins(searchParams?: SearchParams) {
  const revealParam = searchParams?.reveal;
  const hasRevealOverride = Array.isArray(revealParam) ? revealParam.length > 0 : Boolean(revealParam);

  return hasRevealOverride || Date.now() >= REVEAL_AT.getTime();
}

export function JackpotTwinsTeaserSection() {
  return (
    <section id="current" className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-5xl border border-black/10 bg-white px-6 py-14 md:px-10 md:py-18 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="status-badge">Coming Soon</span>
            <h2 className="heading-xl mt-8">Our Next Production</h2>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent md:text-sm">
              Announcement · March 31, 2026 · Midnight EDT
            </p>
            <p className="body-lg mt-6 text-gray-700">
              Something extraordinary is on deck. We&apos;re preparing a new production with some of Canada&apos;s
              finest actors - and we&apos;ll reveal everything on March 31.
            </p>
            {/* Link removed - embargoed until March 31 */}
          </div>

          <div className="mx-auto mt-12 max-w-4xl border border-black bg-black px-6 py-10 text-center shadow-[12px_12px_0_0_#ff3b1d] md:px-10 md:py-12">
            <h3 className="text-2xl font-bold uppercase tracking-[0.05em] text-white md:text-3xl">Be the first to know</h3>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/72 md:text-lg">
              Join the mailing list for the official announcement, ticket updates, and first word when the curtain
              rises on what&apos;s next.
            </p>
            <div className="mt-8">
              <SignupButton className="px-8 py-4 bg-accent hover:bg-accent/90 text-white text-lg font-bold uppercase tracking-wide rounded-lg transition-all inline-flex items-center gap-2">
                Sign Up
              </SignupButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JackpotTwinsHomepageAnnouncement() {
  return (
    <section id="current" className="bg-black text-white">
      <div className="jt-hero-row">
        <div className="relative w-full">
          <Image
            src="/images/jackpot-twins/hero-poster.jpg"
            alt="Jackpot Twins — A New Comedy by Philip Riccio"
            width={1080}
            height={1350}
            sizes="(min-width: 768px) 440px, (min-width: 450px) 340px, 80vw"
            className="jt-hero-art"
          />
        </div>
        <div className="flex flex-col items-center justify-center gap-4 bg-black px-6 py-7 sm:flex-row sm:flex-wrap sm:gap-8 md:py-9">
          <p
            className="text-2xl font-black uppercase tracking-[0.08em] text-white md:text-3xl"
            style={{ fontFamily: "Impact, 'Arial Narrow', sans-serif" }}
          >
            Tickets Now On Sale
          </p>
          <p className="w-full text-center text-base text-white/85 md:text-lg">March 9–28, 2027 · CAA Theatre, Toronto</p>
          <Link href="https://www.mirvish.com/shows/jackpot-twins" target="_blank" rel="noreferrer" data-ticket-placement="homepage_tickets" className="inline-flex items-center justify-center bg-[#b91f22] hover:bg-[#cc2224] text-white text-sm md:text-base font-bold uppercase tracking-[0.1em] px-8 py-3 md:px-10 md:py-3.5 transition-colors">Buy Tickets</Link>
          <Link
            href="/jackpot-twins"
            className="inline-flex items-center justify-center bg-[#b91f22] hover:bg-[#cc2224] text-white text-sm md:text-base font-bold uppercase tracking-[0.1em] px-8 py-3 md:px-10 md:py-3.5 transition-colors"
          >
            More Info
          </Link>
        </div>
      </div>
    </section>
  );
}
