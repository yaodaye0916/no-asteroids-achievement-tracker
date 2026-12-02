import type { Metadata } from "next";

const title = "No Asteroids Second Wind Achievement & Emergency Ampoule Guide";
const description = "Learn where to find the emergency ampoule, how to trigger Second Wind, and what to do if you black out instead.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/achievements/second-wind" },
  openGraph: { type: "article", url: "/achievements/second-wind", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function SecondWindPage() {
  return (
    <main className="guide-page">
      <header className="guide-hero">
        <p className="eyebrow">Achievement guide · Second Wind</p>
        <h1>How to Unlock Second Wind in No Asteroids</h1>
        <p>Second Wind requires the emergency oxygen ampoule to activate during a mining shift. The developer confirmed the pickup location and the need to exhaust your normal air supply.</p>
      </header>

      <section>
        <h2>Where to find the emergency ampoule</h2>
        <p>Before leaving the ship, check the first-aid box in the hangar, to the left of the suit terminal. Collect the emergency ampoule before the shift. It is not a mining tool that you need to buy from the Workshop.</p>
      </section>

      <section>
        <h2>How to unlock Second Wind</h2>
        <ol>
          <li>Pick up the ampoule before deploying to the asteroid.</li>
          <li>Stay close to the lander while your regular oxygen runs down.</li>
          <li>Allow your normal oxygen to reach zero so that the emergency supply can activate.</li>
          <li>Return to the lander as soon as the reserve activates. A November 28 gameplay guide reports a 15-second reserve, so do not attempt this far from the hatch.</li>
          <li>Check Steam for Second Wind, and mark it complete in the tracker once earned.</li>
        </ol>
      </section>

      <section>
        <h2>Why did I black out instead?</h2>
        <p>An early bug could consume first-aid supplies prematurely. Update 1.0.8 addressed that issue. Update the game and collect a fresh ampoule immediately before the attempt instead of waiting another day aboard the ship. In multiplayer, avoid relying on a paused shift to drain oxygen: version 1.0.10 pauses oxygen consumption when everyone pauses. Version 1.0.12 delays the low-air warning for larger tanks. This affects the warning, not a confirmed change to the achievement trigger. The developer&apos;s earlier guidance requires depletion of the normal oxygen supply.</p>
      </section>

      <section>
        <h2>Does it work with No Rush and No blackouts?</h2>
        <p>The no-blackouts option exists in No Rush, but the developer&apos;s answer does not establish every mode-specific achievement rule. If the achievement does not trigger in that mode, try a standard campaign with the ampoule. Version 1.0.11 also changes the oxygen alarm in no-blackouts mode; silence alone does not prove the ampoule has activated.</p>
      </section>

      <section>
        <h2>Will it affect Wide awake?</h2>
        <p>An ampoule is intended to provide emergency air, but a failed attempt could cause a blackout. If you are pursuing a no-blackout run, use a separate save copy for this experiment.</p>
      </section>

      <section className="guide-sources" aria-labelledby="second-wind-sources">
        <h2 id="second-wind-sources">Sources and verification</h2>
        <ul>
          <li><a href="https://steamcommunity.com/app/5527800/discussions/0/572681713624444020/" target="_blank" rel="noreferrer">Developer response confirming the ampoule location and oxygen trigger</a></li>
          <li><a href="https://www.destructoid.com/how-to-unlock-second-wind-in-no-asteroids/" target="_blank" rel="noreferrer">Gameplay guide reporting the 15-second reserve and return route</a></li>
          <li><a href="https://steamcommunity.com/app/5527800/allnews/" target="_blank" rel="noreferrer">Official update history for versions 1.0.8–1.0.12</a></li>
          <li><a href="https://steamcommunity.com/games/5527800/announcements/detail/698782503191710464" target="_blank" rel="noreferrer">Official Update 1.0.12 announcement</a></li>
        </ul>
        <p>Checked December 2, 2026. Mode-specific eligibility and the precise unlock moment have not been independently tested by this site.</p>
      </section>

      <a className="guide-return" href="/#achievement-ACH_AMPOULE">Return to Second Wind in the tracker</a>
    </main>
  );
}
