import type { Metadata } from "next";

const title = "No Asteroids Hidden Achievement: Not in the Plan Guide";
const description = "Find the secret Steam achievement in No Asteroids, where to start the ship’s self-destruct, and whether it resets your campaign.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/hidden-achievements" },
  openGraph: { type: "article", url: "/hidden-achievements", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function HiddenAchievementsPage() {
  return (
    <main className="guide-page">
      <header className="guide-hero">
        <p className="eyebrow">Achievement guide · Spoilers optional</p>
        <h1>No Asteroids Hidden Achievement Guide</h1>
        <p>No Asteroids has one hidden Steam achievement in the verified 65-achievement list. The following solution contains a spoiler. If you would rather discover it yourself, return to the achievement tracker and keep hidden achievements concealed.</p>
      </header>

      <details className="spoiler-guide">
        <summary>Reveal the secret achievement</summary>
        <div>
          <p><strong>Not in the plan</strong> is awarded for initiating the ship&apos;s self-destruct sequence. Look for the Self-destruct section on the in-game ship controls screen, which also manages ship equipment. Select Start and allow the sequence to finish. A published gameplay guide reports that the ship refuses the command instead of destroying the vessel.</p>
        </div>
      </details>

      <section>
        <h2>Will self-destruct erase my save?</h2>
        <p>No campaign reset is expected from this particular in-game interaction. On November 25, Unruled Games explicitly reassured a player that the feature was harmless. If you want an extra precaution, the November 25 update added the option to duplicate a campaign from the Load Game menu.</p>
      </section>

      <section>
        <h2>What if the achievement does not unlock?</h2>
        <p>Confirm you are playing the full Steam game and that Steam achievements are available in your session. Use the control yourself rather than relying on another crew member. The latter is a precaution, not a confirmed co-op requirement. We have not independently tested this interaction in version 1.0.11.</p>
        <p>Return to the tracker to mark the achievement manually. The tracker does not automatically grant or sync Steam achievements.</p>
      </section>

      <section className="guide-sources" aria-labelledby="hidden-sources">
        <h2 id="hidden-sources">Sources and verification</h2>
        <ul>
          <li><a href="https://steamcommunity.com/app/5527800/discussions/0/572681713624353112/" target="_blank" rel="noreferrer">Developer response on the harmless self-destruct interaction</a></li>
          <li><a href="https://cixgaming.com/articles/no-asteroids-achievements/" target="_blank" rel="noreferrer">Published gameplay guide for the control location and result</a></li>
          <li><a href="https://store.steampowered.com/news/app/5527800/view/698782503191707723" target="_blank" rel="noreferrer">Official update adding campaign duplication</a></li>
        </ul>
        <p>Checked November 30, 2026. The gameplay interaction has not been independently tested by this site.</p>
      </section>

      <a className="guide-return" href="/#achievement-ACH_DESTRUCT">Return to the hidden achievement in the tracker</a>
    </main>
  );
}
