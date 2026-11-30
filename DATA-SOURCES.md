# No Asteroids achievement data sources

Last checked: 2026-11-28 (Asia/Shanghai)

Guide and patch-note research last checked: 2026-11-30 (Asia/Shanghai). The latest incorporated official release is version 1.0.11 from November 29, 2026. This content check does not replace the separate 2026-11-28 complete Steam schema and rarity snapshot.

## Primary source

- Steam App ID: `5527800`
- Public achievement page: https://steamcommunity.com/achievements/5527800
- Public schema page used for extraction: https://steamcommunity.com/stats/5527800/achievements/?xml=1
- Official global unlock-rate API: https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=5527800
- Steam schema version at extraction: `14`
- Steam schema hash at extraction: `2104938099`

The Steam page embeds the public achievement schema used by the current Steam achievements UI. The extracted fields are API name, internal key, English display name, official description, hidden/archive flags, and achieved/unachieved icon filenames.

Achievement icon URLs use Steam's current public asset path:

```text
https://shared.fastly.steamstatic.com/community_assets/images/apps/5527800/{filename}
```

The first achieved icon was checked directly and returned HTTP 200 with an `image/jpeg` content type.

## Secondary check

- SteamDB achievements page: https://steamdb.info/app/5527800/stats/

SteamDB independently listed 65 achievements on 2026-11-25. It is a secondary cross-check, not the canonical source in `data/achievements.json`.

## Current verification state

- 65 records were extracted.
- All 65 Steam API names are unique.
- All 65 Steam internal keys are unique.
- Steam marks exactly one achievement as hidden: `ACH_DESTRUCT` (`Not in the plan`).
- `globalUnlockPercent` is a complete, atomic Steam snapshot from 2026-11-28 and will change as more players unlock achievements.
- All 65 records have been placed into seven descriptive categories derived from their official names and descriptions. Category assignment is editorial organization, not a claim about hidden game logic.
- `unlockCondition` remains `null` until gameplay evidence is checked. Fourteen achievements currently have source-backed notes; official notes and community references are labeled separately, and uncertainty stays explicit.
- Official descriptions are preserved as source facts; they are not presented as independently verified strategy text.

The 2026-11-28 mechanical check returned exactly the existing 65 IDs from the official global-percentage endpoint, with no duplicate, missing, unknown, non-finite, or out-of-range values. The official schema still reports version `14` and hash `2104938099`, and its names, descriptions, visibility flags, archive flags, and icon filenames match the local dataset. Raw responses and retrieval metadata are retained locally under `.qa-artifacts/steam-check-2026-11-28/` and are excluded from Git.

## Next research task

Classify the achievements from their official descriptions, then investigate only the achievements whose official text is ambiguous or whose practical unlock requirements may differ from the displayed description. Record supporting URLs and keep uncertain claims marked as unverified.

## Guide research added on 2026-11-30

- Official update history: https://steamcommunity.com/app/5527800/allnews/
- Hidden achievement developer response: https://steamcommunity.com/app/5527800/discussions/0/572681713624353112/
- Second Wind developer response: https://steamcommunity.com/app/5527800/discussions/0/572681713624444020/
- Official campaign-copy update: https://store.steampowered.com/news/app/5527800/view/698782503191707723
- Official late-game tool update: https://store.steampowered.com/news/app/5527800/view/698782503191707978

Third-party gameplay references are labeled as source-reported observations in the published guides and are not stored as confirmed `unlockCondition` values.
