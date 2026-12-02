import achievementsData from "../data/achievements.json";
import AchievementTracker from "./tracker";
import TrackedGuideLink from "./tracked-guide-link";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "No Asteroids Achievement Tracker",
    url: "https://www.noasteroids.space/",
    applicationCategory: "GameApplication",
    operatingSystem: "Any web browser",
    description: "Browse all 65 No Asteroids Steam achievements, read focused unlock guides, and track progress locally.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AchievementTracker achievements={achievementsData.achievements} raritySnapshotDate={achievementsData.source.globalStatsRetrievedDate} />
      <section className="update-section" aria-labelledby="patch-notes-title">
        <div>
          <p className="eyebrow">Game updates</p>
          <h2 id="patch-notes-title">Achievement-related patch notes</h2>
        </div>
        <div>
          <p>Game update 1.0.11 (November 29, 2026) improves cleaning, telescope loading and co-op mining. It also lets crew bots operate the Lance and Slicer, adds New Game+ after an asteroid impact, and includes a fix for lost mining progress when quitting immediately after a shift. Achievement rarity is a separate dated Steam snapshot.</p>
          <p><strong>Update 1.0.12 (November 30, 2026)</strong> adds bismuth, uranium and diamond to newly generated asteroids from year two onward, extends New Game+ through year 16, changes Slicer firing behavior and adjusts the low-air warning for larger oxygen tanks. Existing asteroid layouts are preserved.</p>
          <p><strong>Hotfix 1.0.13 (December 1, 2026)</strong> addresses campaign saves that appeared missing after the previous update and restores the HUD. If your campaign still does not appear under Continue, contact the developers through Steam Discussions or Discord. Future updates are planned to enter beta testing before public release.</p>
          <p className="checked-date">Patch notes checked December 2, 2026</p>
          <div className="patch-links">
            <a href="https://steamcommunity.com/games/5527800/announcements/detail/698782503191710464" target="_blank" rel="noreferrer">Official Update 1.0.12 announcement</a>
            <a href="https://steamcommunity.com/games/5527800/announcements/detail/698782503191710745" target="_blank" rel="noreferrer">Official Hotfix 1.0.13 announcement</a>
          </div>
        </div>
      </section>
      <section className="guide-index" id="achievement-guides" aria-labelledby="achievement-guides-title">
        <div className="guide-index-heading">
          <p className="eyebrow">Achievement guides</p>
          <h2 id="achievement-guides-title">Answers for the achievements players search for</h2>
          <p>Focused guides separate official information from source-reported observations and keep uncertain conditions clearly labeled.</p>
        </div>
        <div className="guide-card-grid">
          <TrackedGuideLink className="guide-card" href="/hidden-achievements" guideSlug="hidden-achievements">
            <span>Spoiler-controlled guide</span>
            <h3>Hidden achievement</h3>
            <p>Reveal Not in the plan, find the self-destruct control, and understand the reported save impact.</p>
            <strong>Open hidden achievement guide →</strong>
          </TrackedGuideLink>
          <TrackedGuideLink className="guide-card" href="/achievements/second-wind" guideSlug="second-wind">
            <span>Emergency ampoule</span>
            <h3>Second Wind</h3>
            <p>Find the ampoule, trigger the emergency supply, and troubleshoot an unexpected blackout.</p>
            <strong>Open Second Wind guide →</strong>
          </TrackedGuideLink>
          <TrackedGuideLink className="guide-card" href="/guides/lance-vs-slicer" guideSlug="lance-vs-slicer">
            <span>Late-game tools</span>
            <h3>Lance vs Slicer</h3>
            <p>Compare the two tools, their observed Workshop figures, unlock route, and mining styles.</p>
            <strong>Open tool comparison →</strong>
          </TrackedGuideLink>
        </div>
      </section>
      <section className="content-section" aria-labelledby="how-it-works">
        <div>
          <p className="eyebrow">Private by design</p>
          <h2 id="how-it-works">Your checklist stays in this browser</h2>
        </div>
        <div className="content-grid">
          <article>
            <span>01</span>
            <h3>Check achievements off</h3>
            <p>Select any achievement as you earn it. Your total and category progress update immediately.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Pick up where you left off</h3>
            <p>Progress is saved with localStorage. No account, sign-in, or cloud database is required.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Use verified source data</h3>
            <p>Names, descriptions, icons, and rarity figures come from Steam public achievement data.</p>
          </article>
        </div>
      </section>
      <section className="faq-section" aria-labelledby="faq-title">
        <p className="eyebrow">Quick answers</p>
        <h2 id="faq-title">No Asteroids achievement FAQ</h2>
        <details>
          <summary>How many achievements does No Asteroids have?</summary>
          <p>No Asteroids currently has 65 Steam achievements. This tracker uses the public Steam schema checked on December 2, 2026.</p>
        </details>
        <details>
          <summary>Does the tracker upload my progress?</summary>
          <p>No. Completed achievement IDs are stored only in your current browser. Clearing site data will remove that progress.</p>
        </details>
        <details>
          <summary>Are hidden achievements included?</summary>
          <p>Yes. Steam currently marks one achievement as hidden. You can include or isolate hidden achievements with the filters.</p>
        </details>
      </section>
    </main>
  );
}
