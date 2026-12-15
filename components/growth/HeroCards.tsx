/**
 * Three small interface cards that show the outcome in one glance: ranked
 * first, praised, booked. Illustrative placeholders with generic business
 * text, no real company. Bone cards on the Obsidian hero, no accent color.
 * Decorative, so hidden from assistive technology; the headline and subhead
 * carry the meaning.
 */

function Pin() {
  return (
    <svg viewBox="0 0 16 20" className="h-5 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M8 0a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
    </svg>
  );
}

function Stars({ size = "h-3.5 w-3.5" }: { size?: string }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20" className={size} fill="currentColor" aria-hidden="true">
          <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8Z" />
        </svg>
      ))}
    </span>
  );
}

// Hard edges and no shadows, per the brand: overlap reads through a 1px
// Obsidian outline that separates each card from the one beneath.
const card = "border border-obsidian bg-bone p-5 text-obsidian";

export function HeroCards() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md select-none lg:mx-0 lg:ml-auto">
      {/* a) Search result, ranked first */}
      <div className={`${card} relative z-10 w-[88%]`}>
        <div className="flex items-center gap-3 border border-obsidian/25 px-3 py-2 text-sm text-obsidian/80">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="m13 13 4.5 4.5" />
          </svg>
          dentist near me
        </div>
        <div className="mt-4 flex items-start gap-3">
          <span className="code flex h-7 w-7 shrink-0 items-center justify-center bg-obsidian text-sm text-bone">
            1
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 font-medium">
              <Pin />
              Maple Street Dental
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-obsidian/85">
              <span className="font-medium text-obsidian">4.9</span>
              <Stars />
              <span>0.8 mi</span>
            </p>
            <p className="mt-1 text-sm text-obsidian/85">Open now. Book online.</p>
          </div>
        </div>
      </div>

      {/* b) Review */}
      <div className={`${card} relative z-20 -mt-4 ml-[14%] w-[80%]`}>
        <Stars size="h-4 w-4" />
        <p className="mt-3 text-sm">&ldquo;Easy to find, easy to book. Will be back.&rdquo;</p>
        <p className="label mt-3 text-stone-ink">New review</p>
      </div>

      {/* c) Booking notification */}
      <div className={`${card} relative z-30 -mt-3 ml-[4%] flex w-[86%] items-center gap-4`}>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-obsidian text-bone">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="14" height="13" />
            <path d="M3 8h14M7 2v4M13 2v4" />
          </svg>
        </span>
        <div>
          <p className="font-medium">New booking, 9:42 PM</p>
          <p className="text-sm text-obsidian/85">Cleaning, Thursday 10:00 AM</p>
        </div>
      </div>
    </div>
  );
}
