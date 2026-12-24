# Kiro 2: Divine Ascension — experimental edition
## Approved creative direction
- Pillars: Ultimate power fantasy, combat mastery, legendary boss encounters.
- Hybrid Divine Combat; accessible foundation, precise guard/counter, tactical skills and cinematic clashes.
- Hybrid Ascension + selected conditional Limit Breaks; permanent normal forms, hybrid activation, extreme milestone power with boss counterplay.
- Legendary Divine Encounters: readable patterns with bounded adaptive responses; phase thresholds and combat events; fixed power hierarchy; timing/power/energy clashes; boss-specific rewards; replay arena.
- Hybrid Divine Realms: evolving sanctuary, semi-open realms and hidden routes; fixed difficulties, story-driven changes, unique visual/audio/enemy/environment identities.
- Accepted recommended future progression: Divine Evolution System, milestone growth, unique character mastery trees, levels/skills/achievements, curated gear and relics, transformation mastery, minimal mandatory grind, flexible builds outside combat.
- Remaining creative decisions delegated: original character-driven mythology; contrasting realm and battle audio; accessible mobile UX; replayable enhanced bosses and optional challenges. Maintain player autonomy and avoid exploitative retention.
## First playable vertical slice
The existing Build 55/Age of Mastery campaign is retained. New Divine Sanctuary main menu opens a realm archive and separate Legendary Challenge Arena with 3 practice encounters (Guardian Angel, Demon Lord, Seneschal). Each normal trial unlocks an enhanced trial after victory and tracks best time. Trial sessions use isolated volatile storage, fixed builds and separate victory records; they never modify campaign slots. Existing campaign mastery bosses gain timed Guard, counter openings, bounded distance-based adaptation and compatible energy clashes. Trial-only conditional Ascension costs 60 energy, lasts 10 seconds and multiplies outgoing player attack power 2× (rebalanced from 12 s / 2.5×). These are provisional values for playtesting.
## Future production backlog
Expand the sanctuary as an actual explorable world hub; integrate curated relic rewards and full character mastery trees; map existing bosses into ranks, unique phase/trigger mechanics and bespoke story consequences; create additional regional enemy sets, environmental mechanics, secret routes and original score polish; improve campaign and NG+ progression pacing; add post-game gauntlets and build customization without replacing approved character art. Use feedback from the slice before expanding. This release does not implement every planned world or character overhaul.

## Second playable vertical slice — Divine Evolution
- Campaign-only, opt-in mastery paths for Kiro, Aurelith, Vaelzareth, Dravoryn, Nyxara and Nimbus (two nodes each, three ranks each). Earn two points for each distinct boss and discovered seal plus finite guard/clash milestone rewards; reset builds freely in the Atlas when no boss is active. No mandatory grind or baseline skill changes.
- Five boss-specific equippable relics with bounded bonuses. Existing eligible boss completion flags migrate into the journal; all new progression, equipment selections, seal discoveries and mastery records carry through New Game+.
- Six actual hidden realm seals, discovery rewards and lore fragments, persistent visual change after discovery, rank progression in the Sanctuary, and current-realm directional clues in the Atlas. No mandatory exploration gates.
- Campaign Divine Limit Break unlocks after remembering three distinct bosses: optional 60 energy, 10 seconds, +60% personal boss damage (rebalanced from +25%), and Divine Guard recharges in 2 s instead of 3.5 s while active. Triad trial Ascension remains separate, with its previously specified strong bonus.
- Three-stage Divine Circuit with fixed practice builds, partial recovery, energy carryover, distinct realm floor visuals and threshold-specific environment attacks. A complete circuit alone records victory; enhanced variants require a normal victory. Trials remain isolated from campaign saves.
- Still to develop and playtest: physically explorable sanctuary, broader story-based world evolution, new region enemy sets, more boss-specific story events, full music and narrative polish, progression balance and mobile full playthrough. Do not treat this slice as the final complete RPG.


## Final blow (Build k2-v67)
- Divine Guard, Divine Clash and Ascension / Limit Break are removed from campaign and trials; their buttons are hidden.
- Every boss stops at its last sliver of health (0.2% of max) and glows with a gold TAP ring. The player must tap it (F on keyboard) to deal the final blow; heroes and auto attacks cannot finish it. If the boss heals above 5%, the prompt clears until it is worn down again.
- The first time, the narrator and Aurelith teach the rule. Every 30 seconds of play without the final blow, a hero reminds Kiro more urgently (Vaelzareth, then Dravoryn, then Aurelith and Vaelzareth together).

- Build k2-v68: final blow plays 0.5 s of slow motion (game time x0.3), a FINAL BLOW! word and a Kiro line. A "N bosses ready" counter sits above Auto. For 6 s after a final blow every other boss counts as opened (Riftbreaker, Halo of Dawn). Mastery and relic texts were rewritten for final blows.
