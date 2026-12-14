import { PACKAGE_PRICES, SHORT_FORM, usd } from "@/lib/pricing";

export function ReelsCapCutComparison() {
  const starterPrice = usd(PACKAGE_PRICES.arranque.kind === "from" ? PACKAGE_PRICES.arranque.amount : SHORT_FORM.perVideoFrom);

  return (
    <section
      id="human-vs-capcut"
      data-section="human_vs_capcut"
      className="border-b border-em-line py-12 sm:py-16 lg:py-20"
      aria-labelledby="capcut-comparison-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-em-line pb-6">
          <p className="text-sm font-medium text-em-accent-ink">
            Tool vs editor comparison
          </p>
          <h2
            id="capcut-comparison-heading"
            className="mt-3 font-serif text-3xl sm:text-4xl text-em-ink"
          >
            Should you hire a Reels editor or use CapCut?
          </h2>
          <p className="mt-4 text-base leading-7 text-em-body">
            Editing mobile video with automated software, offshore marketplace listings, or a dedicated local editor involves different investments of your time, quality controls, and language precision. Compare the three approaches below:
          </p>
        </div>

        <div className="mt-8 sm:overflow-x-auto">
          <table className="em-stack-table w-full text-left text-sm text-em-body border-collapse">
            <caption className="sr-only">
              Comparison between CapCut/Descript apps, freelancer marketplaces, and Esteban Moreno Media
            </caption>
            <thead>
              <tr className="border-b border-em-line bg-em-card text-em-ink">
                <th scope="col" className="p-3 font-semibold">Option</th>
                <th scope="col" className="p-3 font-semibold">Cost per reel</th>
                <th scope="col" className="p-3 font-semibold">Turnaround</th>
                <th scope="col" className="p-3 font-semibold">Who writes captions in Spanish</th>
                <th scope="col" className="p-3 font-semibold">Revisions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-em-line">
              <tr>
                <th scope="row" className="p-3 font-medium text-em-ink">CapCut / Descript app</th>
                <td data-label="Cost per reel" className="p-3">$15–$35/month software subscription</td>
                <td data-label="Turnaround" className="p-3">Self-paced (you edit, trim, and format yourself)</td>
                <td data-label="Who writes captions in Spanish" className="p-3">Automated speech-to-text; you review and correct spelling, slang, and line breaks manually</td>
                <td data-label="Revisions" className="p-3">Unlimited self-edits, but requires your own time and manual adjustment</td>
              </tr>
              <tr>
                <th scope="row" className="p-3 font-medium text-em-ink">Freelancer marketplace</th>
                <td data-label="Cost per reel" className="p-3">$25–$150 per video (plus 5.5% platform fee)</td>
                <td data-label="Turnaround" className="p-3">3–7 business days depending on queue and timezone</td>
                <td data-label="Who writes captions in Spanish" className="p-3">Varies; offshore editors often use machine translation or non-regional phrasing</td>
                <td data-label="Revisions" className="p-3">Strict 1–2 revision rounds; additional changes incur extra gig fees</td>
              </tr>
              <tr className="bg-em-card/60">
                <th scope="row" className="p-3 font-semibold text-em-accent-ink">
                  Esteban Moreno Media
                </th>
                <td data-label="Cost per reel" className="p-3 font-semibold text-em-ink">
                  From {starterPrice} per video (Starter package)
                </td>
                <td data-label="Turnaround" className="p-3">48–72 hours typical turnaround on supplied footage</td>
                <td data-label="Who writes captions in Spanish" className="p-3">
                  Esteban writes and formats Spanish-first captions natively inside safe zones, with English available
                </td>
                <td data-label="Revisions" className="p-3">Written revision rounds included with direct WhatsApp or email communication</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
