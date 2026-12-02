import type { Metadata } from "next";

const title = "No Asteroids Lance or Slicer? Unlock Guide & Tool Comparison";
const description = "Compare the Lance and Slicer, their observed prices and reach, how to unlock them in the Workshop, and which mining style to choose.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/guides/lance-vs-slicer" },
  openGraph: { type: "article", url: "/guides/lance-vs-slicer", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function LanceVsSlicerPage() {
  return (
    <main className="guide-page">
      <header className="guide-hero">
        <p className="eyebrow">Tool guide · Late-game mining</p>
        <h1>No Asteroids Lance vs Slicer</h1>
        <p>The Lance and Slicer are late-game mining tools. The Lance is a sensible first choice if you prefer long-range, continuous excavation. The Slicer is worth considering if you want to cut broad sections of rock. This is a playstyle recommendation rather than a proven fastest route for every asteroid.</p>
      </header>

      <section>
        <h2>How to unlock the Lance and Slicer</h2>
        <p>The official 1.0.2 notes identify purchasing either Orbital Strike or Collapsar as an unlock route for the two tools. Check the Workshop after buying one of these ship weapons. Merely saving enough money for the mining tool may not make it appear. Later versions may offer other unlock routes; this guide does not claim the ship-weapon route is the only possible one.</p>
      </section>

      <section>
        <h2>Price and range comparison</h2>
        <p>The following figures were recorded from upgraded Workshop cards in gameplay published on November 26 and reported by a third-party guide. They are historical examples, not universal base statistics or measurements from version 1.0.12.</p>
        <div className="guide-table-wrap">
          <table>
            <thead><tr><th>Observed stat</th><th>Lance</th><th>Slicer</th></tr></thead>
            <tbody>
              <tr><th>Purchase price</th><td>$1,200,000</td><td>$1,200,000</td></tr>
              <tr><th>Damage</th><td>8.25</td><td>8.25</td></tr>
              <tr><th>Radius</th><td>3.3 m</td><td>1.2 m</td></tr>
              <tr><th>Rate</th><td>6.2/s</td><td>1.9/s</td></tr>
              <tr><th>Reach</th><td>60 m</td><td>40 m</td></tr>
              <tr><th>Observed sell price</th><td>$1,200,000</td><td>$1,200,000</td></tr>
            </tbody>
          </table>
        </div>
        <p>Upgrade levels affect displayed values. The source also observed a first Orbital Strike costing $300,000; with that example price, a first late-game tool would require a total of $1,500,000 before other expenses. Check your own Workshop prices and current upgrade levels before purchasing. Avoid using these sample rates as a damage-per-second ranking: cutting geometry and upgrades affect actual results.</p>
      </section>

      <section>
        <h2>Which tool should you buy first?</h2>
        <p>Choose the Lance if reach and rapid excavation matter most to you. Its alternate firing mode supports continuous mining; the official 1.0.2 notes describe switching firing modes with right-click using the default controls. Choose the Slicer if you prefer making planar cuts through the asteroid. The official November 25 update increased its cutting frequency, so launch-day comparisons may no longer apply.</p>
      </section>

      <section>
        <h2>Can you sell one and buy the other?</h2>
        <p>Hand tools can be sold through the Workshop. The November 25 update also prevents these two tools from becoming locked again after sale. Check the sale amount displayed in your own game before confirming. The full-price resale in the table is an observed example rather than an official guarantee.</p>
      </section>

      <section>
        <h2>Co-op and recent updates</h2>
        <p>Versions 1.0.7 and 1.0.9 improved responsiveness for guests using both tools. Version 1.0.11 allows crew bots to use them and adjusts Slicer audio. In version 1.0.12, the Slicer can fire without a target in range. This change does not establish a new Full toolbox unlock requirement. Earlier reports of poor co-op performance may not reflect the latest patch.</p>
      </section>

      <section>
        <h2>Full toolbox achievement</h2>
        <p>The official achievement asks players to buy every tool. Both late-game tools are relevant to the checklist. If the achievement remains locked after selling equipment, a community troubleshooting approach is to retain or repurchase the complete set. The exact simultaneous-ownership requirement has not been independently verified for version 1.0.12.</p>
      </section>

      <section className="guide-sources" aria-labelledby="tool-sources">
        <h2 id="tool-sources">Sources and verification</h2>
        <ul>
          <li><a href="https://steamcommunity.com/app/5527800/allnews/" target="_blank" rel="noreferrer">Official update history</a></li>
          <li><a href="https://steamcommunity.com/games/5527800/announcements/detail/698782503191710464" target="_blank" rel="noreferrer">Official Update 1.0.12 announcement</a></li>
          <li><a href="https://store.steampowered.com/news/app/5527800/view/698782503191707978" target="_blank" rel="noreferrer">Official November 25 tool update</a></li>
          <li><a href="https://cixgaming.com/articles/no-asteroids-lance-or-slicer/" target="_blank" rel="noreferrer">Third-party gameplay report and observed Workshop-card figures</a></li>
          <li><a href="https://noasteroidsdata.com/weapons/slicer" target="_blank" rel="noreferrer">Older third-party Slicer reference, retained only for comparison</a></li>
        </ul>
        <p>Checked December 2, 2026. The figures above are source-reported examples and were not measured independently by this site.</p>
      </section>

      <a className="guide-return" href="/#achievement-ACH_TOOLS">Return to Full toolbox in the tracker</a>
    </main>
  );
}
