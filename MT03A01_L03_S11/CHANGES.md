# MT03A01_L03_S11 — revise run 2026-12-07 · CHANGE CHECKLIST + SCORECARD

Sources:
- **(R)** = the pasted review, "Pedagogical review and revised lesson flow".
- **(D)** = `MT03A01_L03_S11_updated.pptx`: 18 pages, mock-ups plus speaker notes.
- **(F)** = `Feedback PPT.pptx`: the format to use for the review deck.

Engine mode: the kit engine is **read-only** (`2026.07.16i-r4-unified`). An ask that needs new engine behaviour is
built with the closest existing mechanic and written up as a spec for the dev team (README.md, "Engine specs" 1–10).

Status vocabulary:
- **✅ DONE** — implemented, with its proof.
- **⚑ FLAGGED-BACK** — built with an engine substitute, or decided without asking; needs your OK.
- **⏳ PENDING** — not yet done.
- **N/C** — the page asked for no change.

Where it lives: **card** = build script and art; **engine** = needs a dev-team change.
Proof shots: `_review_shots/NN_<TYPE>.png` (01 = landing, 02 = T1 … 24 = END).

**Receipt (verify_bundle --delivery):** `26 pass · 0 FAIL · 2 warn`
- WARN 1, mechanic variety: "PICK dominates (14/18 test slides)". The deck itself specifies 14 tap-to-answer items.
- WARN 2, speak-word: "12/18 word options lack a clip". Deliberate: WA1 must be silent (R), so wrong options carry no audio.

## General asks (review document, applied game-wide)

| # | Source | Ask (verbatim or close) | Where | What was done · proof | Status |
|---|---|---|---|---|---|
| 1 | R | Revised lesson flow: Title, T1–T5, G1–G5, P1–P6, END | card | 23 screens: Title · T1 · T2 · T3a/T3b/T3c · T4 · T5a/T5b · G1a/G1b · G2 · G3 + G3b · G4 · G5a/G5b · P1–P6 · END (card.json ids; shots 01–24) | ✅ DONE |
| 2 | R/D p1 | Title "बार-बार जोड़ से गुणा" | card | `title.hi`, tab title, landing (shot 01) | ✅ DONE |
| 3 | R/D p1 | Title VO "नमस्ते, दोस्त! जब हमें एक ही संख्या बार-बार जोड़नी हो, तो हम क्या कर सकते हैं? आइए, गुणा की मदद से इसे आसान बनाते हैं!" | card | `vo_landing`, verbatim (Superseded: row 70's voice) | ✅ DONE |
| 4 | D p1 | "Reveal pots, addition, then multiplication. Start after VO." | engine | strip shows pots → 3 + 3 + 3 + 3 → 4 × 3, but all at once; शुरू करें works during the VO (spec 9) | ⚑ FLAGGED-BACK |
| 5 | R | Interactions inside the tutorial; child creates equal groups; discovery, not demonstration | card | T1 child adds seeds, T3a/T3b questions, T4 picture choice, T5b total. **Decided without asking:** the lead's 3-phase contract says the tutorial is fully autonomous with no required interaction; the review asks the opposite. Followed the review. | ⚑ FLAGGED-BACK |
| 6 | R/D p2 | Contextual (courtyard) backgrounds that fade | card + engine | stand-in courtyard drawn behind Pari's pots (T2, T3c, T3 thumbs); fading needs spec 8 | ⚑ FLAGGED-BACK |
| 7 | R | Larger objects and equation fonts | card | all art redrawn bigger (shots 03, 06, 08, 16, 17) | ✅ DONE |
| 8 | R | Tiles only for interactive numbers | card | numbers in still pictures are plain coloured text; tiles only where the child taps | ✅ DONE |
| 9 | R | Keep the orange/blue/navy colour code; remove it gradually in practice | card | full colour in tutorial (T2, T3c, T5a), × factors only in guided (G3b, G5b), plain navy in practice (P1, P2) | ✅ DONE |
| 10 | R | Animations in sync with VO; do not reposition objects within one example | card + engine | no repositioning: pots at the same x on T2, T3a/T3b thumbs and T3c ✅; VO-synced animation needs spec 8 | ⚑ FLAGGED-BACK |
| 11 | R | Reveal options after the question VO; disable आगे and options during VO | engine | spec 6 | ⚑ FLAGGED-BACK |
| 12 | R | Tutorial replay repeats VO and animations | engine | 🔊 replays the VO only; spec 7 | ⚑ FLAGGED-BACK |
| 13 | R | WA1: wiggle + SFX, no VO | card + engine | pick screens: buzz + ✗, no voice (browser: T3a 1st miss played no clip, 2nd miss played `vo_hint_t3a`). Fill and sort screens speak their one wrong-try line on every miss (engine, spec 5). | ⚑ FLAGGED-BACK |
| 14 | R | WA2: short hint + visual highlight | card + engine | every question screen has a spoken hint ✅; the highlight needs spec 5 | ⚑ FLAGGED-BACK |
| 15 | R | WA3: explain, disable wrong options, hand nudge on correct | card + engine | every question screen has a reveal clip; with 3 options a child can miss only twice, so WA3 is never reached | ⚑ FLAGGED-BACK |
| 16 | R | Correct: glow + SFX + reveal the equation | card | picks: the correct option speaks the full equation (browser: T4 → `vo_cr_t4`) ✅; fill/sort say "शाबाश!" only, because the engine moves on 1.4 s after success | ⚑ FLAGGED-BACK |
| 17 | R | Idle 7 s: hand nudge | card | `scaffold_rules.nudge_timeout_ms` 9000 → 7000 in all phases (card diff) | ✅ DONE |
| 18 | R | Misconception table: corrective hints | card + engine | used as each screen's WA2 hint; one hint per screen, not per wrong option (spec 4) | ⚑ FLAGGED-BACK |
| 19 | R/D p18 | Celebration VO "शाबाश, दोस्त! अब आप एक ही संख्या को बार-बार जोड़ने के बजाय गुणा की मदद से कुल संख्या पता कर सकते हैं!" + OST "शाबाश! आपने गुणा करना सीखा।" | card | `vo_well_done` verbatim; CELEBRATION title + subtitle "3 + 3 + 3 + 3 = 4 × 3" (shot 24) | ✅ DONE |
| 20 | D p18 | "No claim of mastery beyond this skill." | card | the celebration names only this skill | ✅ DONE |

## Per deck page

| # | Page | Stage | Ask (verbatim from the notes; on-screen text in quotes) | What was done · proof | Status |
|---|---|---|---|---|---|
| 21 | p1 | TITLE | mock-up: pots, "3 + 3 + 3 + 3", "4 × 3", शुरू करें | landing strip pots / 3 + 3 + 3 + 3 / 4 × 3 (shot 01) | ✅ DONE |
| 22 | p2 | T1 | "परी के गमले"; OST "हर गमले में 3 बीज डालिए।"; VO as given; "tap or drag 12 seeds individually. Cap each pot at 3."; completion "बहुत अच्छे! अब सभी गमलों में बराबर बीज हैं।" | MAKE_SET, one pot. Browser: 3 adds → एक, दो, तीन, "कुल 3।", "बहुत अच्छे!" → T2. Four pots and a 12-seed tray need spec 1 (FILL_GROUPS). "अब सभी गमलों में बराबर बीज हैं।" now opens T2. | ⚑ FLAGGED-BACK · superseded by row 42 |
| 23 | p3 | T2 | OST "3-3 करके बीज गिनिए।"; VO as given; "Maintain pot positions. Each tap reveals running total 3,6,9,12 above pot and a 3 below. Then plus signs and total appear." | final-state picture (3/6/9/12 above, 3 below, 3 + 3 + 3 + 3 = 12); the voice counts because the pots can't be tapped (spec 2). VO wording changed: see "Changed beyond the deck". | ⚑ FLAGGED-BACK |
| 24 | p4 | T3 | "जोड़ से गुणा"; "Ask two questions before revealing factors"; VO as given; labels कितने गमले? / हर गमले में? / कुल बीज; "दोनों तरीकों से हमें 12 ही मिला।" (R) | T3a (3 / 4 / 12) → T3b (4 / 3 / 12) → T3c labelled 4 × 3 = 12 (shots 04–06) | ✅ DONE · T3a, T3b and T3c superseded by rows 52, 53 and 54 |
| 25 | p5 | T4 | "किस चित्र में सभी गमलों में बराबर बीज हैं?"; VO as given; "Choose right panel"; WA2 "दोनों गमलों में बीज गिनिए। क्या उनकी संख्या बराबर है?"; don't say unequal groups can never be multiplication | **Changed during verification:** the one-picture tap screen (TAP_IN_SCENE) overflowed the tutorial card and hid the question. It is now a two-picture question, "4 + 3" and "3 + 3 + 3 + 3" (shot 07). Browser: miss → `vo_try_t4` (the deck's WA2 line, the only possible miss), right → `vo_cr_t4` → T5a. | ⚑ FLAGGED-BACK · superseded by row 55 |
| 26 | p6 | T5 (optional) | "दीये सजाने के दो तरीके"; VO as given; 4 rows of 3 ↔ 3 rows of 4; "ask total; no formal commutativity term"; 7 / 12 / 15 | T5a picture with both arrangements → T5b pick 12 (shots 08–09). **Decided without asking:** kept the optional stage. | ⚑ FLAGGED-BACK · T5a superseded by row 56 · T5b by row 57 |
| 27 | p7 | G1 | "कुल मोतियों की संख्या को गुणा में लिखिए।"; tap groups (5, 10, 15); "? × ? = 15"; options 3/5/15 (reusable); WA2 "मालाएँ गिनिए और देखिए कि हर माला में कितने मोती हैं।" | G1a COUNT_TAP counts the strings 1, 2, 3 (spec 2 for 5, 10, 15); G1b fill ? × ? = 15, tray 15, 5, 3. Browser: miss → `vo_try_g1b`; 3 then 5 → "शाबाश!" → G2. Beads not on the fill screen, used tiles grey out (spec 3). | ⚑ FLAGGED-BACK · G1a superseded by row 58 · G1b by row 59 |
| 28 | p8 | G2 | "4 × 2 को जोड़ के रूप में लिखिए।"; 4 × 2 = ? + ? + ? + ?; options 4/2/8; WA2 "2 को 4 बार जोड़ना है।" | fill the 4 blanks, tray 8, 2, 4, 2, 2, 2 (tiles grey out, so 2 is given four times); no dot groups on the fill screen (spec 3) | ⚑ FLAGGED-BACK |
| 29 | p9 | G3 | "हर जोड़ को सही डिब्बे में रखिए।"; bins बराबर समूह / अलग-अलग समूह; 4 + 4 + 4, 3 + 5, 2 + 2, 5 + 3 + 5; "Reveal matching multiplication after correct sort"; WA2 "क्या हर समूह में बराबर चीज़ें हैं?" | SORT, then G3b: 4 + 4 + 4 = 3 × 4, 2 + 2 = 2 × 2 (shots 13–14) | ✅ DONE |
| 30 | p10 | G4 | "खाली जगहों के लिए सही संख्याएँ चुनिए।"; 6 + 6 + 6 + 6 + 6 = ? × ?; options 6/30/4/5; answer 5 × 6; two WA2 lines | fill (13 cells fit, thin margin); both hints are spoken together on every miss (spec 4) (shot 15) | ⚑ FLAGGED-BACK |
| 31 | p11 | G5 | "कुल कितने टमाटर हैं?"; VO as given; first 3 + 4 / 3 × 4 / 3 × 3, then 7 / 12 / 16; countable tomatoes | G5a pick 3 × 4 → G5b pick 12, same baskets (shots 16–17) | ✅ DONE |
| 32 | p12 | P1 | 7 + 7 + 7 + 7 → 4 × 7 / 4 + 7 / 3 × 7; WA2 "गिनिए, 7 कितनी बार जुड़ा है।" | pick (shot 18) | ✅ DONE |
| 33 | p13 | P2 | "5 × 3 को जोड़ के रूप में लिखिए।"; 5 + 3 / 3 + 3 + 3 + 3 + 3 / 3 + 3 + 3 + 3; WA2 "3 को 5 बार जोड़ना है।" | pick; option text redrawn tighter, about 31 px, the most a 170 px picture slot allows (shot 19) | ✅ DONE |
| 34 | p14 | P3 | "4 × 2 के लिए सही चित्र चुनिए।"; 4 groups of 2 ✓ / 2 groups of 4 / 3 groups of 2; WA2 "4 समूह ढूँढ़िए, जिनमें 2-2 बीज हों।" | picture pick; the engine shuffles the order (shot 20) | ✅ DONE |
| 35 | p15 | P4 | "हर जोड़ को उसके सही गुणा से मिलाइए।"; 8 + 8 → 2 × 8, 4 + 4 + 4 → 3 × 4, 6 + 6 + 6 + 6 → 4 × 6; "Drag or tap-match" | drag each card to its multiplication bin (shot 21) | ✅ DONE |
| 36 | p16 | P5 | "कुल कितने पौधे हैं?"; 5 rows of 4; options 9/20/16; WA2 "हर पंक्ति में 4 पौधे हैं। 4 को 5 बार जोड़कर देखिए।"; seedlings | pick with seedling rows (shot 22) | ✅ DONE |
| 37 | p17 | P6 | "6 पेंसिलों की कीमत कितनी होगी?"; 1 पेंसिल = 5 रुपये; 11/25/30 रुपये; "No object array"; WA2 "5 रुपये को 6 बार जोड़िए।" | pick; one pencil with a ₹5 tag, no array (shot 23) | ✅ DONE |
| 38 | p18 | END | "शाबाश, दोस्त!" · "बार-बार जोड़ से गुणा" · "3 + 3 + 3 + 3 = 4 × 3"; celebration SFX + confetti | CELEBRATION title + equation subtitle + chime (shot 24) | ✅ DONE |

## Follow-up request (chat)

| # | Source | Ask | What was done · proof | Status |
|---|---|---|---|---|
| 39 | chat + F | "improvise the PPT format as the attached one … provide visuals and recommendations as shown in the PPT" | `MT03A01_L03_S11_review.pptx` rebuilt in the Feedback-PPT layout, 24 pages, one per game screen. Each page has the teal title band, the game capture on the left with an "In this build" note, and a Recommendations table on the right. Teaching screens use Step / Voice-over / Visual-Animation; question screens use Que Explan / CR / WA1 / WA2 / WA3 / Idle (7s) plus the footnote. Every VO cell is read from card.json. Rendered through PowerPoint: no text overflow. Builder: `scripts/review_decks/build_review_MT03A01_L03_S11.py`. Old deck kept in `_revise_backup/`. | ✅ DONE |
| 40 | chat 2026-12-14 | "Apply the exact similar kind of layout of the title page, tutorials, guided screens and the practice screens, transitions screens with the pink colored hindi text and the buttons, the whole over all layout of this reference vercel file link" (https://mt03a01l02s07-file2.vercel.app/) | The reference build's shell now runs this lesson, unchanged: its `app.js`, `style.css`, Swiftie sprites, fonts, SFX and BGM. That covers the title page, the three pink phase-transition screens, the tutorial card, the guided / practice header (round Swiftie badge + pale-blue prompt pill, workshop wall), the round play and → buttons, and the celebration with the lip-synced Swiftie. The six mechanics this lesson uses are ported into it (see "Layout port 2026-12-14" below). Checked in headless Chrome: all 23 screens render; a scripted run through the whole lesson (wrong answers on T3a, G1b, G3, P1) reaches the end screen with no script errors; no 404s; it also opens from disk (file://). | ✅ DONE |
| 41 | chat 2026-12-14 | "Make ?dev=1 mode also for this file … just like the reference file given to access any page of this file" | `?dev=1` (or `?nav=1`) shows the reference's dev navigator, bottom right: ⌂ landing · ⏮ first · ◀ · a dropdown of all 23 screens ("1. T1 · MAKE_SET" … "23. CEL · CELEBRATION") · ▶ · ⏭ last · 🔊 mute · 16:9 frame. Same as the reference, it also adds the top banner (signal check at the end) and "⬇ results JSON" on the end screen. Children never see it: without `?dev=1` none of it runs. See "Dev mode 2026-12-14" below. | ✅ DONE |
| 42 | chat 2026-12-14 | "At page 1 T1 of this file make the exact same layout as shown in this figma reference" (Figma 6-5) "and the whole working flow of the page 1 T1 …" (6 steps; Figma 37-1000, 37-1194 / 1390 / 1591 / 1795, 58-2001, 66-2892, 66-2674; 13 voice clips; HI02H12's sounds and highlight; Pari blinks every 9 s) | T1 is now a narrated, animated tutorial built on the Figma frames. Pari and four pots (each lands with a thump), the seed packet pours 3 seeds into each pot (one drop sound per seed), a 3 over each full pot, the groups, then the pots seen from above with 3 + 3 + 3 + 3 = 12 → 4 बार 3 = 12 → 4 × 3 = 12. Every step runs on its voice line; आगे opens after the last line. Supersedes row 22. See "Page 1 (T1) rebuild 2026-12-14" below. | ✅ DONE |
| 43 | chat 2026-12-14 | "Replace all the following vos at page 1 T1 at their respective places": `audio_3 T1.wav`, `audio_4 T1.wav`, `audio_2 T1.wav`, `audio_1 T1.wav` | They are the recordings of deck steps 2–5 and replace the stand-ins. Matched by comparing their words with the other recordings: `audio_1 T1` = step 2 (`vo_t1_s02.wav`), `audio_2 T1` = step 3 (`s03`), `audio_3 T1` = step 4 (`s04`), `audio_4 T1` = step 5 (`s05`). Each animation was re-timed to its word: step 2 pots on "हर गमले" 0.79 s, 3 on "तीन" 1.98 s; step 3 on "तीन" 1.62 s, group ring on "एक समूह" 2.40 s; step 4 seeds pot by pot 0.28–2.36 s, the 3s on "तीन-तीन" 2.84 s, outlines from "यहाँ" 4.70 s, 4 on "चार" 6.16 s, outlines pulse on "बराबर" 6.48 s; step 5 pots on "कुल" 2.10 s. Checked in headless Chrome: each cue fires within 0.01 s of its word, no script errors. Nothing else changed. | ✅ DONE |
| 44 | chat 2026-12-14 | "At Page 1 T1 of this file make the following changes" (nine points: the four pots land together on one sound; no highlight or pop on Pari; no orange 4 / 3 bubbles on Pari's screen; the seeds drop from inside the packet, on their sound; in "हर गमले में 3 बीजों का एक समूह है।" no ring, the seeds lit with a slight pop of the pots; a soft glow and pop instead of the blue dotted outline; the seeds from above in the middle of the soil; in line 10 no "4 बार", no brace on the 3s, no arrow; in line 13 only + and × lit, with a pop and hold) | All nine done; the rest of the page is unchanged. See "Page 1 (T1) review 2026-12-14 (row 44)" below. | ✅ DONE |
| 45 | chat 2026-12-15 | "At Page 2 T2 of this file make the exact same layout as shown in this figma reference" (Figma 77-3111) "and the whole working layout …" (nine points: the tailor, the shop and the stands, landing like the pots on the plate sound, then `audio_4 T1`; `audio_2 T2`, then `audio_3 T2` with four buttons sewn onto each blazer, one blazer at a time, at Figma's places, on the scissors sound, and a 4 over each; the buttons lit in turn and a subtle highlight round each blazer, as for the pots; the view turns to Figma 82-3322 on `audio_6 T2`, as page 1's does; slide 3's recommendations 6–10 with `audio_7T2` … `audio_11 T2`; Figma 112-3820, with page 1's text sounds, text highlights and answer reveal; the tailor blinks and shows his scissors every 9 s) | T2 is now a narrated, animated tutorial on the three Figma frames; the rest of the lesson is unchanged. See "Page 2 (T2) tailor 2026-12-15 (row 45)" below. | ✅ DONE · ⚑ choices to check |
| 46 | chat 2026-12-15 | "At Page 1 T1 of this file make the following changes until the girl stays on the screen" (nine points: Figma 120-10's layout; the girl drops the seeds one by one in each pot, moves to the next pot after 3, then walks off to the right (Figma 120-400 / 594 / 787 / 983 / 1182 / 1387); sounds for the seeds and the pots; the same opening, voice lines and eye animation; on "उसने हर गमले में 3 बीज बोए।" the girl sows in place of the packet; the 3s over the pots as before; the sprite in `Animations/`; everything after the seeds as it was) | Pari (the girl of the sprite) now walks to each pot, drops its 3 seeds in one by one, each landing on its sound, and walks off to the right; then the 3s come up. The rest of the page is unchanged. (Superseded in part by row 64: her footsteps are heels from the user's recording, and the pots no longer light up on line 2.) See "Page 1 (T1) Pari sows 2026-12-15 (row 46)" below. | ✅ DONE · ⚑ choices to check |
| 47 | chat 2026-12-15 | "At Page 2 T2 of this file make the following changes until the tailor stays on the screen" (nine points: Figma 124-1596's layout; the tailor sews the buttons one by one on each blazer, moves to the next after 4, then walks off to the right (Figma 128-1825 / 2026 / 2226 / 2430, 129-2638 / 2850); sounds for the needle and the sewing; the same opening, voice lines and eye animation; on "उसे हर कमीज़ में 4 बटन लगाने हैं।" the tailor sews in place of the needle; the 4s over the blazers as before; the sprite in `Animations/`; everything after the buttons as it was) | The tailor (the man of the sprite) now walks to each blazer and sews its 4 buttons on, one by one. Each button lands on its snip as his needle goes through it, and he pulls the thread through after it. Then he walks off to the right, and the 4s come up. The rest of the page is unchanged. Replaces row 45's needle (line 3) and the tailor's scissors snip. See "Page 2 (T2) tailor sews 2026-12-15 (row 47)" below. | ✅ DONE · ⚑ choices to check |
| 48 | chat 2026-12-15 | "I have updated and changeed the gif and the sprite sheewt of the tailor in the animations folder … change the animation of the tailor with the whole same task but right now the tailor is not looking like walking and stiching in a proper manner", "dont add the buttons on the blazer while the tailor is trying his niddle in the button holes", "a properly synced and perfectly smooth animation of the tailor walking to each blazer and stoping on the perfect position … once the tailor moves to the next blazer then the buttons on the blazer should be visible", "while needling the button holes the perfect sound effect … in a very perfectly synced manner"; page 2 T2 only, the rest exactly the same | The tailor now uses the new sprite (`Animations/ … (1).png`). His standing foot stays planted as he walks, and he stops at Figma's five places. At each blazer his needle goes through the button's holes four times. Each pass has a needle tick as it goes in and a thread zip as it comes out, timed to its frame. No button appears while he sews. A blazer's 4 buttons come on hidden behind him as he walks on, so they are there once he has passed. The rest of the page is unchanged. Replaces row 47's sprite, walk and snips. See "Page 2 (T2) tailor, new sprite 2026-12-15 (row 48)" below. | ✅ DONE · ⚑ choices to check |
| 49 | chat 2026-12-15 | "In page 2 T2 of this file why the tailor is walking too slowly and why the animation is looking laggy and slow fix this the animation of the tailor should be smooth and perfect." | Why: each frame showed for 116.7 ms (8.6 frames a second, the GIF's pace), and his box moved only as each frame came up, in hops of about 11 px, standing still in between. Now he walks at 15 frames a second and sews at 12, and he moves on every screen frame: his body glides at one even pace while his legs lean slightly over the foot he stands on, so his feet still stay planted. Blazer to blazer takes 1.4 s (was 2.5 s); the whole tailor part takes 21.1 s (was 32.2 s). His stops, sounds, the buttons and the rest of the page are as in row 48. (Superseded in part by row 64: between blazers and walking off, his frames show for 3–6 screen frames, so his steps come evenly.) See "Page 2 (T2) tailor, smooth 2026-12-15 (row 49)" below. | ✅ DONE · ⚑ choices to check |
| 50 | chat 2026-12-15 | "Still the tailor in the page 2 T2 is showing a lot of movement while walking and not walking straight and why it feels like the tailor has stopped in between for a very short mini seconds? Fix this the tailor should not look like moving this much while walking", then "Still when the tailor is walking the head is showing some wiered movement of head and face like voble type. Fix this keep the head and the face stable while walking" | Why: the sprite draws his head swaying on his neck, up to 34 px from side to side each stride, and his upper body rising and falling 14 px, both in jumps as each frame came up. Twice a stride his face moved back a little, then lunged forward up to 8 px: that was the short stop. On top of that, the sprite draws his face turned a little differently on every walking frame, which was the wobble. Now all his walking frames have one head, his standing head. On his way it is held at one place over his body and moves forward evenly on every screen frame. His upper body rises and falls less (40% of the sprite's) and smoothly, and his strides are fitted evenly. Timing, stops, sounds, buttons and the rest of the page are as in row 49. See "Page 2 (T2) tailor, steady 2026-12-15 (row 50)" below. | ✅ DONE · ⚑ choices to check |
| 51 | chat 2026-12-16 | "Take the reference of this file and add the exact same transition screen of the chaliye sath mein karen with pink hindi texts and the exact same bird animation https://mt02a05l01s01-six.vercel.app/ before page 2 T10 in this reference file apply the exact same animation and the vo used there in this file after page 2 T2" | In the reference (MT02A05_L01_S01), the guided phase's bird screen "चलिए, साथ में करें!" is brought forward to after its page 1, before page 2 (T10), and is not played again before G1. This lesson now does the same after page 2 (T2), before T3a, using the reference's screen, bird, headline and voice line. The same bird file (byte for byte), the same frosted screen, the same pink headline (size, colour, stroke, place, the left-to-right wipe as "चलिए" is spoken) and the same hold and close timing, all measured against the live reference. Its voice is now the reference's `vo_pt_guided.mp3`. The bird screen before G1 is no longer shown (as in the reference); the start screen and the screen before P1 are unchanged. See "Bird screen after page 2 (T2) 2026-12-16 (row 51)" below. | ✅ DONE · ⚑ choices to check |
| 52 | chat 2026-12-16 | "At Page 3 T3a make the exact same layout as shown in this figma reference" (Figma 139-3185) "and the whole working flow of the page …" (the title bar without text, the table, the trays and the background first, without options; the trays land as the pots do, from a very short distance, on `freesound_community-cup-on-table-91925.mp3`; then `audio_G1 1`; the title's text synced with `audio_G1 2`; the three options one by one on `standard sfx_options_appear.wav`; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 4 of the review deck, with `audio_G1 3` … `audio_G1 6`; a minimal glow synced with the voice; the bird in the title bar's circle, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | T3a is now Figma 139-3185 on the whole stage: the room, the table and three trays of clay horses, the title bar with the reference's bird and speaker, and the options 4 + 4 + 4 / 3 + 4 / 3 + 3 + 3. The bar comes in empty and the trays land together on the cup's clink. `audio_G1 1` and `audio_G1 2` light the horses and trays on their words, and the title is written in word by word with `audio_G1 2`. Then the options pop in one by one on the options sound's pops. Correct (`audio_G1 3`), WA1 (`audio_G1 4`), WA2 (`audio_G1 5`), WA3 (`audio_G1 6`, the wrong options greyed, the reference's hand) and the 12 s idle pulse follow slide 4's Recommendations, with the reference's bird clips, sounds and confetti. The rest of the lesson is unchanged. See "Page 3 (T3a) trays 2026-12-16 (row 52)" below. | ✅ DONE · ⚑ choices to check |
| 53 | chat 2026-12-16 | "At Page 4 T3b make the exact same layout as shown in this Figma reference" (Figma 156-3453) "and the whole working flow of the page …" (the title bar without text, the table, the label bar without text, the bangle boxes and the background first, without options; the 3 boxes land as the pots do, from a very short distance, on `u_6kikvbcb6g-bangles-259574.mp3`; then `audio_ G2`; the text in the title bar and the label bar and the highlights on the bangles synced with `audio_ G2 2`; the three options one by one on `standard sfx_options_appear.wav`; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 5 of the review deck, with `audio_ G2 3` … `audio_ G2 6`; a minimal glow synced with the voice; the bird, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | T3b is now Figma 156-3453 on the whole stage, from the frame's own layers: the room, the table, three boxes of five bangles, the label bar "[ ] बार 5 = 15", the title bar with the reference's bird and speaker, and the options 3 / 5 / 4. The bars come in empty, and the boxes land together on the bangles' first jingle. `audio_ G2` and `audio_ G2 2` light the bangles and boxes on their words. The title and the label bar's parts come in as their words are spoken, and the blank pulses. Then the options pop in one by one on the options sound. Correct (`audio_ G2 3`: 5 + 5 + 5 under the boxes, the 3 flies into the blank), WA1 (`audio_ G2 4`), WA2 (`audio_ G2 5`), WA3 (`audio_ G2 6`, the wrong options greyed, the hand on 3) and the 12 s idle nudge (the hand on the blank, the instruction again) follow slide 5's Recommendations. The rest of the lesson is unchanged. See "Page 4 (T3b) bangles 2026-12-16 (row 53)" below. | ✅ DONE · ⚑ choices to check |
| 54 | chat 2026-12-16 | "At Page 5 T3c make the exact same layout as shown in this Figma reference" (Figma 167-3750) "and the whole working flow of the page …" (the title bar without text, the table, the label bar without text, the samosa plates and the background first, without options; the 5 plates land as the pots do, from a very short distance, on `freesound_community-plate-slide-over-table-84487.mp3`; then `audio_G3 1`; the text in the title bar and the label bar and the highlights on the samosas synced with `audio_G3 2`; the three options one by one on `standard sfx_options_appear.wav`; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 6 of the review deck, with `audio_G3 3` … `audio_G3 6`; a minimal glow synced with the voice; the bird, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | T3c is now Figma 167-3750 on the whole stage, from the frame's own layers: the room, the table, five plates of two samosas, the label bar "5 बार [ ] = 10", the title bar with the reference's bird and speaker, and the options 5 / 3 / 2. The bars come in empty, and the plates land together on the plate sound's clatter. `audio_G3 1` and `audio_G3 2` light the plates and samosas on their words. The title and the label bar's parts come in as their words are spoken, and the blank pulses. Then the options pop in one by one on the options sound. Correct (`audio_G3 3`: 2 + 2 + 2 + 2 + 2 under the plates, the 2 flies into the blank), WA1 (`audio_G3 4`), WA2 (`audio_G3 5`), WA3 (`audio_G3 6`, the wrong options greyed, the hand on 2) and the 12 s idle nudge (the hand on the blank, the instruction again) follow slide 6's Recommendations. This replaces the old T3c, a narrated scene naming 4 × 3 = 12; T3c is now a scored question. The rest of the lesson is unchanged. See "Page 5 (T3c) samosas 2026-12-16 (row 54)" below. | ✅ DONE · ⚑ choices to check |
| 55 | chat 2026-12-16 | "At Page 6 T4 make the exact same layout as shown in this Figma reference" (Figma 172-3978) "and the whole working flow of the page …" (the title bar without text, the table and the egg trays without text and the background first, without options; then `audio_G4`; the text in the title bar, the boxes below the trays and the highlights on the eggs and trays synced with `audio_G4 2 (1)`; the three options one by one on `standard sfx_options_appear.wav`; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 7 of the review deck, with `audio_G4 3` … `audio_G4 6`; a minimal glow synced with the voice; the bird, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | T4 is now Figma 172-3978 on the whole stage, from the frame's own layers: the room, the table, two trays of eight eggs, 8 + 8 below them, the title bar with the reference's bird and speaker, and the options 2 + 8 / 8 × 8 / 2 × 8. The empty title bar rises in over the room, the table and the trays. `audio_G4` lights the eggs and the trays on their words. `audio_G4 2 (1)` lights the trays, then each tray's eggs as its 8 comes in below it, then the + comes in (8 + 8), while the title is written in word by word. Then the options pop in one by one on the options sound. Correct (`audio_G4 3`: the trays, both 8s, then 2 × 8 moves below 8 + 8), WA1 (`audio_G4 4`), WA2 (`audio_G4 5`), WA3 (`audio_G4 6`: "2 बार 8" below 8 + 8, the wrong options greyed, the hand on 2 × 8) and the 12 s idle nudge (the hand over the options, the instruction again) follow slide 7's Recommendations. This replaces the old T4, a two-picture question on pots and seeds. The rest of the lesson is unchanged. See "Page 6 (T4) eggs 2026-12-16 (row 55)" below. | ✅ DONE · ⚑ choices to check |
| 56 | chat 2026-12-16 | "At Page 7 T5a make the exact same layout as shown in this Figma reference" (Figma 180-5) "and the whole working flow of the page …" (the title bar without text, the hanging rod and the flower necklaces on the wall and the background first, without options, the necklaces appearing once with a quick, smooth hanging animation; then `audio_G5`; the text in the title bar and the highlights on the flowers synced with `audio_G5 2`; the three options one by one on `standard sfx_options_appear.wav`; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 8 of the review deck, with `audio_G5 3` … `audio_G5 6`; a minimal glow synced with the voice; the bird, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | T5a is now Figma 180-5 on the whole stage, from the frame's own layers: the room, the rod with three garlands of eight marigolds hanging from it, the title bar with the reference's bird and speaker, and the options 3 + 8 / 8 × 8 / 3 × 8. The empty title bar rises in, and the garlands are hung on the rod one after another: each drops onto its hooks, its strings take the weight, and it sways to rest. `audio_G5` lights the garlands one by one on "3 मालाएँ". `audio_G5 2` lights them again on "हर माला में", then sends a glow along their flowers, one flower after another, on "8 फूल", while the title is written in word by word. Then the options pop in one by one on the options sound. Correct (`audio_G5 3`: the garlands one by one, an 8 in each, then the +s, 8 + 8 + 8, then 3 × 8 moves below them), WA1 (`audio_G5 4`), WA2 (`audio_G5 5`: the first garland's flowers, then the three garlands), WA3 (`audio_G5 6`: "3 बार 8" below 8 + 8 + 8, the wrong options greyed, the hand on 3 × 8) and the 12 s idle nudge (the hand over the options, the instruction again) follow slide 8's Recommendations. This replaces the old T5a, a picture of diyas set out two ways; T5a is now a scored question. The rest of the lesson is unchanged. See "Page 7 (T5a) malas 2026-12-16 (row 56)" below. | ✅ DONE · ⚑ choices to check |
| 57 | chat 2026-12-17 | "At Page 8 T5b make the exact same layout as shown in this Figma reference" (Figma 189-2) "and the whole working flow of the page …" (the title bar without text, the students on the ground and the background first, without options; then `audio_G6`; the text in the title bar and the highlights on the students synced with `audio_G6 2`; the three options one by one on `standard sfx_options_appear.wav`; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 9 of the review deck, with `audio_G6 3` … `audio_G6 6`; a minimal glow synced with the voice; the bird, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | T5b is now Figma 189-2 on the whole stage, from the frame's own layers: the school ground, fifteen children standing in three rows of five with their shadows, the title bar with the reference's bird and speaker, and the options 3 × 3 / 5 × 5 / 3 × 5. The empty title bar rises in over the ground and the children. `audio_G6` lights the three rows one by one on "बच्चे खड़े". `audio_G6 2` lights all the children on "कुल बच्चों" while the title is written in word by word. Then the options pop in one by one on the options sound. Correct (`audio_G6 3`: the rows one by one, a 5 over each, then the +s, 5 + 5 + 5, then 3 × 5 moves below it), WA1 (`audio_G6 4`), WA2 (`audio_G6 5`: the first row's children one by one, then the three rows), WA3 (`audio_G6 6`: "3 बार 5" below 5 + 5 + 5, the wrong options greyed, the hand on 3 × 5) and the 12 s idle nudge (the hand over the options, the instruction again) follow slide 9's Recommendations. This replaces the old T5b, a question on the diyas set out two ways; T5b still counts in the results. The rest of the lesson is unchanged. See "Page 8 (T5b) students 2026-12-17 (row 57)" below. | ✅ DONE · ⚑ choices to check |
| 58 | chat 2026-12-17 | "At Page 9 G1a make the exact same layout as shown in this Figma reference" (Figma 192-255) "and the whole working flow of the page …" (the title bar without text, the table and the background first, without options; then the text in the title bar and the label bar with its text synced with `audio_G7`; then the three option trays together, sliding smoothly and slowly up from the bottom to their places, synced with the sliding sound of page 1's change from the girl's view to the four pots; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 10 of the review deck, with `audio_G7 2` … `audio_G7 5`; a minimal glow synced with the voice; the bird, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | G1a is now Figma 192-255 on the whole stage, from the frame's own layers: the room, a long table, the title bar with the reference's bird and speaker, a white label bar with 4 × 3, and three trays of apples (4 plates of 4, 4 plates of 3, 2 plates of 5). The empty title bar rises in over the room and the table. `audio_G7` brings the label bar and its 4, × and 3 on "यहाँ 4 गुणा 3" and writes the title in word by word. Then the three trays slide up together from below on page 1's slide sound. Correct (`audio_G7 2`: the label's 4 and 3, the four plates one by one, then the apples in each), WA1 (`audio_G7 3`), WA2 (`audio_G7 4`: the label's 4 and 3, then the tapped tray's apples and plates), WA3 (`audio_G7 5`: 4 × 3's plates one by one, the wrong trays greyed, its apples, the hand on it) and the 12 s idle nudge (the hand over the trays, the instruction again) follow slide 10's Recommendations. This replaces the old G1a, tapping three strings of beads to count them. The rest of the lesson is unchanged. See "Page 9 (G1a) trays 2026-12-17 (row 58)" below. | ✅ DONE · ⚑ choices to check |
| 59 | chat 2026-12-17 | "At Page 10 G1b make the exact same layout as shown in this Figma reference" (Figma 198-499) "and the whole working flow of the page …" (the title bar without text, the table and the background first, without options; then the text in the title bar and the label bar with its text synced with `audio_G8`; then the three option trays together, sliding smoothly and slowly up from the bottom to their places, synced with the sliding sound of page 1's change from the girl's view to the four pots; correct, wrong 1–3 and 12 s of inactivity as in the Recommendations of slide 11 of the review deck, with `audio_G8 2` … `audio_G8 5`; a minimal glow synced with the voice; the bird, the speaker icon, the bird's reactions, the hand nudge, the correct / wrong sounds and the confetti from https://mt02a05l01s01-six.vercel.app/; the rest of the file exactly the same) | G1b is now Figma 198-499 on the whole stage, from the frame's own layers: Figma's sky blue, the long table (page 9's), the title bar with the reference's bird and speaker, a white label bar with 5 × 2, and three trays of laddoo boxes (2 boxes of 2, 5 boxes of 3, 5 boxes of 2). The empty title bar rises in over the sky and the table. `audio_G8` brings the label bar and its 5, × and 2 on "यहाँ 5 गुणा 2" and writes the title in word by word. Then the three trays slide up together from below on page 1's slide sound. Correct (`audio_G8 2`: the label's 5 and 2, the five boxes one by one, then the laddoos in each), WA1 (`audio_G8 3`), WA2 (`audio_G8 4`: the label's 5 and 2, then the tapped tray's laddoos and boxes), WA3 (`audio_G8 5`: 5 × 2's boxes one by one, the wrong trays greyed, its laddoos, the hand on it) and the 12 s idle nudge (the hand over the trays, the instruction again) follow slide 11's Recommendations. This replaces the old G1b, filling ? × ? = 15 for the beads. The rest of the lesson is unchanged. See "Page 10 (G1b) trays 2026-12-17 (row 59)" below. | ✅ DONE · ⚑ choices to check |
| 60 | chat 2026-12-17 | "The file is loading with some glitch and lag this should not be there and the whole file should load and open very smoothly and perfectly synced." | The load was profiled in Chrome, over http (as live) and from the disk (file://), and four causes were fixed. Nothing on screen looks different. (1) The screen stood still for ~0.22 s the moment the loader lifted: the first draw of Swiftee's wave sheet (3360 × 3300) decoded it on the main thread. It is now decoded under the loader, and his first frame is in place before the loader goes. (2) The cover's board ran ~0.25 s ahead of the greeting. It now follows the greeting's own clock (measured within ±0.02 s). (3) From the disk, pages 1 and 2 each stood still for ~0.17 s as they opened, while their sprite sheets were decoded on the main thread. There, the sheets are now decoded under the loader. (4) Swiftee's sheet was downloaded twice, and the old animated wave (0.64 MB, only a fallback) held up the loader. Now there is one download, and the fallback comes with the rest of the lesson. Measured after: no freeze after the loader, on the landing or any page (no main-thread task over 0.1 s; the longest seen was 78 ms). With the sound stubbed out, the landing has no frame gaps after the lift, and pages 1–22 have none as they open. All 23 pages open without errors in both HTML files. See "Smooth loading 2026-12-17 (row 60)" below. | ✅ DONE |
| 61 | chat 2026-12-18 | "At page 9 G1a and 10 G1b why at the right and the left ends of the table it looks like some other table is visible?? it should not look like some other table is visible at both the ends on these page, use the exact same figma layout i have given" (Figma 192-255, 198-499; "Rest keep everything exactly the same in this file.") | The cause was outside the 16:9 frame. On a screen of another shape, the bands round the stage show the stage's backdrop mirrored at its edges, and on pages 9 and 10 the table is in that backdrop. So each band showed the table flipped: a second table met this one in a notch at its left and right ends (and on a 4:3 screen a flipped table lay under it). The bands now carry on the room (page 9) or the sky blue (page 10) as before, and the one table runs on into them unflipped, at Figma's place and size. Past the frame's edges there are only this table's own ends (and, below it on a 4:3 screen, its front edge and legs), with the room or the sky round them. Inside the frame nothing changed: the table area at 1333 × 750 is pixel for pixel as before, as in Figma. See "Pages 9 and 10 table ends 2026-12-18 (row 61)" below. | ✅ DONE |
| 62 | chat 2026-12-18 | "At Page 11 G2 make the exact same layout as shown in this Figma reference" (Figma 219-2) "and the whole working flow of the page …" (the title bar without text; page 10's table leaving with the page-change sound used between pages 9 and 10; the options coming in with a shuffle between the rows, in sync with `freesound_community-whoosh-6316.mp3`, and Figma's background; `audio_11 G2` with the title's text in sync; a 2 s tutorial swipe with a dotted navy line between the correct matches; matching only from the left options to their right matches, the attached rope as a string between the holes, a knot on a right match, back with the right option's wiggle and the wrong sound on a wrong one; `freesound_community-hamp-rope-creaks-49202.mp3` at 65% as the string is drawn; a little green glow with the correct sound, confetti at the end; Correct, WA1–WA3 and 12 s idle as slide 12's Recommendations with `audio_11 G2 2` … `6`; the bird, speaker, hand, reactions, confetti and sounds from https://mt02a05l01s01-six.vercel.app/; "Rest keep everything exactly the same in this file.") | G2 is now the Figma frame 219-2: three additions (7 + 7 + 7, 4 + 4 + 4 + 4 + 4, 6 + 6) to be tied to their forms (4 के 5 समूह, 2 X 6, 3 बार 7) with a rope, from a hole on the addition to a hole on its form. Page 10 slides out with its table on the page-turn swish. The empty title bar comes in as page 10's sky turns to Figma's pink. The six cards come up stacked and shuffle into place in three moves, each on the whoosh. The instruction writes the title in word by word, lighting the additions, the forms and the holes as it names them. A 2 s hand swipe draws the dotted navy line from 7 + 7 + 7 to 3 बार 7, then the child drags. The rope follows the finger with the creak and drops into a form's hole when over it. On a right match it ties a knot at both holes, with the correct sound and a short green glow; on a wrong one it springs back with the form's wiggle and the wrong sound. The last match brings the confetti, and G3 follows. WA1–WA3 (per addition) and the 12 s nudge follow slide 12. (Superseded in part by row 63: no knots; the rope goes into a form's hole only when let go on the right one; thinner; the shuffle slower and its whoosh softer.) See "Page 11 (G2) match 2026-12-18 (row 62)" below. | ✅ DONE · ⚑ choices to check |
| 63 | chat 2026-12-18 | "At Page 11 G2 of this file, instead of making a knoe in the holes of the options the string should go inside the hole only when correctly attempted. and originate from inside the hole only of the left options, reduce the thickness of the string connecting the options perefectly. Reduce the speed of the shuffel of the options and also the sound effect volume of the shuffel by 20 %. Apply all these changes at page 11 G2 in aperfect and smooth manner. Rest keep everything exactly the same in this file." | No knots any more. The rope now comes up out of the addition's hole: that end sits down inside the hole, which shows dark round it, and the rope narrows and darkens as it goes in. While the rope is held, its other end stays with the finger; it no longer drops into a form's hole when it is over the form. Let go on the right form, the end glides on to that form's hole (0.2–0.4 s, slowing as it arrives) and sinks into it, with the correct sound and the short green glow as before. Let go on a wrong form or anywhere else, it slides back down into its own hole, as before. The rope is thinner: 10 px (was 15). The shuffle is 20% slower: each move takes 0.525 s (was 0.42 s) and the moves start 0.6 s apart (was 0.48 s), on the same curve, so every speed in it is 80% of what it was. A card jumping two rows now swings round on a smooth arc. The whoosh plays at 56% (was 70%, so 20% softer). The line, the tutorial and the matching come 0.35 s later, after the longer shuffle. Nothing else changed. See "Page 11 (G2) rope into the hole 2026-12-18 (row 63)" below. | ✅ DONE · ⚑ choices to check |
| 64 | chat 2026-12-18 | "At Page 1 T1 of this file when उसने हर गमले में 3 बीज बोए। vo comes at that time dont highlight and pop the pots. At Page 1 T1 apply this shound effect completely synced with the walking of the girl" (`freesound_community-walking-in-heels-95578.mp3`, on the Desktop) "but at 70% sound volume and synced perfectly. At page 2 T2 of this file adjust the pacing of the tailor such that when the tailor moves from one blazer to another then its movement should appear stable and smooth, right now it feels like the tailor is stopping for a very short duration while walking , he should walk smoothly and continuously until the next blazer is reached. Apply this very carefully and perfectly. Apply all these changes in a very perfect and smoothly synced manner at these pages in this file. Rest keep everything exactly the same in this file." | Page 1: on line 2 the pots no longer light up or lift (line 1's highlight is unchanged). Pari's footsteps are now heels on the floor: four heel strikes cut from the user's recording, used in turn, one on each frame her foot comes down on, where her steps were. A full step plays at 70%; her lighter steps (stepping off, her feet coming together) and the fade as she walks off stay in proportion. Each click starts early by the device's sound delay, so it is heard as her foot is seen to land (measured within one screen frame, also with a 150 ms delay simulated). Page 2: the short stop was in the rhythm of his stride. The sprite has two near-identical frames with both feet down (10 and 1), so between blazers his steps came 0.27, 0.4 and 0.27 s apart. Only how long each frame shows has changed: his steps now come evenly, 0.3 s apart. Each way still takes 1.33 s, so he reaches each blazer, sews, and the buttons come on (hidden under him) as before. Walking off, his steps are evened out the same way at his own pace (0.33 s), and his part ends when it did. Nothing else changed. See "Pages 1 (T1) and 2 (T2): heels, pots, pace 2026-12-18 (row 64)" below. | ✅ DONE · ⚑ choices to check |
| 65 | chat 2026-12-19 | "At Page 12 G3 of this file make the exact same layout as shown in this Figma reference" (Figma 284-2829) "and the whole working flow of the page …" (the desk landing on `Machine lands.mp3` like the pots and plates, from a very short height; "रॉकेट उड़ाएँ!" coming up in pixels on its screen in 2 s, on its sound, and staying; hi02 page 16's bird, in and out with its sound, with `audio_ 12 G3 1.wav` and the six rockets coming up on the screen (254-2); the green Power On button with the tapping hand and a slow green blink, a slight spotlight on the bird and the button; on its tap the desk processing, a battery, the red rocket (267-1183) scanned with a mesh, all within 5 s; the camera to the window (260-232) and in to the full screen (260-420, 260-783, 275-201); the tray of batteries dropping as mt02 page 20's score board; `audio_ 12 G3 2.wav`; the options on the earlier pages' sound; 12 s idle; Correct, WA1–WA3 as slide 14 of the review deck, with `audio_ 12 G3 5 / 4 / 3.wav`; the batteries into the rocket pair by pair, the slots closing, the tray leaving; the tower preparing, the rocket's light, "तीन, दो, एक" as mt02's "मछली पकड़ो"; the launch into space (275-2, 275-417, 277-974, 275-604) and the zoom out (276-787, 277-1705, 277-1521); "Rest keep everything exactly the same in this file.") | G3 is now the page the frames describe, a new page type (G3_ROCKET) drawn on the whole stage as pages 3–11, from the Figma frames' own layers and the user's "Rocket Game Sound effects", every step on its sound or its voice line (times below). The old sort page (SORT_VACHAN) stays for P4. Proof: played through in headless Chrome over http and from the disk, at 16:9, 4:3 and a 19.5:9 phone, with three wrong taps, 12 s of stillness and the right one: no console errors, and every cue in the run's log within a frame or two of its time. The frames match 284-2829, 254-2, 275-201, 275-604, 276-787, 277-1705 and 277-1521. Section below. | ✅ DONE · ⚑ choices to check |
| 66 | chat 2026-12-20 | "At Page 12 G3 of this file I have updated the size of the options and the font text in them as shown in this figma reference" (Figma 275-201) "these options should appear of this exact size and the font size as shown at this exact positions and placement keeping the sound effects, animations … Also, at page 12 G3 of this file, when the tray is disappearing, before the rocket launch, its not happening completely synced with the sound effect so, fix that also." ("rest keep everything exactly the same in this file.") | The options are Figma's new ones: 315×137 pills (were 351×153) at x 83 / 509 / 935, y 546, a 7 px white edge (was 9), the numbers at 65 px (were 70), + x = at 60 px, set line by line as Figma sets them. Measured against Figma's render: the pills to the pixel, the words' ink within 1 px. Their sounds and animations are unchanged. The tray now leaves on its swoosh: a 5 px dip, then up off the screen, fastest on the swoosh's peak and gone 0.16 s into it (it used to play its drop backwards: a second of bobbing, then away after the sound had ended). Section below. | ✅ DONE |
| 67 | chat 2026-12-20 | "At Page 12 G3 of this file I have updated the size of the options and the font text in them as shown in this figma reference" (Figma 275-201, changed again since row 66) "these options should appear of this exact size and the font size as shown at this exact positions and placement keeping the sound effects, animations, rest keep everything exactly the same in this file." | The options follow Figma's new version: 315×128 pills (were 137 high) at x 85 / 509 / 933, y 555, every glyph at 60 px (the numbers were 65), the spaces 75 px, the line centred at y 619. Measured against Figma's render: the pills to the pixel, the words' ink within 1 px. Sounds, animations and everything else unchanged; card.json, both HTML cards, version `l3s11-20261220c`. Previous files: `_backup_2026-12-20_before_g3_options_v2/`. | ✅ DONE |
| 68 | chat 2026-12-20 | "At Page 3 T3a, 4 T3b, 5 T3c, 6 T4, 7 T5a, 8 T5b of this file I have updated the sizes of the options and the font text in them as shown in these figma references" (139-3185, 156-3453, 167-3750, 172-3978, 180-5, 189-2) "… At Page 11 G2 … (219-2) Also adjust the thickness of the string matching these options accordingly … At Page 12 G3 of this file I have updated the size of the options, rocket, the rocket after the battery slots gets closed and the flying rocket …" (275-201, 275-2, 275-417, 277-974, 275-604, 277-1705, 277-1521) "… keeping the sound effects, animations, rest keep everything exactly the same as of now in this file." | Each page's options (and page 12's rocket) now follow its updated frame, read again from Figma; sounds, animations and timings unchanged. Measured in Chrome against Figma's own renders: every option's edges to the pixel and its words within 1 px on pages 3–8, 11 and 12; page 12's rocket row for row, its flying rocket within 1 px in 277-974 and 275-604. Page 11's rope 7.5 px (was 10) for its new 30 px holes. Each page played to its right answer with no errors. Section below. | ✅ DONE · ⚑ one choice to check |
| 69 | chat 2026-12-20 | "In this file make the following changes : 1. At Page 2 T2 of this file replace the sound of the tailor walking with this sound effect perfectly synced with the walk of the tailor" (`dragon-studio-footsteps-on-wood-397989.mp3`) "2. At page 3 T3a … Remove the pop and highlight of the toys in the try for the first time only when synced with हर ट्रे में 4 खिलौने हैं। … In the case of 12 seconds of complete inactivity from the user end, repeat the VO of the question also which properly synced existing highlight and pulsating animation of this file. 3. At page 4 T3b … Remove the hand nudge on the options in the case of 12 seconds of complete inactivity … the options should show the exact same pulsate animation of all the options just like page 3 T3a with the best suitable colour of the highlight animation on the options on that page and completely synced with the vo of the question … remove the plus sign which comes between the bangle boxes on the table … there should not be any inactivity vo repeat after the hand nudge has appeared on the correct option" (the same asks for pages 5–10) "7. At page 8 T5b … remove the plus sign, 5s and 3s and also 3 bar 5 and 3 x 5 synced with the vo and the animations from the screen … 10. At page 12 G3 … don't make another pop after pulsating animation along with the synced highlight … Reduce the size of the animated yellow colored hindi text font of ek, do, teen in the countdown … 11. From page 3 to page 11 the text in the title bar show not come with one word by word animation … the whole text in the title bar should come at once completely synced with the vo and appearing animation and the text appearing sound effect used in this file. 12. From pages 3 to page 11 when the user taps on the speaker button icon, then the vo of the title bar texts synced should be played every time … Rest keep everything exactly the same in this file." | Page 2 walks on four steps cut from the user's file, each heel strike on the frame his foot lands on (measured: 23 steps, 267–334 ms apart, from the server and from disk). Pages 3–11: the whole title comes in on its first word with the lesson's text pop (measured: every word in the same frame, the pop with them); the speaker always says the title's line with its highlights (measured after each wrong tap). Pages 3–10: 12 s of stillness says the question again with all the options pulsing (page 3's pulse, each page's own glow) from its first word to its end - no hand; once the hand is on the right answer nothing more is said (measured: no line in 14.5 s). Page 3's first question line lights nothing up. Pages 4 and 5: no + signs; page 8: nothing written out. Page 12: its idle pulse without the options' pops; the count's words 84 px (were 112). No errors from the page. Section below. | ✅ DONE · ⚑ three choices to check |
| 70 | chat 2026-12-26 | "At the title page of this file make the exact same screen layout inside the white frame as shown in this figma reference" (Figma FLN-by-MJ-G3, 9-214) "and make the placement of the standing bird and the speaker button near it exactly the same as of this reference file" (mt03a01l01s05-file1) "and add a stylish designer text बार-बार जोड़ से गुणा of the best suitable color and font size as per the background of this type as shown in this reference file" (mt02a05l01s01-six) "… completely synced with this vo in the bg" (audio_1.wav) "and add a best suitable animation of 3 multiplied by 3 = 9 and highlighting the pomegranates and the baskets also with a subtle best suitable highlight and synced with the vo on the table shown and then the exact same play button as of this reference file will appear" (mt03a01l01s05-file1) "and rest keep the whole flow exactly the same after pressing the play button in this file." | The title page is the frame's room: the table with three baskets of three pomegranates, at Figma's own places and sizes. The bird, the speaker and the play button stand where the reference has them. The title pops in word by word on "नमस्ते दोस्त!" in gold and plum lettering; on "आज हम" the baskets light up, on "जोड़ की मदद" their pomegranates, on "से गुणा करना सीखेंगे" 3 × 3 = 9 is finished on the table; the play button comes as the voice ends. Measured: every beat within 0.05 s of its word, first play and speaker replay; the scene on Figma's render (0.17% of its pixels off by more than 24 of 255, hairline edges). After the play tap everything is as before. Version `l3s11-20261226a`. Previous files: `_backup_2026-12-26_before_title_page/`. | ✅ DONE · ⚑ the title's and the digits' colours, the digits' place: see "Decided without asking" |
| 71 | chat 2026-12-26 | "Instead of the 3 baskets make these three plates of the pomegranates , on the same table" (Figma FLN-by-MJ-G3, 528-8) ", also reduce the font size of the title text and make the title text as बार बार जोड़ना , गुणा करना है। … also make it a very little less bolder than this right now , make the standing bird, placement of the standing bird and the speaker button near it exactly the same as of this reference file" (mt03a01l02s07-file2) "make 3 , 3 and 9 of one colors and design style and the signe of plus , multiply and the equakls to of one color … make 3 + 3 + 3 = 9 also with animation completely synced with the vo of the bg before and then change it to 3 x 3 = 9 on the same table with an appropriate animation. Also make the digits and the symbols also clearly visible on the table by adjusting the sizes , design effects and the colors on this table." | Three wooden plates of three pomegranates stand where the baskets were, at Figma's own places and sizes. The title is "बार बार जोड़ना, गुणा करना है।", 68 px (was 100) and one weight lighter. The bird is the reference's own clip, in the reference's place with its speaker. On "आज हम" a 3 stands up in front of each plate, on "जोड़ की मदद" they become 3 + 3 + 3 = 9, on "गुणा करना सीखेंगे" the sum folds up into 3 × 3 = 9. All digits are plum, all signs red, with a white edge and a dark line. Measured: every beat within 0.04 s of its word, first play and speaker replay; the scene on Figma's render (0.10% of its pixels off by more than 24 of 255); the digits stand out from the wood at 5.8 : 1 (before: 1.1 and 2.2). After the play tap everything is as before. Version `l3s11-20261226b`. Previous files: `_backup_2026-12-26_before_title_plates/`. | ✅ DONE · ⚑ the title's comma, the colours of digits and signs: see "Decided without asking" |
| 72 | chat 2026-12-26 | "Dont make the text in the title page showing bouncing animation again and again it should onlly happen once synced with the audio and also still the multiply , plus and the equal to signs are looking odd inn colors and the digits also on the title page so change them and theire sizes are also looking big , so fix this also." | Each word of the title, each digit and each sign now comes in once, on its beat, and is still from then on. Nothing plays before the voice: where the browser refuses sound, the title and the plates stand still until the first tap, and everything then plays with the voice, once. The digits are the lesson's own flat navy, 64 px (42 px tall; before 75 with their edges); the signs are one deep rust. Measured: every word, digit and sign moves once, within 0.04 s of its word; on the speaker's replay the title does not move at all. Contrast with the wood 8.5 : 1 and 4.6 : 1 (before 5.8 and 3.2). After the play tap everything is as before. Version `l3s11-20261226c`. Previous files: `_backup_2026-12-26_before_title_calm/`. | ✅ DONE · ⚑ the two colours, the wait for the first tap: see "Decided without asking" |
| 73 | chat 2026-12-26 | "बार बार जोड़ना , गुणा करना है। Place the coma sign in the title page text in this way , right now it looks very sticked to जोड़ना and rest keep everything exactly the same in the title page of this file. After pressing the play button apply the exact same vo of the transition screen also to the pink colored hindi text page as of this reference file" (mt03a01l02s07-file2) "Rest keep everything exactly the same in this file." | The comma stands clear of जोड़ना, a space on each side, as typed; the title is 21 px wider for it and still centred. The screen after the play button ("चलिए, शुरू करें!") has the reference's own voice clip, and its pink line comes in at the reference's time. Measured: the clip is the reference's sample for sample (within 1 of 32,768); the pink line comes in at 3.06 s of it (the reference: 3.05), the screen goes 0.36 s after the voice ends, as there. The title page's timing and everything after the screen are as before. Version `l3s11-20261226d`. Previous files: `_backup_2026-12-26_before_title_comma/`. | ✅ DONE |
| 74 | chat 2026-12-26 | (Figma 535-28) "Now make this exact same layout at the title page in the white frame and adjust the same title text font, size and the placement accordingly and also add a very smooth eyes blinking animation of this standing girl show and this eyes blinking animation of this girl should repeat after every 10 seconds but the animation should be made with very smooth and perfection. and rest keep everything exactly the same in this title page of the file. Rest keep everything exactly the same in this file." | The girl stands at the right end of the table, exactly where she lies over the frame in Figma, and the table is 1 px further left, as there. The title keeps its lettering at 56 px (was 68), over the middle of the table and as wide as its far edge, 40 px clear of her hair. She blinks every 10 s: her lids are drawn anew on every screen frame, in her own skin and lash colours. Measured: 0.15% of the pixels inside the frame differ from Figma by more than 24 of 255; blinks 10.000 s apart, every frame on time, the lid moving at most 1.8 px from one to the next; the title, the sums and the voice timed as before. Version `l3s11-20261226e`. Previous files: `_backup_2026-12-26_before_title_girl/`. | ✅ DONE |
| 75 | chat 2026-12-26 | "At Page 1 T1 of this file apply these font sizes and the placements of the numbers after the girl's screen as shown in this figma reference , the boxes behind the numbers , the sizes of the numbers , and the placements of the pots" (482-479) "but the sound effects , animations will remain the same as of now , similarly the blazers transition screen after the tailor screen at page 2 t2 in this file apply the positioning , the white boxes , the placements of the blazers and the number sizes" (481-46, 82-3322) "and the speaker button icon near the standing bird should be the exact same as of this reference file" (mt03a03l03s03) "at both these pages. At page 3 t3 a replace the 3 three trays with these 3 trays … At Page 4 T3b replace the bangle box with this bangle box" (four pictures) "… At Page 7 T5a replace the garlands with these three garlands as shown in this figma reference" (486-1354) "… with the exact same animations , sizes and the sound effects as of now and at the exact positioning and the placement." | Pages 1 and 2, seen from the top: pots, blazers, white boxes, 75 px digits and signs stand where Figma has them, and the bird's speaker is the reference's in size, place and look. Page 3 has the three new trays and their horses, page 4 the new bangle box, page 7 Figma's three flower garlands, each on its own hook. Sounds, voice lines and animations are as they were: played side by side with the previous version, the same ones come in the same order, at most 0.04 s apart. Measured: within 1 px of Figma on pages 1, 2 and 7; the other pages unchanged. Version `l3s11-20261226f`. Previous files: `_backup_2026-12-26_before_new_pictures/`. | ✅ DONE |
| 76 | chat 2026-12-26 | "At Page 4 T3b replace the existing bangle trays with this tray and place them at the exact positioning and placement as shown in this figma reference" (Figma 544-44) "rest keep everything exactly the same in this file." | The three bangle trays are Figma's new one, at its size and in its places: the side trays 4 px further in, the middle one 20 px higher. The small 5s under the trays moved with them. Everything else on the page is as it was: the same sounds, voice lines, landing, pops and glow. Measured: the trays lie within 0.5 px of Figma's render; played beside the previous version, nothing is more than 0.02 s apart. Version `l3s11-20261226g`. Previous files: `_backup_2026-12-26_before_bangle_tray/`. | ✅ DONE |
| 77 | chat 2026-12-26 | "At Page 4 T3b the ___ baar 5 = 15 bar should not come as soon as the page starts , it should come completely synced with this vo कुल चूड़ियाँ पता करने के लिए 5 को कितनी बार जोड़ेंगे? सही संख्या चुनिए। and all the text and the characters inside should come together" | The bar is not there when the page starts. It comes in as the voice begins "कुल चूड़ियाँ पता करने के लिए…", together with the title's text, and everything in it comes at once: the box, the blank and "बार 5 = 15". Measured on every frame: nothing in the bar ever shows before or after the rest of it, and it begins to show at 2.86 s of the clip (the word "कुल" starts at 2.81). Sounds and everything after it are as before. Version `l3s11-20261226h`. Previous files: `_backup_2026-12-26_before_label_sync/`. | ✅ DONE |
| 78 | chat 2026-12-26 | "At Page 5 T3c the 5 baar ____ = 10 bar should not come as soon as the page starts , it should come completely synced with this vo कुल समोसे पता करने के लिए किस संख्या को 5 बार जोड़ेंगे? सही संख्या चुनिए। and all the text and the characters inside should come together" | As page 4's (row 77): the bar is not there when the page starts. It comes in as the voice begins "कुल समोसे पता करने के लिए…", together with the title's text, and everything in it comes at once: the box, the blank and "5 बार = 10". Measured on every frame: nothing in the bar ever shows before or after the rest of it, and it begins to show at 0.31 s of the clip (the word "कुल" starts at 0.27). Sounds and everything after it are as before. Version `l3s11-20261226i`. Previous files: `_backup_2026-12-26_before_page5_bar/`. | ✅ DONE |
| 79 | chat 2026-12-26 | "At the title page of this file the text in the title should appear 7 pixels upper in positioning than this currevt positioning and the placement." "At Page 6 T4 of this file use this exact placement and the positioning of the egg trays and the 8 + 8 shown in this page" (Figma 172-3978) "and perfectly synced with the vo as of now . Rest keep everything exactly the same in this file." | Title page: the text is 7 px higher; nothing else there moved. Page 6: the egg trays stand lower on the table (396,276 and 694,276) and 8 + 8 is above them (the 8s at 479,191 and 781,191, the + at 639,204), the same as Figma's when measured in the browser. The voice, the sounds, the highlights and their times are as before, and so is the place of the answer ("2 बार 8", then 2 × 8), now just under the trays. Version `l3s11-20261226j`. Previous files: `_backup_2026-12-26_before_title_and_eggs/`. | ✅ DONE |
| 80 | chat 2026-12-26 | "At page 6 T4 of this file remove the highlight of the eggs on the vo हर ट्रे में 8 अंडे हैं। कुल अंडों की संख्या पता करने के लिए सही गुणा चुनिए। , on this vo instead of highlighting each egg in the tray , highlight only the tray as before with subtle glow only not too much. Rest keep everything exactly the same in this file." | On this line no egg lights up any more, only the trays: one by one on "हर ट्रे में", lit on while the 8s and the + come in, then both again on "कुल अंडों". The glow is about half as strong as their usual highlight, and the tray does not grow. The same on a replay from the speaker. The first line and the lines after an answer are as before. Version `l3s11-20261226k`. Previous files: `_backup_2026-12-26_before_tray_glow/`. | ✅ DONE |
| 81 | chat 2026-12-26 | "At the title page of this file the text in the title should appear 5 pixels upper in positioning than this current positioning and the placement. Also place the girl in the title page a little down than the current positioning as shown in this figma reference" (Figma 535-28) "Rest keep everything exactly the same in this file." | The title page's text is 5 px higher (its block at 73 px of the white frame, for 78). The girl stands 16 px lower, where her layer (537-42) is in Figma now: (962, 99) on the 1333 × 750 page, for (962, 83). Nothing else on the page moved. Version `l3s11-20261226l`. Previous files: `_backup_2026-12-26_before_girl_lower/`. | ✅ DONE |
| 82 | chat 2026-12-27 | "At Page 5 T3c of this file replace the 5 plates of the samosas with this plate but at the exact same size, placements , positioning and the exact same animations and the exact same synced sound effects . Rest keep everything exactly the same in this file." (with the plate's picture) | The five plates are the picture sent (two samosas, no chutney bowl), each plate's rim exactly on the rim of the one before: the same size and places. The landing, its clatter, the glow and pop of the plates and of each samosa, and the voice lines are as they were. Version `l3s11-20261227a`. Previous files: `_backup_2026-12-27_before_samosa_plate/`. | ✅ DONE |
| 83 | chat 2026-12-27 | "At Page 11 G2 of this file dont show the shuffel animation synced with the sound effect , just show the options opening once from the center and then directly enable match it function. Also at page 11 G2 the string rope streching looks. loose and hanging when the user is streching it , it should not hold the loose effect when user streches it , rewduce that loose effect , also add the reverce options match also at page 11 G2 instead of only left to right joining the match , use and apply the sound effects and the animations accordingly. Rest keep everything exactly the same in this file" | The options open out once from the middle of their columns, with no shuffle and no whoosh, and can be matched from that moment (1.2 s after the page starts, was 8.8 s). The rope is tight: it bends 5 px at most, was 45. A match can be made from the right to the left too, with the same sounds, wiggle, green glow and hints. Version `l3s11-20261227b`. Previous files: `_backup_2026-12-27_before_g2_open/`. | ✅ DONE |
| 84 | chat 2026-12-28 | "At Page 12 G3 of this file make the following changes as explained below : 1. First of all this type of exact layout shown will appear" (Figma 672-1495) "on the screen and the exact same sound effect and the animations , just the machine has changed and also make the size of the appearing bird a little smaller than the existing … then make the best suitable animations of the 6 rockets appearing on the screen of this new machine" (672-30) "all the flow synced with the vos and the sound effects will remaiin the same in this new machine layout. 2. Then after the bird disappears the user will tap on the power on button of the machine and the focus will shift to a very little zoom of the machine screen … after scanning the new red rocket , these batteries will appear on this machine screen itself and the options will appear on the machine screen itself , now we are not making any rocket launch site with the options and the batteries will not get fixed in the opened slots of the rocket … on the correct option selection from the user end , the camera focus will shift to a window in which the same red rocket launch site is being displayed" (672-3333) "and the focus will zoom this visual to the full screen and then the rocket wil;l be shown directly launching in to the sky" (624-2076, 624-2256) "and after the launch of this rocket the focus of the screen will zoom out of the window and the camera will smoothly move to the nest question vo on the same machine screen" (673-4440, 672-579) "… the exact same sequence as of the red rocket will go on for the blue , yellow , green , purple and the copper colored rocket. follow the exact same feed backs and responces of the options , the confetti and the rest everything exactly the same on the options screen. … After all the rockets are gone into the sky and all the questions are over" (682-6302) "then this scene will come along with thje confetti on the whole screen and the bird shown will be dancing near the wikndow showcasing all the rockets flyiong smoothly in space . apply all these changes at page 12 G3 and make the different pages accordingly but the page swiching shound noit be visible in the whole rocket game working flow. … Rest keep everything exactly the same in this file." | The rocket game is seven pages now (12 to 18: the six rockets and the finale) in one scene that never leaves the screen: the machine, its questions, the window, the launch and the way back are one camera's moves. The trays, batteries and options come up on the machine's screen; a right answer sends the power into the rocket, the camera looks up to the window, goes in, and the rocket is launched into the sky. The later pages moved by six (old page 13 is page 19; 29 pages in all). Version `l3s11-20261228a`. Previous files: `_backup_2026-12-28_before_g3_machine/`. | ✅ DONE |
| 85 | chat 2026-12-28 | "i have changed the launch site location and the placement of the launching rocket as shown in these figma references so change this in all the rocket launches and at the end when the dancing bird and the confetti comes add this vo also in the bg" (audio_21; Figma 695-6699, 695-6882, 695-7065, 695-6519) "Apply these changes rest keep everything exactly the same in this file." | All six rockets are launched from Figma's new site: sand, hills and a steel pad, standing lower in the picture. The rocket, its shadow, the smoke and the fire's light are where Figma has them. In the finale the bird's "वाह दोस्त, आपने सभी रॉकेट अंतरिक्ष में पहुँचा दिए।" starts with the first confetti; the fanfare is softer under the words. Details below. | ✅ DONE |
| 86 | chat 2026-12-28 | "At Page 8 T5b make the exact same layout as shown in this figma reference of the school sudent rows" (Figma 602-593) "and make the best suitable animations in synced with the vos and dont highlight each student standing in the rows , make them highlight the complete row at once. At pages 10 G1b and 9 G1a , I have changed the 5x3 and 4x3 boxes in these pages so fix thiose as well" (192-255, 198-499) "Also at pages 3 T3a , 4 T3b , 5 T3c , 6 T4 , 7 T5a and 8 T5b of this file take the reference of this file options shape and the size" (mt03a03l03s03, page 12 G5) "and make that exact kind of options at all these pages with the options as of now and change the colors of these buttons as per the theme of these pages … these button options should load with the exact same animations and the sound effect synced as of now … rest keep everything exactly the same in this file." | Page 8 is Figma's new school ground with three rows of five, one child behind the other; a row comes in whole and lights up whole, on the voice. The boxes of pages 9 and 10 are Figma's new ones. Pages 3 to 8 have the reference's buttons, same shape and size, each page in its own colours, with the same pops and sounds as before. ⚑ Page 10's box says 5 x 2, not Figma's 5 x 3: see below. | ✅ DONE |
| 87 | chat 2026-12-28 | "Remove the pages 19 to 28 in this file and after the page 18 and the bird dancing screen is over the next will be the celebration screen directly. and the celebration screen should be the exact same as of this reference file" (mt03a03l03s03) "with the exact same vos also on the yellow colored celebration screen. Also add the exact same background music as of this reference file which will start after the play button is tapped on the title page and when there will be any vo or the sound effect or any visual then it will automatically reduce its volume in this file just like that of this reference file" (hi02h12l01s01-omega) "Apply these changes in this file rest keep everything exactly the same in this file." | G3b, G4, G5a, G5b and P1 to P6 are gone: the lesson has 19 pages, and the finale (page 18) goes straight to the celebration. That is the reference's: its line "शाबाश! आपने कर दिखाया।", its stars, sound, jump, talk and idle, at its times. The reference's music starts on the play tap and goes down by itself under every voice and sound. Details below. | ✅ DONE |
| 88 | chat 2026-12-29 | "At Pages 12 G3 , 13 G3 , 14 G3 , 15 G3 , 16 G3 , 17 G3 AND 18 G3 ie in the rocket game whole experience … First of all change the machine and the bg as of these figam references" (Figma 747-1340, 747-1521, 747-1711, 747-1897) "… after the user presses on the power on button the whole camera focus will shift smoothy such that the screen of the machine will look more zoomed in … the complete macvhine screen experience will be very scify and futurictic computer type … add a digital screen mesh type of scanning effect on the batteries configuration … apply the best suitable sound effects from the folder … and add the bg music in a subtl;e volume … each time any new rocket and the quest appears apply some different digital scrrentype of effect … after the final rocket launch … these all rockets should be shown as if tey all flew away. to a far away planet in the space … Rest keep everything exactly the same in this file." | The new machine and room, to the pixel. The power button moves the camera onto the screen, which starts up like a computer. Each of the six rockets arrives with an effect of its own; its batteries are scanned into the one tray. Taps, right and wrong answers have their own light and sound. The window, its frame and the finale are new; at the end the six fly off to a far planet. New music and 12 new sounds, all from the folder. Details below. | ✅ DONE |
| 89 | chat 2026-12-29 | "At page 1 T1 of this file make the following changes : 1. First of all make the seed droping and the walking animation of the girl faster than this right now , a little more faster … but completely synced and smooth animation with the sound effects. 2. after the girl walks away fromn the screen and disappears , the 3, 3 , 3 3 should not appear in the way it is happening right now , the pots will smoothly move and the screen will smoothly and perfectly transition with an animation to this screen and the pots will smoothly move with the transition animation to this location shown" (Figma 764-2533) "and then the rest of the explaination synced with the vo will happen on this screen … the pots and the digits will come and smoothly move to the locations and the placements as per the requirement of the space … as shown in these figma references" (764-2533, 764-2295, 773-3173, 773-3425) "AND WHEN THE WHOLE TUTORIAL WILL be over then the next button will appear. Apply these changes at page 1 T1 of this file , rest keep everything exactly the same in this file" | Pari walks and sows 1.4 times faster, her steps and seeds on their sounds. Once she has gone the courtyard fades into the grid while the four pots glide to their places there, turning until they are seen from above; no 3s come up over them. The rest of the page happens on that screen: pots, digits and boxes glide to each frame's places as the voice needs them. आगे comes only when the last line is over. Details below. | ✅ DONE |
| 90 | chat 2026-12-29 | "At Page 2 T2 of this file replace the tailor with this tailor and make the exact same waking and the stitching of the button on the blazer using this tailor as shown the gif , I am also adding the replaced tailor , spritesheets and the gifs of the new stitching animation of the new tailor in the animations folder of this file for your reference and make the best possible same type of walk of the new replaced tailor and very perfectly stitching the button on the blazers one by one apply this change in a very perfectly synced and smooth manner in this file at page 2 T2 rest keep everything exactly the same in this file." | The new tailor, in his green kurta and with his golden button press, stands in the shop, walks to the five blazers one after another and presses 4 buttons onto each, then walks off, as in the two GIFs. He moves on every frame of the screen, his feet stay where they come down, and each sound is on its frame. Details below. | ✅ DONE |
| 91 | chat 2026-12-29 | "Just like 1 T1 make the blazers also show similar type of animation after the tailor disappears from the screen by walking away and adjusting the position of theblazers after thr transition as per the vos as shown in these figma references of this file" (Figma 711-15316, 711-15526) "And also dont make any 4, 4 , 4 , 4 , 4 on the top of the blazers standing at page 2 T2 of this file.  Rest keep everytrhing exactly the same in this file. But apply everything in a very perfect and smoothly synced manner" | Once the tailor has walked off, the shop fades into the grid while the five blazers glide off their stands to 711-15316, turning to the front on the way; no 4s over them any more. As the voice asks for the total they glide up to 711-15526, and their 4s come out from behind them, down into the sum. Details below. | ✅ DONE |
| 92 | chat 2026-12-29 | "At page 3 T3a make the exact same layout as shown in this figma reference and place the trays at the exact positions shown in this and the tray also add a very smooth animation of the toys kept a vey slight two and fro movement of the toys kept in the tray all together in the tray but in a very smooth and perfect manner , also aff a very suitable sound effect on the toys showing two and fro movement but keep this not very frequently the two and fro movement of the toys should repeat only after 10 seconds but keep the best suityable highlight and the best suitable animations of the toys and trays with the best suitable subtle glow of the highlight and its color on the trays and the toys . But keep the rest everything exactly the same in this file." (Figma 805-4092) | Page 3 is Figma's new frame: the room with its pink floor and three teal trays of four rocking horses, each at its exact place. The twelve toys rock to and fro together, very slightly, on soft knocks of wood, and again only after 10 s of rest. Lit, the toys glow in a warm white and the trays in their own aqua. The options, the voice lines and the answers are as before. Details below. | ✅ DONE |
| 93 | chat 2026-12-29 | "noo at page 2 t2 of this file after the tailor screen the blazers should not move to the top left corner of the checked screen , they should only adjust their position and the placement smoothly as per the new digits and elements adding in the screen not like this manner" | The blazers stay in the middle of the grid and move only as far as each new thing needs, as it comes in: up a little for the row of 4s, to the left for = 20, up a little for 5 बार 4 = 20. The sum moves with them. Details below. | ✅ DONE |
| 94 | chat 2026-12-29 | "At pages 3 T3a , 4 T3 b , 5 T3c , 6 T4 , 7 T5a , 8 T5b , 9 G1a and 10 G1b and 11 G2 of this file the question text and the title bar should come instantly with the best suitable appearing animation as soon as these pages open , right now the text in the title bar is appearing after some delay. Rest keep everything exactly the same in this file." | On pages 3 to 11 the title bar and its whole question come in together the moment the page opens: one short, soft drop into place. The question can be read within about a tenth of a second; before, it came 1.8 to 8.4 s after the page, with the voice. Everything else keeps its time. Details below. | ✅ DONE |
| 95 | chat 2026-12-29 | "Replace these three trays at the page 3 T3 a and adjust their sizes and the placements and the options placement also in such a way that the whole layout looks perfectly fine at page 3 T3a" (with three pictures: the purple, maroon and green horses on orange trays) | Page 3 has the three orange trays, all one size and on one line. Each option stands under its tray, and the title, the trays, the options and the bottom edge are the same 83 px apart. The toys rock as before, on the same sound and at the same moments; the glows have new colours that suit the orange. Details below. | ✅ DONE |
| 96 | chat 2026-12-29 | "at the page 3 T3 a replace place the green patched design horse tray at the center and the brownish patched tray at the place of green patched toys tray" | On page 3 the green and the maroon tray have changed places: maroon left, green in the middle, purple right. Nothing else has moved. Details below. | ✅ DONE |
| 97 | chat 2026-12-29 | "At page 4 T3 b make this exact same lauyout as shown in this figma reference and the bangle willbe place at this stair type of design , add the best suitable animations on the bangle trays and the ____ baar 5 = 15 will appear with the appearing animation synced with the vo at the exact place shown , also adjust the placement of the options accordingly such that the whole layout looks perfectly fine at the page 4 T3 b in this file" (Figma 817-4502) | Page 4 is Figma's new frame: a tray of bangles on each of three steps, and "[ ] बार 5 = 15" on the wall above them. The bangles sway to and fro together, very slightly, on soft clinks, and again only after 10 s of rest. The bar pops in whole on "कुल". Each option stands under its tray. The voice lines, the answers and their order are as before. Details below. | ✅ DONE |
| 98 | chat 2026-12-29 | "At page 5 T3c of this file add some perfectly smooth animation of steam fumes emitting from the samosas but subtle and looks very fine on the page." | On page 5 a soft wisp of steam rises from each of the ten samosas, from the moment the plates stand until the page is left. It is drawn live on every screen frame, so it is smooth and never repeats. Everything else on the page is as before. Details below. | ✅ DONE |
| 99 | chat 2026-12-29 | "At Page 2 T2 of this file in the tailor screen , adjust the pacing of the tailor such that its walking movement from one blazer to another looks smoother and a straight walk movement right now , it looks a little wiered. so fix it" | The tailor now walks from blazer to blazer in one even, straight movement. His head no longer slides back, shoots ahead or bobs, he takes two full steps with no short third one, each foot goes its own smooth way, and the press stays steady in his hand. The walk to the first blazer and the walk off are done the same way. Everything else on the page is as before. Details below. | ✅ DONE |
| 100 | chat 2026-12-29 | "At page 6 t4 of this file make the exact same layout as shown in this figma reference and make thye best posible animations and the highlights of the of the egg trays and the eggs completely synced with the audio vo and also make the best possible placement of the options in the best possible colors as per the layout and 8 + 8 digits color also" (Figma 833-5145) | Page 6 is Figma's new frame: two trays of eight eggs on a marble counter, in front of a tiled wall and above blue cabinets. The trays land together, and their eggs give a little. On "अंडों" all the eggs rise, glow and rock together, very slightly, and again only after 10 s of rest. Every highlight comes on its word. Each option stands in the middle of a cabinet door, white with a honey edge. 8 + 8 stands over the trays in navy, its + in burnt orange. The voice lines, the answers and their order are as before. Details below. | ✅ DONE |
| 101 | chat 2026-12-29 | "At the title page of this file make this exact same layout as shown in this figma reference and place the standing bird animation and the speaker button icon at the exact placement and the position and the play button will also appear at the exact place as of now just add this whole layout in the white frame at the title page of this file , also completely syned with the vo add the blooming animation of the sunflowers shown in the garlands in jharokhas and also add 4 + 4 + 4  = 12 below these garlands and then these dfigits and the symbols will change into 3 x 4 =12 , also the digits and the smbols of plus , multiply and the = will be of the best suitable colors and design effects which are easily visible and readable and also above these garlands and jharokhas add a title text font of bar bar jodna , juna krna hai . … also add a joining animation on the title text font one word by word and then it becomes a complete sentence title . …" (Figma 849-5369) | The white frame of the title page holds Figma's wall with three jharokhas and a garland of four sunflowers in each. On the greeting the title's words fly in one by one and join into the whole sentence. The sunflowers bloom garland by garland, a 4 comes up under each, and 4 + 4 + 4 = 12 stands there whole on "जोड़"; on "गुणा" it changes into 3 × 4 = 12. Each step has a soft sound under the voice. The bird, the speaker, the play button, the voice and everything after the play button are as before. Details below. | ✅ DONE |
| 102 | chat 2026-12-30 | "at the title page of this file first of all the title text should appear with the exact same animation and synced with the vo in the bg but the text should not come with any sopund reffect , only the vo , and then the rest animations shold take place completely synced with the sound effects and then only the play button should appear, also tthe title text font is still a little less readable so fix that also in the best passible way" | The title joins word by word on the voice exactly as before, and nothing but the voice is heard. After the voice the sunflowers bloom, 4 + 4 + 4 = 12 is built and changes into 3 × 4 = 12, each step on its own sound. The play button comes when all of that is over. The title's letters are flat, deep crimson, a little larger, with all their openings free. Details below. | ✅ DONE |
| 103 | chat 2026-12-30 | "nooo you completely changed the art style , of the fobnt text at the title page of this file , keep it as before but a little more readable as i said earlier.rest keep everything exactly the same in title page of this file" | The title's old lettering is back: the same pink with its shading, shine, dark edge, thick side and shadow. To make it easier to read, the letters are 10% larger and the edge and side a little thinner, so the small openings in the letters stay free. Nothing else on the title page changed. Details below. | ✅ DONE |
| 104 | chat 2026-12-30 | "At Page 7 T5a make the exact same layout as shown in this figma reference and make such a smoothly synce animation of these 3 garlands hanging and a vry best suitable synce sound effect aling with an appearing animation of the garlands and the options should be placed at the best suitable positins and the placements and of the best suitable color matching the over all theme of the page, the whole layout looks perfectly fine ands add the best sutable highlight animations synced with the vos of the question. Apply this change at page 7 T5a of thios file rest keep everything exactly the same in this file." (Figma 484-1135) | Page 7 is Figma's new frame: three garlands of eight roses on a rail of leaves, on a lilac wall. The rail slides out from behind the title bar and the garlands fall open one after another, swing and come to rest, on one sound made to their movements. Each option stands under its garland, white with a violet edge, its sign in the roses' red. Every highlight comes on its word. The voice lines, the answers and their order are as before. Details below. | ✅ DONE |
| 105 | chat 2026-12-30 | "the vercel link of this file and this file should load and run very smoothly and perfectly without any kind of lag and delay in loading any page or any animations , vos or any sound effects on any device." | The lesson downloads less than half as much (31 MB, it was 70), in the order in which the child needs it, and each page is made ready while the one before it is still on. The voices come as small copies that sound the same and keep the same time. Pages open with all their pictures in the first moment. What moved out of sight on the title page is left out. On older iPhones the music and sounds are heard as well. Nothing looks, sounds or is timed differently. The live link changes with the next upload to GitHub. Details below. | ✅ DONE |
| 106 | chat 2026-12-30 | "At page 1 T1 of this file the girl is walking and dropping the seeds in the pots very fastly , make it a very little slower than this and keep all the sound effects perfectly and smoothly synced. Rest keep everything exactly the same in this file." | Pari walks and drops her seeds about 15% slower: 0.9 s from pot to pot (it was 0.77 s), a seed every 0.37 s (it was 0.32 s). Every step she takes is now equally long, 0.3 s. Her heels, the rustle of the packet and each seed's drop are still on their pictures, and her first three seeds still land on "3", "बीज" and "बोए". Details below. | ✅ DONE |
| 107 | chat 2026-12-30 | "at page 6 T4 of this file replace this bg with the existing bg rest keep everything exactly the same on this page and in this file also" (with a picture: the kitchen with deeper peach tiles and brighter blue doors) | Page 6 has the new kitchen: the same tiles, counter and doors in the same places, the tiles a deeper peach, the doors a brighter blue. Everything on it stands and moves as before. Details below. | ✅ DONE |
| 108 | chat 2026-12-30 | "At Page 2 T2 of this file when the tailor is using the machine on each blazer 4 times then at that time 4 buttons should get stitched on each blazer as he moves to the next without having any buttons. at page 4 t3B AND at 5 T3c of this file as soon as the correct answer is selected by the user , the correct digit should get placed in the blank space shown at these pages , right now its getting placed a little late and after the explaination , the explaination can be done once the correct digit is placed in the blank Apply all these changes in a very smooth , perfect and properly synced manner. Rest keep everything exactly the same in this file" | Page 2: the tailor takes his press down each blazer, and each of his four presses puts one button on, there and then, the top one first; all four are on before he walks on. Pages 4 and 5: the chosen number flies into the blank at the tap itself and is in it 0.7 s later; the praise line with its explanation starts after that. Details below. | ✅ DONE |
| 109 | chat 2026-12-31 | "/Users/mohnishjindal/Desktop/audio_1.wav /Users/mohnishjindal/Desktop/audio_2.wav Replace these two vos in this file at pages 1 T1 and 2 T2 at their respective places . Rest keep everything exactly the same in this file." | The two new recordings are in: `audio_1` is page 1's line 9 ("... इसलिए, हमने 3 को 4 बार जोड़ा है।"), `audio_2` page 2's line 9 ("... लगाकर हम इसे पढ़ेंगे – 5 गुणा 4 बराबर 20।"). The highlights of these two lines come on the new voice's words. Details below. | ✅ DONE |

## Pages 1 and 2: two new voice lines 2026-12-31 (row 109)

- **Which lines they are:** found by comparing their sound and words with every line of the two pages; each is a new reading of the page's ninth line, with a small change in its words:
  - `audio_1.wav` -> `assets/Audio/vo_t1_s09.wav`: "यहाँ 3 के 4 बराबर समूह हैं। **इसलिए**, हमने 3 को 4 बार जोड़ा है।" (before: "यानी"); 6.60 s, it was 7.00 s;
  - `audio_2.wav` -> `assets/Audio/vo_t2_s09.wav`: "‘बार’ की जगह गुणा का चिह्न लगाकर हम **इसे पढ़ेंगे** – 5 गुणा 4 बराबर 20।" (before: "लिखेंगे"); 8.08 s, it was 7.16 s.
- **The recordings** are your files, unchanged. Their small copies for the live link (`assets/vo/`) are made anew: as long, starting at the same moment, as loud to within 0.02 dB.
- **The animations** are the same, in the same order; only their moments moved to the new voice's words (seconds into the line):
  - page 1: the 3s 0.91, the four pots from 1.55, their light off 3.28, the 3s again from 4.74, the brace and "4 बार" 5.31, the + signs 5.88;
  - page 2: बार 0.38, बार turns into x 1.57, x lit 2.15 to 3.20, then 5 at 4.66, x 5.23, 4 at 5.74, = 6.44, 20 at 7.24.
- **Also changed:** the two lines' texts in `card.json` (and its copy in the two HTML files), the files' sizes in `app.js`.
- **Checked:** both pages played to the line after, old and new, over a local server and from the disk: each highlight comes within 0.02 s of its time in the new voice; no errors.
- **Files:** `app.js` (T1X, T2X, `ASSET_SIZES`, `VOICES`), `card.json`, both HTML files, the four sound files. Version `l3s11-20261231j`. The previous files, the two old recordings among them, are in `_backup_2026-12-31_before_two_vos/`.

## Page 2: a button with every press; pages 4 and 5: the number goes in at once 2026-12-30 (row 108)

- **Page 2, before:** the tailor's press stood at one height, in front of the buttons, so all four were switched on unseen as he walked on past the blazer.
- **Page 2, now:** he takes the press from button to button, the top one first, bending a little from the hip for the lower ones. As the lever shuts, on its tick, that button is on, and it stays in sight above the press as he goes on to the next. His walk, the times of the four presses and all sounds are as before.
- **How:** his forearms, hands and press are cut out of his own drawings into a second, small picture (165 KB), so that his hands can reach each button (app.js `T2X`: `REACH`, `reach()`, `bend()`; `T2M.A`). If that picture comes in late, his hands start to use it at the next blazer; if it cannot be loaded, they stay where they were. The buttons go on with the presses in any case.
- **Pages 4 and 5:** the chosen number leaves its option as it is tapped and is in the blank after 0.72 s (page 5: 0.64 s); "3 बार 5 = 15" ("5 बार 2 = 10") lights up. The praise line starts 0.9 s after the tap, as before: the boxes (plates) light up one by one, then the 5s (2s), then the whole sum again. After three wrong taps the number goes in at the tap too.
- **On slow devices:** the number's flight is now only movement and fading, which the graphics chip does by itself, and the confetti starts two frames after it. The flight looks as it did.
- **Checked:** all 20 buttons in order, each on the tick of its press; the press on every button's middle line and still while its lever is down; page 2 at 60 frames a second on a processor slowed four times; without the new picture, without his whole sheet, opened from disk, with motion turned down, left mid-way, on a tablet and a phone; pages 4 and 5 right at once and after three wrong taps, three quick taps, left while the number flies, played again; all three pages in Safari's engine.
- **Files:** `assets/t2/t2_tailor3_arms.webp` (new), app.js (`T2X`, `T2M`, `T3Y`, `T3Z`, `ASSET_SIZES`), style.css (the number's flight in `[T3b bangles]` and `[T3c samosas]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261230i`). The previous files are in `_backup_2026-12-30_before_t2_buttons/`.

## Page 6 (T4): the new kitchen background 2026-12-30 (row 107)

- **The picture** is the one the user sent. The same one lies in Figma 833-5145 ("image 608") at 1671 x 941, sharper than the 1337 x 753 copy, so that one is used, at Figma's place (-2, -2; 1337 x 753). It is 46 KB (the one before: 47 KB).
- **Round the stage** (tablets, wide phones) the colour behind the page is the new tiles' peach, and the tiles go on in even rows as before.
- **Checked:** the doors' gaps and the rows of tiles are within 0.7 px of the picture before; all 142 elements of the page stand where they stood; old and new side by side from the first line to the right answer; the trays' and eggs' glow reads on the deeper tiles; a tablet (1024 x 768) and a phone (844 x 390).
- **Files:** `assets/t4/t4_kitchen2.webp` (new; a new name, so that no browser goes on showing the old picture), style.css (`[T4 eggs]`), app.js (`ASSET_SIZES`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261230g`). `t4_kitchen.webp` stays on disk and is no longer downloaded. The previous files are in `_backup_2026-12-30_before_t4_new_bg/`.

## Page 1 (T1): a little slower sowing 2026-12-30 (row 106)

| | at first | 2026-12-29 (row 89) | now |
|---|---|---|---|
| from pot to pot | 1 s | 0.77 s | 0.9 s |
| from one step to the next | | 0.23 to 0.27 s | 0.3 s, every step |
| her hand into the packet and out over the pot | 0.8 s | 0.53 s | 0.6 s |
| from one seed to the next | 0.44 s | 0.32 s | 0.37 s |
| a seed's fall into pot 1 | | 0.32 s | 0.36 s |
| all four pots and the walk off | 15.6 s | 11.2 s | 12.9 s |

- **She sets off** 0.27 s earlier in line 2 (0.39 s into it), so that her first three seeds still land on their words: at 1.97, 2.34 and 2.71 s ("3" 1.98, "बीज" 2.34, "बोए" 2.66).
- **How she moves is the same:** the same pictures, the same places at the pots, her feet planted, her legs leaning no further than before. Walking off she comes up to her pace over a slightly longer way, so that this first step is as long as the others.
- **Measured** in the page as it plays, with the voice, from disk and over a server: all 20 heels on the picture in which her foot comes down, all 12 drops within 1 ms of their seed's landing, no picture late. The same on a processor slowed four times (one late frame in 773). In Safari's engine, at the 30 frames a second it gave the test window, the heels are within 20 ms of her foot and the drops within 1 ms of the landing. The rest of the page runs as before (nothing more than 16 ms off), and आगे comes 0.4 s after the last line. Not tried on a real phone.
- **Files:** app.js (`T1X`: `WALK1`, `WALK`, `HAND`, `LET_F`, `FALL`, `SOW_AT`, `plan`), the version strings in index.html and MT03A01_L03_S11.html (`l3s11-20261230f`). No picture and no sound has changed. The previous files are in `_backup_2026-12-30_before_t1_pace/`.

## The whole lesson: quick to load, smooth on slow devices 2026-12-30 (row 105)

Measured on this Mac with a test server that answers like the live link (HTTP/2, compressed text, every file checked on each visit), on slowed lines and with the processor slowed four times, the lesson as it was (version d) against the new one (version e):

| | before | now |
|---|---|---|
| the whole lesson | 70 MB | 31 MB |
| `app.js` over the line | 1,380 KB | 410 KB |
| title page there, 4 Mbit/s line | 7.6 s | 4.4 s |
| title page there, 50 Mbit/s line | 1.8 s | 1.6 s |
| 10 Mbit/s line, a page every 3 to 4 s from the first moment on: the wait before pages 1, 2, 3, 4, 5, 6 | 7.0, 8.0, 2.9, 2.4, 1.1, 2.4 s | 4.0, 1.2, 0, 0, 0, 0 s |
| second visit, 4 Mbit/s: every file checked after | 13.3 s | 5.0 s |
| page 7 opens: the picture stands still for | 0.5 s | not noticeable (0.03 s) |
| the title page's work for a slow processor | 97 % of its time | 63 % |

(The waits before pages 1 and 2 come only when a child rushes like that: the play button itself comes 11.5 s after the greeting begins, as before.)

- **The voices' small copies:** the 107 recordings are 31.9 MB. Each has an mp3 copy in `assets/vo/` now, 5.4 MB in all. Every copy was laid over its recording: in Chrome and on Android exactly as long and starting at the same moment, as loud to within 0.03 dB. Safari (iPhone, iPad, Mac) does not cut off an mp3's short lead-in: there the voice is heard 24 ms later (two of the copies 12 ms) and ends 40 to 70 ms later, too little to notice. Online the copy is loaded in the recording's place; opened from disk, the recordings play. If a copy is missing or damaged, the recording is played.
- **The order:** first the title page, then the short sounds every page uses, then page by page from the one that is open. It was "smallest file first, whatever the page", so the big pictures of pages 1 and 2 came after some 60 MB of the later pages. A page no longer waits for voice lines that are said later on in it, nor for its music.
- **Ready before it opens:** while a page is on, the next one's pictures and sounds are opened one at a time, each in a quiet moment between two frames. The pages' backgrounds used to be asked for again over the line as each page opened; `vercel.json` now lets the browser keep them for an hour. Voices and sounds are not kept without checking, so an old recording cannot come back.
- **Sounds for a lesson opened from disk:** 1.8 MB of them sat in `app.js` and were downloaded online too, unused. They are in `sounds-offline.js` now, which is loaded only when the lesson is opened from disk.
- **The title page's stars:** 87 stars flew, but only 14 (22 on a phone) are on the screen at a time. Each is there now only for that part of its flight. Same stars, same paths, same speed.
- **iPhones:** before iOS 18.4 they cannot play the .ogg files, so the music and several effects were silent there. They get mp3 copies (`assets/mp3/`, 4.7 MB; other devices do not load them). The first tap in the lesson now wakes all its sound players.
- **A line that breaks off:** a file that did not come is asked for again; after a gap of 7 s everything was there 3 s after the line had come back.
- **Files that are no longer loaded:** 68 pictures and sounds that no page uses any more are out of the list (`ASSET_SIZES`). They are still in the folder.
- **Checked:** pages 2 to 18 recorded in both versions, every step and every sound in the same order and at the same time after its voice; the title page with the way to page 1 (first effect 6.1 s after the greeting begins, play button after 11.5 s), sound refused, the speaker, motion turned down; page 19; wrong and right answers on pages 3 to 11; the rocket game played to its end; four pages from disk; a missing and a damaged copy; a browser without Ogg; in Safari's engine the way from the title page to page 1 with real taps, and pages 3 and 7. No errors in the console. Not tried on a real phone or tablet, nor on the live link itself.
- **Files:** `app.js` (`Assets`, `VOICES`, `OGG_MP3`, `ASSET_SIZES`, `play()`, `BGM`, the sky of the title page), `sounds-offline.js` (new), index.html and MT03A01_L03_S11.html (what is asked for first, version strings `l3s11-20261230e`), `assets/vo/` (107 files, new), `assets/mp3/` (29 files, new), and `vercel.json` in the folder above. The previous files are in `_backup_2026-12-30_before_fast_load/`.

## Page 7 (T5a): the rose garlands on their rail 2026-12-30 (row 104)

- **The layout** is Figma 484-1135. The lilac wall, the rail of leaves, the three garlands and the title bar stand on the same places as in the frame, within 0.1 px (1.9 of 255 levels apart on average). The frame shows neither the options nor 8 + 8 + 8.
- **The garlands hang:** the rail slides out from behind the title bar, then the garlands fall open from behind its leaves, from left to right, 0.28 s apart. Each moves like a real chain of roses and pearls: its string takes the weight, gives a little, and it swings to rest exactly in Figma's shape. By 2.4 s after the rail has started all three hang still. The first voice line begins just before that, 0.6 s later than it did until now.
- **Its sound** (`sfx_t5_hang.wav`, new) is made to these movements: the leaves rustle as the rail and each garland come, a breath of air goes with each fall, and the pearls tick at the moments the strings go tight.
- **The options:** each under its garland (the middles at x 300.9, 667 and 1033.1, the tops at y 583). They are white with a violet edge (#9B6BDF) and a deeper violet lip (#6A3FB5), the numbers in the lesson's navy (#002F76), + and × in the roses' red (#C22350). Their size, order and answers are as before.
- **8 + 8 + 8:** each 8 stands in its garland's loop and each + between two garlands, in white boxes with the options' violet edge. A digit or a sign turns orange while it is lit. "3 बार 8" and 3 × 8 come in below the middle garland; the options move down 35 px to make room a moment before.
- **The highlights,** each on its word:
  - "यहाँ 3 मालाएँ हैं।": the garlands one by one on "3 मालाएँ";
  - "हर माला में 8 फूल हैं। कुल फूलों …": the garlands glow softly one by one on "हर माला में"; all the flowers light up together on "8 फूल हैं", and again on "कुल फूलों की संख्या";
  - the hint after the 2nd wrong tap: the flowers of one garland after another on "8-8 फूल", all the flowers on "8 फूलों के", the garlands one by one on "कितने बराबर समूह";
  - the answer after the 3rd: all the flowers on "8 के", the garlands one by one on "3 बराबर", each with its 8, the +s on "समूह हैं". Then "3 बार 8" comes in whole on "8 को" and each of its words lights up as it is said. On "3 गुणा 8" the wrong options switch off and the hand comes to 3 × 8;
  - the praise: the flowers, the garlands with their 8s and the +s in the same way, then the 8s one by one on "8 को 3 बार" and the +s on "जोड़ेंगे". On "3 गुणा 8" the chosen 3 × 8 moves to its place below the middle garland and is there on "8".
- **How they look:** a warm gold glow behind the flowers or the garland, and a slight pop. No rings, outlines or arrows.
- **While the page waits** the three garlands sway together, very slightly (at most 9 px at their feet), softly lit and with a quiet rustle (`sfx_t5_sway.wav`, new). The first time is about a second and a half after the options have come in; after that it comes 10 s after the garlands have come to rest, never into a voice line. A line or a tap quiets the sound at once and the garlands finish their swing. With motion turned down they hang still and there is no sound.
- **The right answer:** the garlands swing to one side and the other for joy. 3 × 8 leaves its button in a white box and goes along under the garlands, never over the flowers.
- **The pictures** are the frame's own. The garland picture is taken apart into the rail and, for each garland, its eight roses, the nine strings of pearls between them and the leaf at its foot, so that it can move. Laid on each other again they give the picture back (0.1 of 255 levels apart on average).
- **The two sounds** are made from recordings that were already there: `prmodrai-wheats-408198.mp3` (its grains are the pearls, its pour the leaves) and `freesound_community-whoosh-6316.mp3` (the air), both in the folder above "Suresh's File", and page 2's step (the weight of a garland).
- **Checked:** the opening with both voice lines, the waiting page with two sways and the line after 12 s of stillness, three wrong taps with the hand, the right answer with the praise, a right tap in the middle of a sway, the speaker button, a tap during a line, blocked sound, a hidden tab and leaving the page in the middle of the fall, motion turned down, and the page opened from disk, all with no errors in the console. Played in real time, the highlights come 0.01 s after their words on average and 0.02 s at most. The fall and the sway run at 60 frames per second, also on a processor slowed four times; while the confetti falls after a right answer, a processor that slow manages about 22 (page 6: 26). Everything is on the screen at 667 × 375, 844 × 390, 1024 × 768, 1280 × 1024, 1440 × 900 and 1920 × 1080. The other 18 pages open without errors. Not tried on a real phone or tablet, and nobody has listened to the two new sounds yet.
- **Files:** app.js (`T5M`, `T5M_SFX`, `ASSET_SIZES`), style.css (`[T5a malas]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261230d`), and 7 new files in `assets/t5/` (684 KB): `t5_wall.webp`, `t5_rail.webp`, `t5_malas.webp`, `t5_glow_mala.webp`, `t5_glow_flowers.webp` and the two sounds. `t5_room.webp`, `t5_hook.webp`, `t5_mala2.webp`, `t5_mala2_front.webp` and `t5_flower2_*` are no longer loaded; they are still in the folder. The previous files are in `_backup_2026-12-30_before_t5_garlands/`.

## The title page: the old lettering, a little clearer 2026-12-30 (row 103)

- **As before row 102:** Baloo 2 Bold, the pink from #FF76A2 down to #C9134F, the light line along the top, the dark edge, the thick side, the shadow on the wall and the light that runs through the sentence once.
- **What makes it clearer:** the letters are 68 px (62 at first); the dark edge is .058 of the letter size (.085 at first) and the side .05 (.062). The edge has the side's darker crimson (#7C0A35, #9C1046 at first), so it still looks as strong. On a plain screen 43% of the small openings in the letters now show the wall; it was 15%.
- **Everything else is row 102's:** the order, the times, the voice, the sounds, the flowers, the sum and the play button. Outside the title's band the pictures of the page are the same, pixel for pixel.
- **Checked:** in real time with the voice and from the speaker, with no errors in the console; at 1333 × 750 and 844 × 390. Not tried on a real phone or tablet.
- **Files:** app.js (`[L3S11 cover]`, the lettering), style.css (the title page's block), index.html and MT03A01_L03_S11.html (their version strings). No new files. The previous files are in `_backup_2026-12-30_before_title_letters/`.

## The title page: the title, then the flowers, then the play button 2026-12-30 (row 102)

- **1. The title, on the voice (0 to 6.1 s).** Its words come in at the same moments and with the same movement as before (0.28, 0.62, 0.98, 1.58, 1.86 and 2.12 s), and the light runs through the sentence as before. The notes that sounded with the words are gone: only the voice is heard. Then the title stands still, and the garlands wait in bud.
- **2. The garlands and the sum, on their sounds (6.0 to 11.5 s).** The voice's last word ends at 5.84 s. All the animations are the same as before; only their times have changed:
  - 6.0 s: the twelve sunflowers open one after another, a bell for each, one every tenth of a second, and a breath of air for each garland;
  - 7.35 s: under each garland its 4 comes up on a note; the 4s draw together (a soft rush of air, new), +, + and = each on a tap, 12 on its bell. The sum is whole at 8.8 s and stands still;
  - 9.5 s: it changes into 3 × 4 = 12. The three garlands light up on three notes (new), then the four flowers of each on four notes, then all twelve on the closing chord at 10.7 s.
- **3. The play button** comes at 11.5 s, when everything is still. On the speaker's replay it came back when the voice ended; now it waits for the flowers and the sum there too.
- **The sounds** are heard alone now, so they are three times as strong as they were under the voice; at their loudest they are about 10 dB below the voice's loudest. Each is heard within 0.01 s of its movement.
- **The title's letters:** Baloo 2 Bold as before, 70 px (62 before), in one flat deep crimson (#8F0C36). Its contrast on the wall is 8.3 : 1; the pink letters had 2.3 to 5. The dark edge, the thick side, the shine and the shadow are gone: they had filled the small openings in ब, ड़, ण and है. The words stand a little further apart. The light that runs through is a brighter crimson, so the words stay readable under it. The text itself is exactly as before. (Superseded: row 103 brought the old lettering back.)
- **A phone turned upright** while the flowers bloom now holds the picture and its sounds until it is turned back.
- **Checked:** in real time with the voice, from the speaker, with the speaker tapped in the middle of the sum, with blocked sound, with motion turned down, from disk, with the tab hidden and with a phone turned upright, all with no errors in the console; at 844 × 390, 1024 × 768 and 1333 × 750. The page's own work is at most 3 ms a frame. Not tried on a real phone or tablet, and nobody has listened to it yet.
- **Files:** app.js (`[L3S11 cover]`), style.css (the title page's block), index.html and MT03A01_L03_S11.html (their version strings). No new files; card.json is unchanged. The previous files are in `_backup_2026-12-30_before_title_order/`.

## The title page: three jharokhas, the garlands bloom 2026-12-30 (row 101)

- **The layout** is Figma 849-5369, inside the white frame: the wall, the three jharokhas and their garlands stand on the same pixels as in the frame, with no shift (1.2 of 255 levels apart on average). The room, the table, the pomegranate plates and the girl are gone. The bird, the speaker and the play button are where they were.
- **The title** "बार बार जोड़ना , गुणा करना है।" stands over the jharokhas, 62 px, in crimson with a thin dark edge. Its words fly in from the right one after another; each meets the line with a small spark and pushes it along, so that it is always in the middle and grows into the whole sentence. Then a light runs through it, once.
- **The sunflowers** are golden buds in a green collar at first. Each opens petal by petal, six and then the other six, with a few specks of pollen. They are Figma's own twelve flowers: open and at rest, each lies where the frame has it.
- **The sum:** the digits are the lesson's flat navy (#002F76), 74 px, the signs one crimson (#D11A50), both with only a light lower edge. 4 + 4 + 4 = 12 changes into 3 × 4 = 12 as one movement: the first 4 turns over into the 3, the first + turns into the ×, the last 4 melts into the second one, and the rest closes up.
- **On the voice** (`vo_landing.wav`, unchanged):
  - "नमस्ते दोस्त! मैं हूँ स्विफ्टी।": the six pieces of the title join (0.28, 0.62, 0.98, 1.58, 1.86 and 2.12 s); from 1.74 s the garlands bloom one after another;
  - "आज हम": each garland lights up softly in turn and its 4 comes up under it; the 4s draw together with + and + between them;
  - "जोड़": = 12. The sum is whole at 3.96 s and stands still through "की मदद से";
  - "गुणा": the sum changes, and the three garlands light up one, two, three;
  - "करना": the four flowers of every garland pop one, two, three, four;
  - "सीखेंगे।": all twelve together, a few sparks round the 12. Then everything is still.
- **Every word, digit and sign moves once,** on its beat, and then stays still (row 72). The speaker says the greeting again: the title stays as it is, the flowers close and bloom again, and the sum is built anew.
- **Where the browser refuses sound** before the first tap, the finished title waits, still, over the garlands in bud, and everything plays with the voice at that tap. With motion turned down the page shows the open garlands and 3 × 4 = 12 at once.
- **The sounds** (made in the page, no files): a soft mallet note for each word, up the scale; a breath of air as a garland opens and a small bell for each flower; a note for each digit and sign. Together they are about 18 dB under the voice while it speaks.
- **Also:** at the round corners of the white frame the sky no longer shines through as a thin line.
- **Checked:** played in real time with the voice, with the speaker, with blocked sound, with motion turned down, from disk, with the tab hidden and with a phone turned upright in the middle (the voice and the picture stop and go on together), all with no errors in the console. The picture keeps within 0.02 s of the voice on average. Played beside the old title page, also on a processor slowed four times, it drops no more frames. At 844 × 390, 1024 × 768 and 1920 × 1080 everything is on the screen, and a window that changes its size gets the same picture as one opened at that size. After the play button the bird's screen and page 1 come at the same moments as before. Not tried on a real phone or tablet, and nobody has listened to it yet.
- **Files:** app.js (`[L3S11 cover]`, `ASSET_SIZES`), style.css (the title page's block), index.html and MT03A01_L03_S11.html (their preloads and version strings, `l3s11-20261230a`) and three new pictures in `assets/title/` (299 KB): `title_wall.webp`, `title_flowers.webp`, `title_petals.webp`. card.json is unchanged. The twelve pictures of the old title page (363 KB) are no longer in `assets/title/`; they lie with the previous files in `_backup_2026-12-30_before_title_jharokha/`.

## Page 6 (T4): the eggs on the kitchen counter 2026-12-29 (row 100)

- **The layout** is Figma 833-5145. The tiled wall, the marble counter, the blue cabinets, the two trays and the title bar stand on the same pixels as in the frame, with no shift anywhere (1.6 of 255 levels apart on average). The frame shows neither the options nor 8 + 8.
- **The options:** one in the middle of each cabinet door (x 242.5, 666.5 and 1091.5, their tops at y 566). They are white with a honey edge (#F0A02E) and a kraft-brown lip (#A85E16), the numbers in the lesson's navy (#002F76), + and × in burnt orange (#D35A14). Their size, order and answers are as before.
- **8 + 8** stands on the tiles, each 8 over the middle of its tray and the + midway between them, in white boxes with the cabinets' blue edge (#4F88C0). The digits are navy and the + burnt orange; a digit turns bright orange (#E86A00) while the voice says it. "2 बार 8" and 2 × 8 come in below the +, and 8 + 8 moves up 48 px to make room for them.
- **The trays land** on the counter together with a soft thud, and their eggs give a little.
- **The eggs** rock in their cups all sixteen together, at most 4 degrees, and the swing dies away in 3 s. The first time is on "अंडों" in the opening line. After that it comes 10 s after they have come to rest, softly lit and with small ticks, and only while the page waits for the child and nothing is being said. A voice line or a tap quiets the sound at once; the eggs finish their swing. With motion turned down they stand still and there is no sound.
- **The highlights,** each on its word:
  - "यहाँ अंडों की 2 ट्रे हैं।": all the eggs on "अंडों", then one tray on "2" and the other on "ट्रे";
  - "हर ट्रे में 8 अंडे हैं। कुल अंडों …": the trays one by one on "हर" and "ट्रे", the 8s come in on "8" and "अंडे" and the + on "हैं"; both trays again on "कुल अंडों". On this line only the trays glow, softly, and no egg (row 80);
  - the hint after the 2nd wrong tap: all the eggs on "8 के", the trays on "2" and "बराबर", the two 8s on "8" and "2 बार", the + on "जोड़ने";
  - the answer after the 3rd: the eggs and the trays in the same way, 8 + 8 on "समूह", then "2 बार 8" comes in whole on "8 को" and each of its words lights up as it is said. On "2 गुणा 8" the wrong options switch off and the hand comes to 2 × 8;
  - the praise: the eggs, the trays, the two 8s and the + on their words. On "2 गुणा 8" the chosen 2 × 8 moves to its place below 8 + 8 and is there on "8".
- **How they look:** a warm gold glow behind the eggs or the tray, and a slight pop. No rings, outlines or arrows.
- **The right answer:** the eggs hop one after the other. 2 × 8 leaves its button in a white box, goes along the counter's edge and up between the trays, never over the eggs.
- **The pictures** are the frame's own. The tray is taken apart into its back, the four back eggs, the ridge before them, the four front eggs and the front wall, so that the eggs can move. Laid on each other again they give the picture back (0.7 of 255 levels apart on average).
- **The sounds** (new): `sfx_t4_trays.wav`, the trays set down, and `sfx_t4_eggs.wav`, the eggs' ticks. Both are made from the lesson's own recorded steps, heels and rustle.
- **Checked:** the opening with both voice lines, the waiting page with the second rocking and the line after 12 s of stillness, three wrong taps with the hand, the right answer with the praise, the speaker button, blocked sound, a hidden tab, leaving the page in the middle of a movement, motion turned down, and the page opened from disk, all with no errors in the console. Played in real time, the highlights come within 0.02 s of their words on average and 0.07 s at most. It runs at 60 frames per second, also on a processor slowed four times. Everything is on the screen at 667 × 375, 844 × 390, 1024 × 768, 1280 × 1024, 1440 × 900 and 1920 × 1080. The other 18 pages open without errors. Not tried on a real phone or tablet, and nobody has listened to the two new sounds yet.
- **Files:** app.js (`T4E`, `T4E_SFX`, `ASSET_SIZES`), style.css (`[T4 eggs]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261229n`), and 11 new files in `assets/t4/` (348 KB): `t4_kitchen.webp`, `t4_eggs.webp`, `t4_tray_back.webp`, `t4_tray_mid.webp`, `t4_tray_front.webp`, `t4_tray_sh.webp`, `t4_glow_*` and the two sounds. `t4_room.webp`, `t4_tray.webp`, `t4_egg_*` and `t4_front_*` are no longer loaded; they are still in the folder. The previous files are in `_backup_2026-12-29_before_t4_counter/`.

## Page 2 (T2): the tailor's walk, smooth and straight 2026-12-29 (row 99)

- **What looked odd:** as he set off from a blazer his head slid back a little and then shot ahead, his height went up and down by 5 px on the way, and the press turned in his hand. A short third step closed his feet 0.3 s after the second one, where the others took half a second. The foot in the air moved only when a new drawing of his legs came up, so it went in jumps.
- **From one blazer to the next now:** he sets off, walks and stops in one even movement. His head never goes back, moves at most 3 px a frame (it was 4.3) and stays on one level, within 2 px. He takes two full steps, one with each foot, 0.55 s each. Each foot has a path of its own: it stands still on its spot or makes one even swing past the other, moving on every frame of the screen. The press is held steady in front of him while his other hand swings down to his side and back to the lever.
- **The rest of his way** is done the same: the two steps to the first blazer, and the walk off, where his near arm now swings in time with his legs.
- **Timing:** one blazer to the next takes 1.53 s (1.40 s before), the way to the first one 1.10 s (0.93 s). His whole part takes 19.7 s (18.9 s), so what follows it starts 0.8 s later.
- **At a blazer** he presses as before, with the same four strokes and the same sounds. His near foot stands 6 px further back, so that both steps to the next blazer are equally long. The 4 buttons still come on unseen behind him as he walks on.
- **Kept:** the voice, his standing picture, the user's footsteps (13 now, as the four short steps are gone), the tick and the zip, the blazers, and everything after he has gone (rows 91 and 93).
- **Measured:** Played in real time in Chrome, none of the 1,184 frames of his way was late, and each of his 53 sounds is heard within 7 ms of its frame. Looked at frame by frame, and also opened from the disk, at 844 × 390, 390 × 844 and 1024 × 768, with the tab hidden and with the page left in the middle of his walk, all with no errors. If the big picture does not load, his standing picture goes the same way. Not tried on a real phone or tablet, and nobody has listened to it yet.
- **Files:** app.js (`T2X`: `track`, `draw`, his drawings and ways in `T2M`; `ASSET_SIZES`), style.css (`[T2 tailor]`, the size of his box), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261229m`), and one new picture, `assets/t2/t2_tailor3_sheet.webp` (2.1 MB; the one before was 2.6 MB). It replaces `t2_tailor2_sheet.webp`, which now lies with the previous files in `_backup_2026-12-29_before_t2_tailor_pace/`.

## Page 5 (T3c): steam over the samosas 2026-12-29 (row 98)

- **What it is:** a soft wisp of white steam over each of the ten samosas. It begins once the plates have landed, reaches its full height in about three seconds and goes on for as long as the page is there. The back row's steam ends just under the title bar.
- **How it moves:** the strands leave the samosa close and straight. As they rise (about 24 px a second) they slow down, sway, curl, spread and thin out. The steam is drawn live on every screen frame: there is no clip and no loop to notice.
- **How strong it is:** denser before the light wall than over the orange table, so that it looks equally soft on both.
- **It is only there to look at:** it lies over the plates and under the title bar, the label bar, the 2s, the options and the hand. No tap, voice line or highlight waits for it, and it has no sound.
- **Where it is left out:** with motion turned down, and in a browser without WebGL (drawing with the graphics chip). The page is then as it was.
- **It never holds the page up:** the chip prepares the steam's program on the side, and the pattern it is drawn from is made in small steps.
- **Checked:** the opening, both voice lines, the waiting phase, three wrong taps with the hand, the right answer with the praise and the move to page 6, the speaker button, blocked sound, motion turned down, a browser without WebGL, and the page opened from disk, all with no errors in the console. Played beside the page without steam (waiting, three wrong taps, the right answer), none of the 247 events is missing or added, and a tap is answered as quickly as before. The steam is drawn 60 times a second and each picture takes the page less than 0.2 ms; on a processor slowed four times the page drops no more frames than without it. On leaving the page the drawing stops and its memory is freed. Looked at on 844 × 390, 1024 × 768, 1440 × 900 and 1920 × 1080; all pages of the lesson open. Not tried on a real phone or tablet yet.
- **Files:** app.js (`T3Z`: `STEAM`, `steamOn`), style.css (`.t3z-steam`) and the version strings in index.html and MT03A01_L03_S11.html. No new pictures or sounds. The previous files are in `_backup_2026-12-29_before_t3c_steam/`.

## Page 4 (T3b): the bangles on the stairs 2026-12-29 (row 97)

- **The layout** is Figma 817-4502. The stairs, the three trays, the bar "[ ] बार 5 = 15" and the title bar are within 1 px of the frame, and the blank has Figma's own dashes. The room is the same picture as before.
- **The options** are not in the frame. Each one stands under the middle of its tray (x 308.5, 668.5, 1028.5), at y 600: 40 px below the stairs and 38 px above the bottom edge. Their size, colours and order are as before.
- **The trays land** on their steps together, on the bangles' jingle as before. New: the bangles tremble for 0.8 s as the trays touch down.
- **The bangles sway** all fifteen together, 2.6 degrees at most (3.4 px at their tops), for 3.2 s, and the swing dies away. Each ring leans from its foot, with its far side behind the roll and its shadow on the cloth. A light passes over them from left to right as they move. The first time is on "चूड़ियों" in the opening line. After that it comes 10 s after they have come to rest, and only while the page waits for the child and nothing is being said. A voice line or a tap quiets the sound at once; the bangles finish their swing. With motion turned down they stand still and there is no sound.
- **The sound** (`sfx_t3b_sway.wav`, new): one soft clink, or two close together, at each end of a swing. They are single clinks taken from the bangles recording the page already uses. Under the voice it plays at half its loudness.
- **The bar** comes in whole on "कुल", as before, now in one soft pop at its new place on the wall. It can be read about a tenth of a second into the word.
- **The highlights** come on the same words as before, still a glow and a slight pop, in warm white that turns to gold. While the bangles sway by themselves they are softly lit too.
- **After the right answer** the 5s stand on the fronts of the steps, each under its tray. The 3 has further to fly to the blank, so it takes 0.72 s (0.64 s before).
- **The tray picture** is a new one. It is taken apart into the empty tray, its front rim, the five bangles, the far sides of four of them and their shadow. Laid on each other again they give the picture back (0.6 of 255 levels apart on average).
- **Checked:** the opening with both voice lines, the waiting page with the second sway and the line after 12 s of stillness, three wrong taps with the hand, the right answer and the praise, the speaker button, blocked sound, a hidden tab, leaving the page in the middle of a sway, reduced motion, and the page opened from disk, all with no errors in the console. The bangles never move more than 0.8 px from one frame to the next, and start and stop exactly at rest. It runs at 60 frames per second, also on a processor slowed four times; only the opening frame is long (0.2 s, 0.3 s on the old page). Nothing runs off the screen at 667 × 375, 844 × 390, 1024 × 768, 1280 × 1024 and 1440 × 900. The other 18 pages look the same as before. Not tried on a real phone or tablet, and nobody has listened to the new sound on this page yet.
- **Files:** app.js (`T3Y`, `T3Y_SFX`, `ASSET_SIZES`), style.css (`[T3b bangles]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings, and 32 new files in `assets/t3b/` (280 KB): `t3b_stairs.webp`, `t3b_tray4*`, `t3b_rim4.webp`, `t3b_shade4.webp`, `t3b_bangle4_*`, `t3b_glow4_*`, `t3b_shine4_*` and `sfx_t3b_sway.wav`. `t3b_table.webp`, `t3b_box3.webp` and `t3b_bangle3_*` are no longer loaded; they are still in the folder. The previous files are in `_backup_2026-12-29_before_t3b_stairs/`.

## Page 3 (T3a): the green tray in the middle 2026-12-29 (row 96)

- **The order** from left to right is now maroon, green, purple (before: green, maroon, purple). The three places, the trays' size, the options under them and all highlights, sounds and voice lines are as in row 95.
- **What goes by the trays' order** still runs from left to right: the trays light up maroon, green, purple, and the hint that counts one tray's four horses counts them on the left tray, now the maroon one.
- **Checked:** the opening with its highlights, the waiting phase with the second rocking, three wrong taps with the hand, the right answer and the praise, reduced motion, and the sizes 844 × 390 and 1024 × 768, all with no errors in the console. The events come in the same order as before the swap, and all pages of the lesson open.
- **Files:** app.js (`T3X`, `TRAYS`) and the version strings in index.html and MT03A01_L03_S11.html. The previous files are in `_backup_2026-12-29_before_t3a_green_centre/`.

## Page 3 (T3a): the orange trays 2026-12-29 (row 95)

- **The trays** are the three new pictures. Each one took the place of the teal tray with the same saddle cloths: green, maroon, purple (order replaced the same day: row 96). All three are 400 × 244.5 px (the teal ones were 387 × 216), on one line, 24.5 px apart; the last one ends where the title bar ends. The horses are about 14% bigger than before. The pictures had slightly different proportions, so their height is changed by up to 2.7% to make the trays equal.
- **The options** stand under the middles of their trays, 53 px higher than before (y 555). Title bar to horses, trays to options and options to the bottom edge are now the same 83 px. Their size, colours and order are as before.
- **The toys rock as before**: the same swing, the same moments and the same sound. They roll on the new horses' own rockers (a circle of 95 px, 91 before), so the rockers stay on the tray and do not slide.
- **The glows** come on the same words, in colours that suit the new trays: the toys in white going over into pale lemon, the trays in white going over into sunny yellow (the teal trays had an aqua glow).
- **Each picture** is taken apart like the old ones: the empty tray, the toys' shadows on it, and the four toys. Laid on each other again they give the picture back (0.4 of 255 levels apart on average).
- **Checked:** the opening, both voice lines, the rocking (also the second time), three wrong taps with the hand, the right answer and the praise, the speaker button, blocked sound, a hidden tab, reduced motion, and the page opened from disk, all with no errors in the console. Played beside the old page (waiting, three wrong taps, the right answer), all 120 events come in the same order, at most 0.25 s apart. It runs at 60 frames per second, also on a processor slowed four times; there only the opening frame is long (0.2 s, as on the old page), and in one of two runs one frame was dropped as the trays came in. Nothing runs off the screen at 844 × 390, 1024 × 768, 1280 × 1024 and 1440 × 900, and all pages of the lesson still open. Not tried on a real phone or tablet, and nobody has listened to the rocking sound on this page yet.
- **Files:** app.js (`T3X`, `ASSET_SIZES`), style.css (`[T3a trays]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings, and 23 new files in `assets/t3a/` (335 KB): `t3a_tray4_*` and `t3a_glow4_*`. `t3a_tray3_*` and `t3a_glow3_*` are no longer loaded; they are still in the folder. The previous files are in `_backup_2026-12-29_before_t3a_orange_trays/`.

## Pages 3 to 11: the title bar comes in at once 2026-12-29 (row 94)

- **The entrance:** as the page opens, the bar, the bird in its circle, the speaker and the whole question come in as one piece. They drop 28 px into place while they fade in, go 4 px past it, settle, and are at rest after 0.6 s. The lesson's soft text sound plays with it, once.
- **Before:** the bar came in empty after 0.1 to 0.6 s, and the question only when the voice reached it, between 1.8 s (page 11) and 8.4 s (page 7) after the page had opened.
- **The answer bars of pages 4 and 5** ("[ ] बार 5 = 15" and "5 बार [ ] = 10") still come in whole on "कुल", with the soft sound that is heard there, as before.
- **Unchanged:** the title's place, size, colours and words, and everything after it: the trays, boxes, plates, garlands and rows, the voice lines, the highlights, the options, the answers, the speaker and the 12 s of stillness.
- **Measured:** the question is first seen 11 to 50 ms after the page opens and is fully clear at 77 to 117 ms. About 60 frames a second, also on a processor slowed four times. Every change and every sound on the nine pages was logged in the old and the new version, from the opening to the speaker's repeat: only the title's own differ. Played through on every page: a wrong answer, the right one and on to the next page; 12 s of stillness on pages 4 and 9; page 3 also the real way in, from the bird screen. With motion turned down the title is simply there. Looked at on a phone (844 × 390), a tablet (1024 × 768) and a large screen (1920 × 1080), and opened from the disk. Not tried on a real phone or tablet.
- **Files:** app.js (`T3X`, `T3Y`, `T3Z`, `T4E`, `T5M`, `T5S`, `G1P`, `G1Q`, `G2M`), style.css (the `-bar` and `-w` rules of these pages, one new animation `qTitleIn`) and the version strings in index.html and MT03A01_L03_S11.html. card.json and the assets are unchanged. The previous files are in `_backup_2026-12-29_before_title_at_once/`.

## Page 2 (T2): the blazers make room a step at a time 2026-12-29 (row 93)

- **What was wrong:** on line 5 the blazers went all the way to 711-15526, the top left, while the grid was still empty.
- **Now** the blazers and the sum are one group, which moves in three small steps, 1.1 s each. On each of them it moves only as far as the new thing needs:

| when | what comes in | the group moves |
|---|---|---|
| line 5, "कुल कितने बटन" | nothing | not at all: the blazers light up where they stand (711-15316) |
| line 6, "इसलिए हम 4 को …" | the 4s, from behind the blazers | up 76 px, still in the middle |
| after line 7, "… 20" | = 20, on the right | 94 px to the left, 47 px up |
| line 8, "इसे हम …" | 5 बार 4 = 20, below | up 30 px, and stands as in 711-15526 |

- The voice, the highlights and the moments at which the numbers and signs come in are as before. The soft whoosh of the old move is now on the first step, and the brace fades as its 20 flies off (it used to stay 0.34 s longer), so that it does not pass by the bird's head.
- **Measured:** the group moves at most 4.5 px a frame and never jerks. At the start and at the end blazers, buttons, boxes, digits and signs are within 1 px of 711-15316 and 711-15526. A frame takes 1 to 3 ms on average on a processor slowed four times. Looked at on a phone (667 × 375), a tablet (1024 × 768), opened from the disk and with motion turned down. Not tried on a real phone or tablet, and nobody has listened to it yet.
- **Files:** app.js (`T2X`), style.css (`[T2 tailor]`, the group's rules), the version strings in index.html and MT03A01_L03_S11.html. The previous files are in `_backup_2026-12-29_before_t2_steps/`.

## Page 3 (T3a): the trays on the floor, the toys rock 2026-12-29 (row 92)

- **The layout** is Figma 805-4092, drawn at its own size from the frame's pictures and numbers: the room with its pink floor, the title bar (now with the numbers of pages 4 to 8) and three teal trays, the toys' saddle cloths green, maroon and purple. The frame shows no options; they keep their place, size and colours. (Trays, glow colours and the options' place replaced the same day: row 95.)
- **The toys rock** all twelve together, 3.4 degrees at most, for 3.7 s, and the swing dies away. Each one rolls on its own rockers, which stay on the tray, with its shadow under it. The first time is on "खिलौनों" in the opening line. After that it comes 10 s after the toys have come to rest, and only while the page waits for the child and nothing is being said. A voice line or a tap quiets the sound at once; the toys finish their swing. With motion turned down they stand still and there is no sound.
- **The sound** (`sfx_t3a_rock.wav`, new): a soft knock of wood at each end of a swing, a faint roll in between. It is made from page 2's recorded steps, with a soft ring added. Under the voice it plays at half its loudness.
- **The highlights** come on the same words as before, still a glow and a slight pop. The toys glow in a warm white, which reads on the teal; the trays in white that turns into their own aqua, which reads on the pink floor. While the toys rock by themselves they are softly lit too.
- **On a 4:3 tablet** the strip above the stage carries on the wall alone: this room's wall is low, and its mirror image brought a second skirting board to the top of the screen.
- **Measured:** the trays and the toys are within 0.75 px of Figma's own render, most of them within 0.5. All twelve toys have the same angle on every frame, at 60 frames a second, also on a processor slowed four times. Each knock is within 15 ms of the end of its swing. The options are at the same pixels as before. Played through: three wrong taps, the right one, the speaker, 12 s of stillness; opened from the disk, with sound blocked, with motion turned down, and with the tab hidden in the middle of a swing. Looked at on a phone (844 × 390), two tablets (1024 × 768, 1280 × 1024) and a laptop (1440 × 900). Not tried on a real phone or tablet, and nobody has listened to the new sound yet.
- **Files:** app.js (`T3X`, `T3X_SFX`, `ASSET_SIZES`), style.css (`[T3a trays]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings, and 23 new files in `assets/t3a/` (423 KB): `t3a_room3.webp`, `t3a_tray3_*`, `t3a_glow3_*` and `sfx_t3a_rock.wav`. `t3a_room2.webp` and `t3a_tray2_*` are no longer loaded; they are still in the folder. The previous files are in `_backup_2026-12-29_before_t3a_floor/`.

## Page 2 (T2): the blazers glide to the grid 2026-12-29 (row 91)

- **The change of screen** (1.3 s, on page 1's whoosh) starts as soon as the tailor has walked off. The shop fades into the grid paper and comes a little nearer as it goes, the stands fade out, and the five blazers glide to their places in 711-15316. On the way each one turns from its picture on the stand into the one from the front, with its four buttons on all the time. The 4s over the blazers (129-2850) are gone.
- **Line 4** (the equal groups) is on 711-15316: each blazer's buttons in turn, then all four of each in turn on "4-4", then the five blazers in turn. **Line 5:** as the voice asks for the total, the blazers glide up together to 711-15526, making room for the sum (replaced the same day: row 93). **Line 6:** each blazer's four buttons light up and its 4 comes out from behind it and glides down to its place; its white box opens as it arrives. Then + + + +. **Lines 7 to 10** and आगे (only after the last line) are as before.
- **Not in the two frames:** 5 बार 4 = 20 still turns into 5 × 4 = 20 where it stands (82-3322). The bird and the speaker are as row 75 has them.
- **Measured:** blazers, buttons, boxes, digits and signs are within 1 px of the two frames. The two pictures of a blazer are matched along their edges to 0.1 px, so no edge is seen double on the way. A frame takes about 1 ms to draw on average, 2 ms on a processor slowed four times (60 frames a second allow 16.7 ms). Pages 1 and 3 to 11 look exactly as before; the code of all the other pages is unchanged. Looked at on two phones (844 × 390, 667 × 375), a tablet (1024 × 768) and a laptop (1440 × 900), opened from the disk, with motion turned down, with the tab hidden and the page left in the middle of the change. Not tried on a real phone or tablet, and nobody has listened to it yet.
- **Files:** app.js (`T2X`, `ASSET_SIZES`), style.css (`[T2 tailor]`; page 1's rule for the white boxes now serves page 2 as well), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings, and one new picture (352 KB): `assets/t2/t2_blazer_turn.webp` (the blazer turning, 24 pictures made from its two views). The previous files are in `_backup_2026-12-29_before_t2_transition/`.

## Page 2 (T2): the new tailor 2026-12-29 (row 90)

- **The tailor** is the picture the user gave (`Tailor with a Golden Button Stitcher.png`), in the old one's place and as tall as he was. While he stands he blinks every 9 s, as before.
- **His walk** between the blazers is the first GIF's: his hand leaves the lever, the press goes up in his other hand and comes down again at the next blazer. He walks off as in the second GIF, the press held up and his near arm swinging. Each step takes half a second.
- **At each blazer** the lever goes down and up four times, half a second each, with a tick as it is down and a zip as it comes up. The blazer's 4 buttons come on unseen behind him as he walks on, so none shows while he presses (as in row 48).
- **Smooth:** his body moves on every frame of the screen, and his head and face stay steady. His upper body and his legs are separate drawings from the two sprites, with some in-between ones made from them, so that a new drawing of him comes up about 25 times a second as he walks. Where one shoe passes the other, the sprite has the two as one dark shape; here each has its own outline.
- **Where he stops:** with the press 12 px right of the middle of the buttons, so that the blazer before, its buttons on, is all in view.
- **Kept:** the voice, his footsteps, the tick and the zip (they were the needle's and the thread's), the blazers, and everything after he has gone (row 91). His part takes 18.9 s; it was 21.1 s.
- **Measured:** Played in real time, none of the 1,136 frames of his way was late, as on the old page (in one run, while other programs were loading the computer, 11 were). Each of his 57 sounds is heard within 7 ms of its frame. From one frame to the next his pace changes by about half a pixel at most. Looked at opened from the disk, on two phone sizes (844 × 390, 667 × 375) and on a sharp (2×) screen, with the tab hidden and with the page left in the middle of his walk. If the big picture does not load, his standing picture goes the same way. Not tried on a real phone or tablet, and nobody has listened to it yet.
- **Files:** app.js (`T2X`, his drawings and ways in `T2M`, `ASSET_SIZES`), style.css (`[T2 tailor]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261229e`), and two new pictures: `assets/t2/t2_tailor2_sheet.webp` (2.6 MB; the old sheet was 1.8 MB) and `t2_tailor2_stand.webp` (75 KB). The old `t2_tailor_sheet.webp` and `t2_tailor_stand.webp` stay on disk and are no longer downloaded. The previous files are in `_backup_2026-12-29_before_t2_new_tailor/`.

## Page 1 (T1): faster sowing, the pots glide to the grid 2026-12-29 (row 89)

- **Pari** needs 11.2 s for the four pots and the walk off (it was 15.6 s): pot to pot in 0.77 s (was 1 s), a seed every 0.32 s (was 0.44 s). Her body moves on every frame of the screen, the foot she stands on stays where it came down, and her head keeps still over her shoulders. Her first three seeds still land on "3", "बीज" and "बोए".
- **The change of screen** (1.3 s, on the lesson's whoosh): the courtyard fades into the grid paper and comes a little nearer as it goes. The four pots glide up to their places in 764-2533, each turning from its side view to its view from above, with its seeds on the soil all the way. The 3s over the pots (120-1387) are gone.
- **Lines 3 and 4** (the groups) are on 764-2533. **Line 5:** the pots move up and get smaller, to 764-2295, to make room for the sum. **Line 6:** each pot's 3 comes up out of it, its seeds lit, and glides down to its place; its white box opens as it arrives. Then + + +. **Lines 7 to 9** (6, 9, 12, "= 12", "4 बार") are as before, in the new places. **Line 10:** pots and sum move up a little (773-3173) and 4 बार 3 = 12 comes in under them. **Line 11:** बार turns into × and its row closes up round it (773-3425).
- **आगे** is hidden until the last line has ended.
- **Not Figma's:** in 764-2295 the pots are drawn without seeds; the other three frames have them, so they keep them there too. The "12" of the second row is in the middle of its box (3 px), as in row 75. The bird and the speaker are as row 75 has them.
- **Measured:** pots, boxes and signs within 1 px of the four frames. Played in real time with the voice: each seed's sound is on its landing, each heel on its foot (the first two of 20 are up to 0.03 s early). A frame takes 1 to 2 ms to draw on average, and nearly always under 6 ms on a processor slowed four times (60 frames a second allow 16.7 ms). Pages 2 to 11 look exactly as before; the code of pages 12 to 19 is unchanged. Looked at on two phones (844 × 390, 667 × 375), a tablet (1024 × 768) and a laptop (1440 × 900), opened from the disk, with motion turned down, with the tab hidden and the page left in the middle of the walk and of the change of screen. Not tried on a real phone or tablet, and nobody has listened to it yet.
- **Files:** app.js (`T1X`, `ASSET_SIZES`), style.css (`[T1 pots]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261229b`), and three new pictures (296 KB): `assets/t1/t1_pot_turn.webp` (the pot turning, 24 pictures made from the two views), `t1_pot_top2.webp`, `t1_seed2.webp`. The old `t1_pot_top.webp` stays on disk and is no longer downloaded. The previous files are in `_backup_2026-12-29_before_t1_transition/`.

## Pages 12 to 18 (G3): the sci-fi machine 2026-12-29 (row 88)

- **The machine and the room** are Figma's four frames. In the browser the machine, the rockets, the tray, the batteries, the cable and the option frames are within 1 px of them. 747-1521 and 747-1711 are the same screen 4 px apart; the later one is built. The bird stands where each frame has it and moves with the camera.
- **The power button:** the camera moves onto the screen in 1.3 s while the display runs through a tunnel of light, starts up and fills a battery. Then the first rocket comes.
- **Each rocket arrives in its own way**, and the display changes in its own way before it:

| page | rocket | how it arrives | batteries (bays × in each) |
|---|---|---|---|
| 12 | red | printed by lasers | 3 × 2 |
| 13 | blue | a hologram from a projector | 2 × 4 |
| 14 | green | data rain | 5 × 2 |
| 15 | yellow | radar | 4 × 3 |
| 16 | purple | hexagon tiles | 3 × 5 |
| 17 | copper | a blueprint | 5 × 4 |

- **The tray** is one picture for all six. Its bays and batteries are laid out from numbers (`SETS`). On the voice's words the bays open, a beam scans the batteries in as a mesh and they turn solid.
- **The answer:** a tap closes four corners on the option and a line of light reads it. Right: green, a wave of light over the display, confetti. Wrong: red, the display breaks up for a moment. The three steps of help, the 12 s reminder and every voice are as they were.
- **The launch:** the rocket goes to the window as a beam of light; a sight and the tower's lights come on one by one. The window's frame is new. The flight itself is unchanged.
- **The finale:** the dancing bird is in the new room beside the machine, whose screen shows a map. After the voice's "वाह दोस्त, आपने सभी रॉकेट अंतरिक्ष में पहुँचा दिए।" the six fly off one after another, smaller and smaller, to a far planet, which lights up as the last one is there. Then the celebration, as before.
- **Copper's options** are in Figma's new order: 5 + 4 = 9, 5 x 3 = 15, 5 x 4 = 20.
- **The music** on these pages is `bgm_g3.ogg`, made from the folder's `soundtracklegends-intro-futuristic`: its opening and eight bars, set to loop. It has the lesson's music levels (0.13 waiting, 0.03 under a voice or sound); the two tracks cross over in 1.5 s at page 12.
- **The sounds**, all cut from the folder and set to one loudness:

| sound (`sfx_g3_…`) | from | used for |
|---|---|---|
| ui | soundshelfstudio-ui-click | options coming in, a tap |
| link | ui-sounds-pack-2-sound-7 | the cable, the sight locked, a right answer |
| data | alex_jauk-futuristic-computer | the scan of the batteries, the start-up, data rain |
| beam | freesound_community-futuristic-beam | the laser print, the hologram |
| static, tune | freesound_community-futuristic-radio-tuning | a wrong answer; the blueprint |
| pulse | freesound_community-futuristic-smg | the lasers, the tiles, the rocket powered |
| hud | gregorquendel-sci-fi, circuits hum | the display coming on |
| ping | soul_serenity_sounds-futuristic-noises | the radar, a rocket reaching the planet |
| pew | sound-work-futuristic-gun-shot | the six flying off |
| zoom | trading_nation-transition-futuristic-ufo | the camera's long moves |
| holo | vadim_makes_sound-futuristic-hologram | holograms, the beam to the window |

- **Smoother on slow devices:** the confetti of these pages is the same paper, drawn on one canvas (`paper` in app.js). It was 600 to 840 moving page elements in the finale.
- **Found on the way:** when the tab was left in the middle of a launch, the rocket was gone on coming back and its smoke hung in the air. These pages now stand still while the tab is hidden and go on from there.
- **Measured** in a desktop browser. On a processor slowed four times: 52 to 59 frames a second on average, and 55 in the finale (35 before, about 14 in its second half). All six rockets and the finale were played through; three wrong answers, the hint, the reminder, jumps in and out in the middle of a launch, "reduce motion" and opening from the disk were tried, with no error. All 19 pages were opened. Screens: 844 × 390, 1024 × 768, 1333 × 750 and 1920 × 1080. Not tried on a real phone or tablet.
- **Files:** app.js (the "[G3 rocket]" part, `BGM`, `G3R_SFX`, `ASSET_SIZES`), style.css (its "[G3 rocket]" part), card.json (G3 to G3_7) and the same card in both HTML files, their version strings (`l3s11-20261229a`). New in `assets/g3/`: 20 pictures, 12 sounds and the music. 19 files of the old machine are no longer downloaded and stay on disk. The previous files are in `_backup_2026-12-29_before_scifi_rocket/`.

## Pages 19 to 28 removed, the celebration, the background music 2026-12-28 (row 87)

- **The pages:** 19 in all now (Tutorial 8, Guided 10, the celebration). G3_7, the finale with the dancing bird, goes on by itself to the celebration.
- **The celebration** is the reference's, moment by moment: she jumps in the burst of stars (its numbers: 80 stars and 20 dots, three shots 150 ms apart) on its sound, then says "शाबाश! आपने कर दिखाया।", then idles. The voice and the sound are its own clips; the voice is raised 3 dB to sit with this lesson's other voices. As in the reference, tapping her does nothing any more (she used to laugh).
- **Better than the reference in three small things:** her pictures are the same frames drawn larger; her beak follows the voice to its end (the reference's stops half a second early); and the one idle frame whose fingertips were cut off has whole hands (`cel_idle2.webp`).
- **No standing still:** her three big sheets are opened ahead and off the page's own thread (`SwiftieSheets`). Before, she froze for 0.13 to 0.19 s as each was first shown.
- **The music** (`BGM`): `standard_background_music_2.ogg`, looped, with the reference's levels and times:

| when | level |
|---|---|
| the page waits for the child | 0.13 |
| the page shows something by itself, with no sound | 0.08 |
| any voice or sound effect | 0.03: down in 0.18 s, up again in 0.6 s |
| the celebration | fades out in 0.6 s, as the reference has it |

- What sounds is noticed where sound is made, so no page has to announce it. It stops with the game when the tab is hidden and comes back at its level. Where a page may not set a volume (iPhone, iPad) it goes through WebAudio. The old music was mastered so low that it could not be heard.
- **Found on the way, reduced motion:** with a device's "reduce motion" setting on, the toys, trays, eggs, the machine and the title bars of pages 3 to 12 never came in (since 2026-12-16), so the questions could not be answered. A blanket rule switched their entrance off instead of finishing it at once. Fixed in style.css ("reduced-motion"); nothing changes without that setting.
- **Measured** in a desktop browser. The celebration's frames against the reference's at the same moments; no gap over 26 ms, 50 at the most on a processor slowed four times. The music is asked for 3 ms after the play tap and never sounds before it; its level was sampled every 50 ms on pages 1, 3, 4, 12, 13, 18 and 19 and was never above 0.03 under a sound. All 19 pages were opened with no error. Pages 3 to 18 were played through with "reduce motion" on, and pages 3 to 10, 12, 13, 17 and 18 without. Also opened from the disk, and the celebration on 844 × 390, 1024 × 768 and 1920 × 1080. Not tried on a real phone or tablet.
- **Files:** app.js (`BGM`, `SwiftieSheets`, the celebration, `ASSET_SIZES`), style.css, card.json and the same card in both HTML files, their version strings (`l3s11-20261228d`). New: `assets/Audio/vo_cel_shabash.wav`, `sfx_celebrate.ogg`, `standard_background_music_2.ogg`, `assets/swifty/cel_idle2.webp`. 66 files that only the removed pages, the old ending and the old music used are no longer downloaded and stay on disk. The previous files are in `_backup_2026-12-28_before_music_and_ending/`.

## Page 8's rows, the boxes of pages 9 and 10, the buttons of pages 3 to 8 2026-12-28 (row 86)

- **Page 8** (602-593): the school, the ground with its two white lines, and three rows of five children, one behind the other (x 250, 536 and 826, y 177), each on its soft shadow and with its button below it. The rows step up to their places one after another. On the voice a row lights up whole, with a glow and a slight pop from the ground: one by one on "बच्चे खड़े", "हर पंक्ति में" and "3 बराबर समूह", all three on "कुल बच्चों". No child lights up alone.
- **The boxes:** page 9's (192-255) and page 10's (198-499) are 236 × 100, in Figma's new look and places.
- ⚑ **5 x 2 on page 10:** Figma's box says 5 x 3. All four voice lines that name the numbers say "पाँच गुणा दो", and the tray they call right has 5 boxes of 2, so the box keeps 5 x 2 in the new look. 5 x 3 would need those four lines recorded again and the middle tray (5 boxes of 3) made the right one.
- **The buttons:** the reference's: 216 × 104 px, corners 24, a 4 px edge and an 8 px lip. They stand at y 608 on all six pages, below what the page counts. The numbers are 58 px, the signs 48.

| page | edge | lip | numbers |
|---|---|---|---|
| 3 | terracotta #F47B30 | #BF4A17 | #7A2E10 |
| 4 | plum #D6408F | #9B1261 | #830758 |
| 5 | olive #7FA31B | #4B6A05 | #405C03 |
| 6 | violet #8B7CF0 | #5A47C2 | #413C6C |
| 7 | blue #3B8FF0 | #1B5CC4 | #012F76 |
| 8 | teal #17A98C | #0B6F5C | #0A4B3F |

- A right button goes green, as before. The hand that shows the answer after the third wrong tap stands a little further to the right, so it hides no number.
- **Not changed:** the pops, wiggles, pulses, voices and sounds. Pages 3 to 8 were played beside the old ones (right at once, three wrong taps, 12 s of stillness): the same sounds in the same order.
- **Files:** app.js (`T3X`, `T3Y`, `T3Z`, `T4E`, `T5M`, `T5S`, `G1P`, `G1Q`, `ASSET_SIZES`), style.css (`[option buttons]` and each page's block), card.json and both HTML files. New: `assets/t5b/t5b_school.webp`, `t5b_row.webp`. The previous files are in `_backup_2026-12-28_before_new_options/`.

## Pages 12 to 18 (G3): the new launch site, a voice in the finale 2026-12-28 (row 85)

- **The launch site** (`g3_site.webp`, from Figma 695-6519) is seen in the window and over the whole screen, in all six launches. Figma's new sky there has no clouds, so the two that drifted in the window are gone. The clouds the rocket flies past, higher up, are as before.
- **The tower:** its two arms are cut out of the new picture and swing away on the same two hits as before. They fold in behind the platforms and close completely, so nothing of them is left on the tower. The lights climb the new tower and the red one blinks on its top.
- **The places** (px of the 1333 × 750 frame: left, top, size; before → now):

| | in the window (695-6699) | over the whole screen (695-6519) |
|---|---|---|
| red rocket, 156 × 234 and 204 × 306 | 564, 168 → 555, 219 | 529, 121 → 527, 191 |
| the other five, 160 × 240 and 174 × 262 | 553, 151 → 553, 211.5 | 539, 155 → 542, 232.5 |
| the shadow | 588, 379 → 586, 434 | 566, 403 → 564, 473 |

- **The other five rockets:** Figma's new frames show the red one only. The others keep their own sizes and stand on the same spot: their middle and their feet are where the red one's are.
- **Between the two places** the rocket goes straight from one to the other as the camera goes in. In Figma's two frames on the way (695-6882, 695-7065) it is first a little smaller and then bigger again; that is not copied, as it would seem to shrink and grow on its pad.
- **With the pad:** the smoke, the fire's light on the ground, the end of the trail and the pad's glow are 70 px lower too.
- **The finale's voice** (`vo_g3_s26.wav`, the user's audio_21 as it is, 4.32 s) starts with the first confetti, 4.7 s into the finale, as the bird dances. The fanfare is turned down to 0.32 under the words (it was 0.85 all through); its last chord comes at 0.85 in the voice's short pause after "दोस्त". The page ends when it did, 12.3 s in, and never before the voice has ended.
- **Not changed:** the machine, the questions, the options, the other voices and sounds, the timing of the launch, the sky, space and the finale's moves.
- **Measured** in a desktop browser. The recorded pictures lie on Figma's four frames: 1.9 to 4.0 of 255 different on average, the red rocket within 0.4 px of its place, the tower within 0.5 and the pad within 1. All six rockets and the finale were played through with no error; also jumps in the middle of a launch and out of the game. Of 961 frames of blue's launch none took over 16.8 ms in two runs (one single 67 ms frame in a third); on a processor slowed six times no frame of the flight took over 34 ms. The voice starts within 0.04 s of the confetti, is 14 dB louder than the other sounds under its words, and ends 3.5 s before the page does. Looked at on a page, phone (844 × 390), tablet (1024 × 768) and laptop (1440 × 900) screen, opened from the disk, and with reduced motion. Every other page of the lesson was opened once, with no error. Not tried on a real phone or tablet.
- **Files:** app.js (`G3R`, `ASSET_SIZES`), style.css (`[G3 rocket]`: the site, its arms, the glow, the sky above it), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261228b`). New: `assets/g3/g3_site.webp`, `g3_site_arm1.webp`, `g3_site_arm2.webp` (70 KB) and `assets/Audio/vo_g3_s26.wav`. The old `g3_view.webp`, `g3_arm1.webp` and `g3_arm2.webp` stay on disk and are no longer downloaded. The previous files are in `_backup_2026-12-28_before_new_site/`.

## Pages 12 to 18 (G3): the rocket game on the new machine 2026-12-28 (row 84)

- **One scene, seven pages** (`G3R`; types G3_ROCKET and G3_FINALE): G3 red, G3_2 blue, G3_3 green, G3_4 yellow, G3_5 purple, G3_6 copper, G3_7 the finale. The scene is handed from page to page, so no page change is seen. The next rocket's files are asked for as a rocket's page starts. A jump from the dev menu, in the middle of anything, starts a page afresh and stops every sound.
- **The start** (672-1495, 672-30): the same landing, title in pixels, bird, voice and sounds, on the new machine. The bird is 377 × 369 px (was 408 × 400). The six rockets come up in pixels on the screen, hop and glow on their words.
- **The button:** the hand taps on it once the bird has gone. A current runs round the screen, the camera goes in a little (1.157 times), a grid, a dial and running data come up over the bar, then the battery fills, the red rocket comes up in pixels and is scanned.
- **A question** (672-396, 579, 762, 945, 1128, 1311): on "रॉकेट" the rocket glows and its cables run out; the trays dock one by one on "तीन खाने", the batteries go in tray by tray on "दो बैटरियाँ", all the trays glow on "कुल कितनी बैटरियाँ". The three options come up after the line. The words were timed in every clip, for each rocket.
- **The answers** are as before: the wiggle and the voice, the hint, the answer explained with the hand on the right option, the green option with the confetti and the praise, the question again after 12 s of stillness.
- **The flight** (672-3333, 624-2076, 624-2256, 673-3877 to 673-4440): lights run from the trays along the cables into the rocket. The camera looks up to the window, goes in to the full screen, the tower's arms swing away, and the rocket is launched at once: flame, smoke rolling out over the pad, lift-off, the climb past the clouds. Then the camera comes back out of the window, the rocket flies off over its top, and the camera comes down to the machine for the next one.
- **The finale** (682-6302): the copper rocket flies on from the sky into space, the other five come up beside it, the camera comes back out of the window, and the bird dances beside it with confetti over the whole screen. Then page 19 follows by itself.

| rocket | trays and batteries | options (the right one in bold) |
|---|---|---|
| red | 3 trays of 2 | 3 + 2 = 5 · **3 x 2 = 6** · 3 x 3 = 9 |
| blue | 2 trays of 4 | **2 x 4 = 8** · 2 x 3 = 6 · 2 + 4 = 6 |
| green | 5 trays of 2 | 5 + 2 = 7 · 5 x 3 = 15 · **5 x 2 = 10** |
| yellow | 4 trays of 3 | 4 + 3 = 7 · 4 x 2 = 8 · **4 x 3 = 12** |
| purple | 3 trays of 5 | 3 + 5 = 8 · **3 x 5 = 15** · 3 x 4 = 12 |
| copper | 5 trays of 4 | **5 x 4 = 20** · 5 x 3 = 15 · 5 + 4 = 9 |

- **Decided without asking:**
  - The order is Figma's and the voices': green before yellow.
  - Purple's and copper's options: Figma has yellow's there as placeholders, so these are new, made to the voices' answers.
  - Blue's first option has a small x like all the others (Figma: a capital X).
  - The count "तीन, दो, एक" is gone, as the launch comes at once.
  - The sky keeps the full screen's blue as the camera comes back out (Figma's frames there are a little paler), so its colour does not change.
- **Not reached:** the Google slides 13 to 15 need a sign-in, and Pixabay refuses automated requests. The sounds are the user's own, plus a 3 s fanfare for the finale made from plain tones (`sfx_g3_win.wav`).
- **Measured** in a desktop browser. The recorded pictures lie on Figma's frames: 2 to 5 of 255 different on average on the question screens and in red's flight up to the sky. The whole game was played through right at the first try, with no error and no frame over 50 ms; also three wrong taps, 12 s of stillness, jumps in the middle of a launch, from page 11 and on to page 19. On a processor slowed six times no frame from the energy to the next rocket takes over 34 ms, and the finale is still drawn about 58 times a second. Looked at on a page, phone (844 × 390), tablet (1024 × 768) and laptop (1440 × 900) screen, opened from the disk, with reduced motion, and on a slow line (3 Mbit/s). Not tried on a real phone or tablet.
- **Files:** app.js (`G3R`, `G3R_SETS`, `ASSET_SIZES`; in the engine `clearHost`, `mountSlide`, `mountSlideNow` and `Assets.soon`, for the handing over), style.css (`[G3 rocket]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings. New: 30 files in `assets/g3/` and the 20 voices `assets/Audio/vo_g3_s06.wav` to `vo_g3_s25.wav`. The old machine's pictures stay on disk and are no longer downloaded. The previous files are in `_backup_2026-12-28_before_g3_machine/`.

## Page 11 (G2): one opening, a tight rope, matches both ways 2026-12-27 (row 83)

- **The opening** (`G2M`): the six cards come up stacked in the middle of their columns and open out to their places once, in 0.53 s. The three shuffle moves and their whoosh are gone; the opening has no sound.
- **Matching at once:** it opens as the cards are in place, 1.2 s after the page starts. The title's voice line starts at the same moment, with its title text and highlights as before, and a rope can be drawn while it is said. The line goes on while a rope is held and stops when an answer is given. The hand's 2 s demonstration comes after the line only if no rope has been drawn yet. The speaker opens when the line and the demonstration are over.
- **The rope:** it sagged 12% of its length (60 px at most) on a soft spring. Now it is 1.2% (6 px at most) and follows the finger at once, held or matched. Its look, thickness and creak are the same.
- **From the right to the left:** a rope can be drawn out of a form's hole too.
  - Right: the end goes down into the addition's hole, with the correct sound, the green glow, the bird, and the confetti on the third.
  - Wrong: the rope goes back and the addition it was let go on wiggles, with the wrong sound. Wrong tries are counted for the pair of the card the rope came from, from either side.
  - 2nd wrong: the numbers that light up are those of the addition it was let go on, so the right one is not given away.
  - 3rd wrong: that pair's own line; the hand goes from the form to its addition, the way the child drew it.
- **As before:** the demonstration and the nudge after 12 s of stillness (left to right), the voice lines, the speaker and the page's end.
- **Measured** in a desktop browser with real mouse and touch input: three matches each way, three wrong tries each way, a rope drawn and a match made while the line is said, a wrong answer at once, the 12 s nudge, from page 10 and on to page 12. The rope bends 5 px at most held still (45 before) and 6 px moved quickly (64 before). The sounds come in the same order both ways. The opening has no slow frame on a processor slowed four times. Tried at phone (844 × 390), tablet (1180 × 820, opened from the disk) and laptop (1440 × 900) size. Not tried on a real phone or tablet.
- **Files:** app.js (`G2M`, `ASSET_SIZES`), style.css (`[G2 match]`: the grab cursor on the forms, the wiggle on the additions), card.json and the same card in index.html and MT03A01_L03_S11.html (the whoosh out of page 11's sounds), their version strings (`l3s11-20261227b`). `assets/g2/sfx_g2_shuffle.wav` stays on disk and is no longer downloaded. The previous files are in `_backup_2026-12-27_before_g2_open/`.

## Page 5: the new samosa plate 2026-12-27 (row 82)

- **The plate** (`T3Z`): the user's picture, 1767 × 890, laid on the old picture's 1774 × 887 at a scale of 1.004, so the two rims lie on each other. The stray coloured specks round it in the file sent are taken away. The five places and the 192 × 96 boxes are not changed.
- **The samosas** stand where the new picture has them on the plate: 5 to 8 px further right and 4 to 5 px lower than before. The front one and the back one are new cut-outs of the same picture, so each still lights up by itself. The chutney bowl and its cut-out are gone.
- **The 2s** that come up with the answer keep their places; on the new plate they touch the lower edge of the front samosa.
- **Measured** beside the previous version, with the voice: the right answer at once, and three wrong taps then the right one. The same sounds in the same order, every move the same size and glow, at most 0.05 s apart. The landing has no slow frame, also on a processor slowed four times. Looked at on a page, phone (844 × 390), tablet (1180 × 820) and laptop (1440 × 900) screen, and opened from the disk. Not tried on a real phone or tablet.
- **Files:** app.js (`T3Z`, `ASSET_SIZES`), style.css (`[T3c samosas]`: the bowl's rule), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261227a`), and three new pictures (63 KB): `assets/t3c/t3c_plate2.webp`, `t3c_samosa2_1.webp`, `t3c_samosa2_2.webp`. The four old pictures stay on disk and are no longer downloaded. The previous files are in `_backup_2026-12-27_before_samosa_plate/`.

## The title page: the text a little higher, the girl a little lower 2026-12-26 (row 81)

- **The text** (style.css, `.sg-story.l3-cover .sg-content`): 73 px in the white frame. It was at 85 first, then at 78 (row 79).
- **The girl** (`.l3v-girl`): `top` 39 px in the white frame, for 23. In Figma she is a layer lying over frame 535-28, not in it, so her place is read from that layer. Same picture, same size, not moved sideways.
- **Her blink** moves with her. Checked at the new place with the lids open, half down and shut, on a page, phone, tablet and laptop screen: it lies on her eyes as before.
- **The words** come in as before, each once, on its beat.
- **Files:** style.css (the title page's block), index.html and MT03A01_L03_S11.html (version strings, `l3s11-20261226l`). The previous files are in `_backup_2026-12-26_before_girl_lower/`.

## Page 6: only the trays glow on the question's line 2026-12-26 (row 80)

- **Before** (`vo_t4_s02`): each tray popped and glowed on "हर ट्रे में" and went out at 1.25 s; then its eight eggs lit up with its 8, and all the eggs once more on "कुल अंडों".
- **Now** (`T4E`: `trayGlow`, `CUE_ASK`): tray 1 glows from 0.25 s and tray 2 from 0.69, both held until 2.40; both again from 2.95 to 3.86. Each glow comes and goes in half a second. The 8s (1.41, 1.68), the + (2.00) and the title (2.81) come in when they did.
- **The glow** (style.css, `.t4e-tlift.soft`): a soft cream light round the tray, no pop.
- **Not changed:** the first line, "यहाँ अंडों की 2 ट्रे हैं।", still lights the eggs, then the trays with their pop; so do the trays after a wrong and a right answer.
- **Measured** on every frame, first play and replay: no egg lit on this line, the trays at their own size. The other lines beside the previous version: the same sounds, and the same highlights within 0.05 s.
- **Files:** app.js (`T4E`), style.css (`[T4 eggs]`), index.html and MT03A01_L03_S11.html (version strings, `l3s11-20261226k`). The previous files are in `_backup_2026-12-26_before_tray_glow/`.

## The title page's text and page 6's trays 2026-12-26 (row 79)

- **Title page:** the text's block is at 78 px in the white frame; it was at 85 (style.css, `.sg-story.l3-cover .sg-content`). The words come in as before, each once, on its beat; a replay leaves them still.
- **Page 6** (`T4E`: `TRAYS`, `BOX8`, `PLUS`; Figma px, left and top). The frame had changed since the page was built from it (row 55); the rest of it is still as built:

| | Before | Now, as Figma 172-3978 |
|---|---|---|
| Egg trays (244 x 122) | 403,203 and 687,203 | 396,276 and 694,276 |
| The 8s (73 x 71) | 488,333 and 772,333 | 479,191 and 781,191 |
| The + (55 x 53) | 639,346 | 639,204 |

- **The answer** ("2 बार 8", then 2 × 8) is not in the frame. It stays where it was, its top at 418: 20 px under the trays.
- **Measured:** trays, boxes and digits stand on Figma's numbers, on a phone, a tablet, a laptop and opened from disk. Played with the voice beside the previous version (right at once; three wrong taps, then right; a replay, then right): the same sounds, lines and highlights in the same order, at most 0.04 s apart.
- **Files:** app.js (`T4E`), style.css (the title page's block; comments of `[T4 eggs]`), index.html and MT03A01_L03_S11.html (version strings, `l3s11-20261226j`). The previous files are in `_backup_2026-12-26_before_title_and_eggs/`.

## Page 5: the bar comes in with its question 2026-12-26 (row 78)

- **Before:** the empty bar came in with the page, and its parts came one by one as they were said ("= 10" at 0.49 s of the clip, the blank at 2.18, "5" at 3.09, "बार" at 3.37).
- **Now** (`T3Z`: `labelIn`, `CUE_LABEL`): the bar is one piece and comes in on "कुल" (0.28 s), on the same cue as the title's text, with the entrance it had. The title's soft pop is the sound for both. The blank still pulses from "जोड़ेंगे?" until the options are out.
- **On a replay** of the line the bar stays where it is.
- **If the voice cannot play,** the bar comes in at the same moment on the page's own clock; if a clip hangs, it comes with the title and the options after 25 s, as they did before.
- **Measured:** played with the voice beside the previous version (right at once; three wrong taps, then right; a replay, then right): the same sounds and lines in the same order; apart from the bar's entrance nothing is more than 0.04 s apart. At rest the bar and everything in it stand where they stood.
- **Files:** app.js (`T3Z`), style.css (`[T3c samosas]`), index.html and MT03A01_L03_S11.html (version strings, `l3s11-20261226i`). The previous files are in `_backup_2026-12-26_before_page5_bar/`.

## Page 4: the bar comes in with its question 2026-12-26 (row 77)

- **Before:** the empty bar came in with the page, and its parts came one by one as they were said ("= 15" at 3.05 s of the clip, "5" at 4.58, the blank at 5.17, "बार" at 5.50).
- **Now** (`T3Y`: `labelIn`, `CUE_LABEL`): the bar is one piece and comes in on "कुल" (2.81 s), on the same cue as the title's text, with the entrance it had. The title's soft pop is the sound for both. The blank still pulses from "जोड़ेंगे?" until the options are out.
- **On a replay** of the line the bar stays where it is.
- **If the voice cannot play,** the bar comes in at the same moment on the page's own clock; if a clip hangs, it comes with the title and the options after 25 s, as they did before.
- **Measured:** played with the voice beside the previous version (three wrong taps, a replay, the right answer): the same sounds and lines in the same order; apart from the bar's entrance nothing is more than 0.06 s apart.
- **Seen on the way, not changed:** with a device's "reduce motion" setting on, some things never appear, because an old rule switches every animation off and these need theirs to become visible: the title bar on pages 3 to 11, what stands on the tables of pages 3, 4 and 5, and the control panel on page 12. It was so before this change.
- **Files:** app.js (`T3Y`), style.css (`[T3b bangles]`), index.html and MT03A01_L03_S11.html (version strings, `l3s11-20261226h`). The previous files are in `_backup_2026-12-26_before_label_sync/`.

## Page 4: the new bangle trays 2026-12-26 (row 76)

- **The trays** (`T3Y`; Figma 544-44, images 449 / 452 / 453): one picture, 1890 × 832, shown 119 px high. The trays' middles are at x 381.5 / 667 / 953.5 (were 377.5 / 667 / 957.5) and their tops at y 239 / 199 / 239 (the middle one was at 219). Figma's image boxes cut 1.4 px off each end of the tray; here it is whole, at the same size and in the same place.
- **The 5s** that come up under the trays with the answer moved with them: the side ones 4 px in, the middle one 20 px up.
- **A lit bangle** pops as before (to 14%, held at 9%, the same glow and times). It is still a cut-out of its own. Four of the five show their far side above the roll, and on this plain tray that side would end in a flat cut as the bangle grows. A second small picture (`t3b_bangle3_far*`) now carries it on down behind the roll. For this the growing sits on the pictures (`t3yBangleUp`, `t3yBangleDown`) and the glow on the piece that holds them.
- **Landing and pop of a tray:** their turning points are set to the new tray's feet, which move exactly as the old tray's did.
- **Not changed:** the voice and its texts still call them डिब्बे (boxes).
- **Measured:** three wrong taps and then the right one, and the right one at once, played with the voice beside the previous version: the same sounds and lines in the same order, at most 0.02 s apart. 60 frames a second on a processor slowed four times. Looked at on a phone (844 × 390), a tablet (1024 × 768) and a laptop (1440 × 900), and opened from the disk. Not tried on a real phone or tablet.
- **Files:** app.js (`T3Y`, `ASSET_SIZES`), style.css (`[T3b bangles]`), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261226g`), and ten new pictures (60 KB): `assets/t3b/t3b_box3.webp`, `t3b_bangle3_1` to `_5`, `t3b_bangle3_far1`, `far2`, `far4`, `far5`. Row 75's six pictures of the previous tray are no longer in `assets/t3b/`; they are with the previous files in `_backup_2026-12-26_before_bangle_tray/`.

## Pages 1 and 2: the boxes and the speaker; new trays, bangle box and garlands 2026-12-26 (row 75)

- **Page 1, the pots from the top** (Figma 482-479, 482-710; places in the card's inner box, 1205 × 622): pots at x 66 / 284 / 502 / 720, y 35. The digits are 75 px, each in a white box of 89 × 87 (105 × 103 for two digits) with a 4 px grey edge round it. The boxes come in as the view turns. When बार becomes ×, the 4 and its box slide 30 px to the right, because the two frames have them in different places. One thing is not Figma's: the "12" of the second row is in the middle of its box (2.4 px).
- **Page 2, the blazers** (Figma 481-46, 82-3322): blazers at x 8 / 198 / 388 / 578 / 768, y 37, with the same boxes and digits.
- **The speaker on these two pages** is mt03a03l03s03's: 58 px at the same place, grey with its two waves blinking in turn while a line plays, a little lighter with still waves between lines, blue once the page is done. It sits at the bird's foot, so the bird has that lesson's size too (208 px, was 190).
- **Page 3** (`T3X`): the trays are cut from the pictures sent: blue, maroon and green are the horses' saddle cloths. They stand in the old trays' boxes, each horse is still a piece of its own that lights up, and the shadow is fitted to each tray (`s`). The table's picture had the old trays' shadows painted on it, so it was cleaned (`t3a_room2.webp`).
- **Page 4** (`T3Y`): the bangle box is cut from the picture sent, as wide as the old one and on the same line. It is a lower box, so it is less tall. Its five bangles are still pieces of their own.
- **Page 7** (`T5M`): the garlands have Figma's size and places (241 × 322 at x 218 / 546 / 874, y 180). Each hangs from its own hook, and the rod is gone. A garland is three layers: the garland, the hook, and the strand in front of the hook, so the string stays round the hook while it sways. The 8s, the plus signs and the answer box moved to fit.
- **Measured:** pages 1, 2, 3, 4 and 7 played with the voice beside the previous version: the same sounds and lines in the same order, every change at most 0.040 s apart. 60 frames a second on a processor slowed four times. Pages 5, 6 and 8 to 13 and the title page look the same as before. Looked at on a phone (844 × 390), a tablet (1024 × 768), upright, and opened from the disk. Not tried on a real phone or tablet.
- **Files:** app.js (`T1X`, `T2X`, `T3X`, `T3Y`, `T5M`, `ASSET_SIZES`), style.css (the blocks of these pages), card.json and the same card in index.html and MT03A01_L03_S11.html, their version strings (`l3s11-20261226f`), and 33 new pictures (669 KB): `assets/t3a/t3a_room2.webp`, `t3a_tray2_*`; `assets/t3b/t3b_box2.webp`, `t3b_bangle2_*` (replaced the same day, row 76); `assets/t5/t5_mala2*.webp`, `t5_hook.webp`, `t5_flower2_*`. The old pictures stay on disk and are no longer downloaded. The previous files are in `_backup_2026-12-26_before_new_pictures/`.

## The title page: the girl beside the table, her blink 2026-12-26 (row 74)

- **The layout:** Figma 535-28. The girl is a layer of her own there (537-42), lying over the frame and not in it: her picture, 338 × 507, is at (962, 83) on the 1333 × 750 page. The table is 1 px further left (scene left 201). The room, the table's shadow and the plates are where they were.
- **The title:** the same words, font, colours and entrance, at 56 px (was 68, and ran into her hair). Its middle is still the middle of the table, the sum and the play button; it is as wide as the table's far edge and level with her face.
- **Her blink** (app.js `[L3S11 cover]`: `LIDS` the drawing, `BLINK` the times): the lids come down in 0.22 s, stay shut 0.07 s and open in 0.38 s, starting and ending softly. The first one is 2.55 s after the page is up, between the title and the plates; then one every 10 s, start to start. The clock stops while the game is paused, the page is not in view or the "turn it" card is up; with reduced motion she does not blink. She blinks with or without the voice.
- **How it is drawn:** no swapped pictures. Over her eyes lies a small canvas, seen only during a blink. Her upper lash line comes down with its lashes turning on it, the lid's skin follows, the lower lid rises a little to meet it. The lash lines, lashes and lower lids are traced from her picture; the skin (`title_girl_lids.webp`) is filled in from the colours round each eye. With the eyes open the drawing lies on the painted eyes, and it fades in and out there, so the change is not seen.
- **Measured:** 49 frames of 16.7 ms a blink; the lid goes 15 px down and back, one way each. A drawing takes 0.6 ms. On a processor slowed four times the first blink has about 32 frames a second (the page is still starting up) and the later ones about 55.
- **Files:** app.js (`[L3S11 cover]`, `ASSET_SIZES`), style.css (the title page's block), index.html and MT03A01_L03_S11.html (a preload for her picture, version strings `l3s11-20261226e`), `assets/title/title_girl.webp` (1024 × 1536, 156 KB) and `assets/title/title_girl_lids.webp` (8 KB). The previous files are in `_backup_2026-12-26_before_title_girl/`.

## The title's comma, the voice after the play button 2026-12-26 (row 73)

- **The comma:** "बार बार जोड़ना , गुणा करना है।", with a space on each side. It is still part of जोड़ना's piece, so it comes in with that word. The browser tab's title has the same text.
- **The screen after the play button** (`phaseBlurTransition`, "tutorial"): the look, the pink line and the bird were the reference's already; the voice was this lesson's own reading of the same line ("ध्यान से देखिए और मेरे साथ जानिए। चलिए, शुरू करें!"). It is now the reference's clip, 5.02 s (was 6.25), stored as `assets/Audio/vo_pt_tutorial.wav`: the reference has it as Ogg Opus, which older iPhones and iPads cannot play, so it is decoded, not re-recorded. `PHASE_GATE_CUE_MS.tutorial` is the reference's 3075 (was 3850).
- **The other two such screens** ("चलिए, साथ में करें!" after page 2, "अब आपकी बारी!" before the practice) keep their voices.
- **Files:** app.js (the cue, `ASSET_SIZES`, the title's pieces in `[L3S11 cover]`), card.json (the title, the clip's path) and the same card in index.html and MT03A01_L03_S11.html, their title and version strings (`l3s11-20261226d`), `assets/Audio/vo_pt_tutorial.wav`. The old clip `vo_pt_tutorial.mp3` stays on disk and is no longer downloaded. The previous files are in `_backup_2026-12-26_before_title_comma/`.

## The title page: the text moves once, calmer digits and signs 2026-12-26 (row 72)

- **Why it bounced again and again:** three words of the title (जोड़ना, गुणा, करना) lifted a second time as they were said, most digits and signs popped twice, and where the browser refuses sound before the first tap (Chrome on a web link) the whole page played once in silence and again with the voice.
- **Once now:** a word, a digit or a sign comes in with one pop on its beat and is still after it. Gone: the second lifts, the light that passed over the title, the extra pops of the digits. The sum still folds up into 3 × 3 = 9 on "गुणा", now without a bounce: the first + turns into ×, the second + and the last 3 go. The plates and the pomegranates keep their highlights.
- **Only with the voice:** where sound is refused, the title and the three plates stand there, still, without digits; at the first tap (anywhere, the speaker too) the voice starts and each word pops once, in its place, then the sum and the product are built. On the speaker's replay the title stays still; the sum and the product are built again with the line.
- **The digits:** as the lesson writes its sums on its other pages - Baloo 2 ExtraBold, flat #002F76, no outline. 64 px (was 84): 42 px tall, before 75 with the edges. The signs: one deep rust, #A53506, 30 px (were 62 with the edges). Both have only a thin light lower edge, like the title of mt03a01l02s07-file2. They stand closer together, as one sentence, in the middle of the free wood in front of the plates.

  | Contrast with the wood | Row 70 | Row 71 | Now |
  |---|---|---|---|
  | digits | 1.1 and 2.2 : 1 | 5.8 : 1 | 8.5 : 1 |
  | signs | 1.4 : 1 | 3.2 : 1 | 4.6 : 1 |

- **Checked** in headless Chrome, frame by frame:
  - on the first play and after a refused start (first tap on the card and on the speaker) every word, digit and sign moves once, within 0.04 s of its word; the first play also with the processor slowed 4 times; on the speaker's replay the words move 0 times. The same check on the previous version finds the second bounces;
  - sound refused: nothing moved in the 3.5 to 5 s before the tap;
  - no frame over 34 ms at full speed; turned upright at 3.3 s and back: within 0.02 s of the voice; reduced motion shows 3 × 3 = 9 at once;
  - the scene, the bird, the speaker and the play button are where they were; after the play tap the same voices and screens in the same order, served and from disk; no errors, no missing files.
- **Files:** app.js (only the cover module `[L3S11 cover]`), style.css (its `.l3v…` rules), the version string in index.html and MT03A01_L03_S11.html (`l3s11-20261226c`). The previous files are in `_backup_2026-12-26_before_title_calm/`.

## The title page: 3 plates, 3 + 3 + 3 = 9, then 3 × 3 = 9 2026-12-26 (row 71)

*The look of the digits and signs, the title's second lifts and the silent first run below were changed the same day: row 72 above.*

- **The scene (Figma 528-8, inside the white frame):** the room, the table and its shadow are the same pictures as before; the frame's one new picture is the wooden plate with its three pomegranates. It stands three times, where the frame has it (222 x 148 px at 244, 217 and 497, 217; 220 x 147 at 749, 217, inside the frame). For the highlights it is cut into layers - the plate, each pomegranate, and a soft glow for each - that put together give Figma's picture back. Measured in Chrome against Figma's own render: a mean difference of 1.6 levels of 255, 0.10% of the pixels off by more than 24, all on hairline edges.
- **The title:** "बार बार जोड़ना, गुणा करना है।", Baloo 2 Bold (700; was ExtraBold, 800), 68 px (was 100; 56 since row 74): now as wide as the table. The same gold and plum. The comma stood against जोड़ना here; since row 73 it has a space on each side. The browser tab's title has the new text too.
- **The digits and the signs:** 84 px digits (were 76), all in one plum; +, × and = all in one red, the pomegranates'. Each has a white edge, then a dark line and side, and a soft shadow on the wood. Contrast with the wood, measured on the page:

  | | Before | Now |
  |---|---|---|
  | digits | 1.1 : 1 (gold 3), 2.2 : 1 (red 3 and 9) | 5.8 : 1 |
  | signs | 1.4 : 1 (white) | 3.2 : 1 |

  The white edge adds 8.4 : 1 against the plum and 4.7 : 1 against the red; the dark line round it 10 : 1 against the wood. They stand at the front of the tabletop, clear of the plates.
- **The voice** is the same clip (`assets/Audio/vo_landing.wav`, 6.12 s), and the picture still follows its clock:

  | The clip, s | Said | On screen |
  |---|---|---|
  | 0.26 – 1.24 | नमस्ते दोस्त! | बार, बार, जोड़ना, pop in |
  | 1.54 – 2.57 | मैं हूँ स्विफ्टी | गुणा, करना, है। pop in; a light passes over the title |
  | 3.06 / 3.20 / 3.34 | आज हम | plate after plate lights up with its pomegranates, a 3 stands up in front of each |
  | 3.64 / 3.73 | जोड़ | the 3s draw together, + and + come between them |
  | 3.86 / 4.00 | की मदद | = and 9; all nine pomegranates pop: 3 + 3 + 3 = 9 |
  | 4.68 | गुणा | the sum folds up: the first + turns into ×, the second goes, the last 3 melts into the one before it; the three plates pop with the first 3 |
  | 5.00 | करना | the second 3 pops, with the three pomegranates of each plate, one after another |
  | 5.32 | सीखेंगे | the 9 pops with all nine pomegranates and a few small stars: 3 × 3 = 9 |
  | 5.8 | (the line ends) | the glows go; the play button as the clip ends |

  The title's own जोड़ना, गुणा and करना lift as they are said (3.64, 4.68, 5.00). ⚑ The voice does not say the numbers, so the sum is on its words for adding and the product on its words for multiplying.
- **The bird and the speaker (mt03a01l02s07-file2):** the reference's own clip (`assets/gif/new_landing_swiftee_anim.webp`, the same file byte for byte), drawn the way that page draws it, in place of this lesson's redrawn sheet. It waves once (3.24 s) and rests on the last frame. Measured on both pages at 1333 x 750: the bird 208 x 204 at 28, 506, the speaker 70 x 70 at 142, 650, the same; at rest the bird's pixels differ by 3 levels of 255 at most. The clip has a 0.18 s cross-fade between its two waves (2.52 – 2.70 s), as on the reference page.
- **Kept from row 70:** the highlights (a soft glow and a slight pop, no rings, outlines or arrows), the speaker's replay (the title stays, the sum and the product are built again), the silent start with the voice at the first tap, the "turn it" card holding both, reduced motion (3 × 3 = 9 at once), the sky's light, the play button.
- **Loading:** the plate's pictures, the bird's clip and the title's font are in before the loader lifts. No longer downloaded: the three basket pictures (deleted from `assets/title/`; copies in the backup) and `assets/swifty/wave-soft.webp` (2.1 MB; the file stays).
- **Checked** in headless Chrome:
  - every beat within 0.04 s of its word on the first play, on the speaker's replay and after a refused start, within 0.06 s with the processor slowed 4 times; no frame over 34 ms at full speed, also at 1920 x 1080 on a double-density screen; the play button live in the frame the voice ends;
  - turned upright at 3.3 s and back: 0.03 s from the voice at most;
  - the play button pixel for pixel as before, at 1333 x 750 and at 390 x 844;
  - opened from disk and in a browser without frame decoding: the bird is the clip itself, in the same place;
  - after the play tap: the same voices and screens in the same order as before the title page's changes, served and from disk; no errors, no missing files.
- **Files:** app.js (the cover module `[L3S11 cover]`, the bird's player, the first-loaded list, `ASSET_SIZES`), style.css (`.l3v…`), card.json (the title) and the same card in index.html and MT03A01_L03_S11.html, their title, preloads and version strings (`l3s11-20261226b`), `assets/title/`. The previous files are in `_backup_2026-12-26_before_title_plates/`.

## The title page: 3 baskets of 3 pomegranates 2026-12-26 (row 70)

*The baskets, the title, the digits and the bird's artwork below were replaced the same day: row 71 above.*

- **The scene (Figma 9-214, inside the white frame):** the room, the table, its shadow and the three baskets are the frame's own pictures at its own places and sizes, in `assets/title/` (11 WebP files: the room, the table with its shadow, the basket, its front, the three pomegranates, and a soft glow for the basket and each fruit). The baskets are layered - back, fruits, front - so each part can light up by itself. Measured in Chrome against Figma's own render: a mean difference of 1.6 levels of 255, 0.17% of the pixels off by more than 24, all on hairline edges. ⚑ The wall is one even tone: Figma's has a mottling of 1 to 3 levels that turned into blocks when compressed.
- **The bird, the speaker, the play button (mt03a01l01s05-file1):** measured on both pages at 1333 x 750 - the bird 208 x 204 at 28, 506, the speaker 70 x 70 at 142, 650, the play button 140 x 140 at 596.5, 545.7: the same. The button's pop, pulse and grey state during a replay are the reference's.
- **The title:** Baloo 2 ExtraBold, 100 px, on the wall over the table, in the way of mt02a05l01s01-six's title (a gradient face, a light bevel, a thick dark edge and side, a soft shadow). ⚑ Its colours are gold to orange on plum, which stand out on this lilac wall. Drawn as SVG text with one round-joined stroke, so it stays smooth at any size.
- **3 × 3 = 9:** 76 px digits in the same lettering, standing on the tabletop in front of the baskets. The first 3 is the baskets' gold, the second 3 and the 9 the pomegranates' red, × and = white.
- **The voice:** `assets/Audio/vo_landing.wav` is the user's audio_1.wav as it is (6.12 s): "नमस्ते दोस्त! मैं हूँ स्विफ्टी। आज हम जोड़ की मदद से गुणा करना सीखेंगे।" The picture follows the clip's own clock:

  | The clip, s | Said | On screen |
  |---|---|---|
  | 0.26 – 1.24 | नमस्ते दोस्त! | the title's pieces pop in one after another |
  | 1.62 – 2.57 | मैं हूँ स्विफ्टी | a light passes over the title |
  | 3.06 / 3.20 / 3.34 | आज हम | each basket glows and pops a little; the gold 3 |
  | 3.64 / 3.98 / 4.32 | जोड़ की मदद | the pomegranates light up basket by basket; the red 3, nodding with each basket |
  | 4.68 / 5.00 / 5.32 | गुणा करना सीखेंगे | × , = , 9 - all nine pomegranates pop with the 9, a few small stars |
  | 5.8 | (the line ends) | the glows go; the play button as the clip ends |

  The title's own जोड़, से and गुणा lift as they are said (3.64, 4.42, 4.68).
- **The highlights** are a soft glow and a slight pop on the baskets and the fruits themselves - no rings, outlines or arrows.
- **The speaker** says the line again with the same animation: the title stays (its words lift), 3 × 3 = 9 is built again. ⚑ Before, the picture stayed still on a replay of the greeting.
- **Where the browser refuses sound before a tap:** the page plays through silently, and again with the voice at the first tap; the play button waits for the voice, as before. A phone turned upright mid-way: the "turn it" card holds the voice, and now the picture with it. Reduced motion: the finished scene at once.
- **The sky's breathing light** (`.sg-glow`) lay over the card too and lightened the floor; on this page it stays on the sky. The play button is seen through that light in the reference, so it carries its own copy, placed by the window's size.
- **Loading:** the title page's pictures and voice are in before the loader lifts, as before. No longer downloaded (the files stay): `assets/Audio/vo_landing.mp3`, `assets/codex/cover_board.webp`, `assets/cover25/boy.webp`. `assets/Images/hero_pots.png` is still downloaded, though no page shows it now.
- **Checked** in headless Chrome:
  - in step with the voice: the picture 0.01–0.02 s from the clip's clock, every beat within 0.05 s of its word, on the first play, on the speaker's replay and after a refused start (tapped at 2.2 and at 8 s), also with the processor slowed 4 times; no frame over 34 ms at full speed; the play button live in the frame the voice ends;
  - turned upright at 1.2 and 3.8 s and back, and opened upright: 0.02 s from the voice at most;
  - the play button's colours in five window shapes (1333 x 750, 1920 x 1080, 1024 x 768, 844 x 390, 390 x 844): within 2 levels of the page as it was;
  - after the play tap: the same voices and screens in the same order as the previous version, served and opened from disk; no errors, no missing files. On a 10 Mbit/s line page 1 waits for its files as long as before (8 s, the engine's limit); the play button itself is live 7 s sooner, the new line being shorter.
- **Files:** app.js (the cover module `[L3S11 cover]`, the first-loaded list, `ASSET_SIZES`), style.css (`.l3v…` in place of `.l3c…`), card.json (`vo_landing` and its text) and the same card in index.html and MT03A01_L03_S11.html, their preloads and version strings (`l3s11-20261226a`), `assets/title/`, `assets/Audio/vo_landing.wav`. The previous files are in `_backup_2026-12-26_before_title_page/`.

## Footsteps, titles, speaker and 12 s of stillness (pages 2–12) 2026-12-20 (row 69)

- **Page 2 (T2):** the tailor's footsteps are the user's footsteps on wood (`dragon-studio-footsteps-on-wood-397989.mp3`): four of its steps (at 0.59, 1.12, 2.25 and 3.29 s in the file), each cut to 0.24 s from 7 ms before its heel strikes (1.5 ms fade-in, a soft fade-out from 150 ms) and levelled to the step he had (−15.2 dB over the strike), 44.1 kHz mono - `assets/t2/sfx_t2_step1.wav` … `sfx_t2_step4.wav`, taken in turn. Each is put where his old one was, on the frame his foot lands on (frames 6 and 10 of each stride, the same volumes, fading as he walks off), at its own speed with its strike 7 ms in, on the WebAudio clock. The old step (`sfx_t1_step.wav`, page 1's played slower) is no longer used; the file and its copy stay. Measured: 23 steps (2 + 4 × 4 + 5), all at their own speed, 267–334 ms apart within a walk - each 240 ms long, so none overlaps - the same opened from disk (the copies in `T2X_SFX`).
- **Pages 3–11, the title:** the whole title comes in at once, on its first word (the time its first word was due: on pages 3–8 on "कुल"; on pages 9 and 10 on "दिया", where the voice says the title's "दिए"; on page 11 on "दिए"), its words rising together as each one did (t3xWordIn), on the lesson's text sound - pages 1 and 2's soft pop as a text comes up (their `popSoft`, a 720 Hz tone, here `sfxTextIn`; the lesson has no text sound file). A line that cannot play still brings it in (as before). Measured on every page: all its words in the same frame, the pop with them.
- **Pages 3–11, the speaker:** always the title's line - the one the title comes in with (page 3 audio_G1 2, page 4 audio_ G2 2, page 5 audio_G3 2, page 6 audio_G4 2 (1), page 7 audio_G5 2, page 8 audio_G6 2, page 9 audio_G7, page 10 audio_G8, page 11 vo_g2_s01) with its highlights, whichever line was said last (it used to say the last wrong tap's line again). Measured after the 1st, 2nd and 3rd wrong tap (page 11: after a wrong match).
- **Page 3 (T3a):** the first time "हर ट्रे में 4 खिलौने हैं। …" is said nothing lights up - ⚑ neither the trays on "हर ट्रे में" nor their toys on "4 खिलौने" (the line's pops read as one; each tray lights up with its toys in it). Said again (the speaker, 12 s of stillness) they light up as before. 12 s of stillness: the line is said again with its highlights and the options pulse with it, from its first word to its end, each then ending its beat. After the 3rd wrong tap (the hand on 4 + 4 + 4) nothing is said - the option pulses until the next touch, as before.
- **Pages 4–10, 12 s of stillness:** no hand. The instruction is said again (the same clip as before) and all the options - on pages 9 and 10 the trays - pulse with it from its first word (0.02 s into the clip) to its end, each then ending its beat: page 3's pulse (a 6% beat in a glow, 1.1 s), in a glow that suits the page - rose on page 4 (plum edges, pink floor), lime on page 5 (olive edges), violet on page 6 (lavender plates), sky blue on pages 7 and 8 (navy plates), aqua on page 9 (teal trays), violet on page 10 (purple trays). 12 s more of stillness, the same again. Once the hand is on the right answer (the 3rd wrong tap) nothing more is said - asked for pages 4 and 6–10, ⚑ page 5 too, so the pages behave alike. Measured: the line 12.0 s after the options open, the pulse 8–21 ms into it, each option ending its beat 0.04–0.8 s after it; no line in 14.5 s of stillness after the hand. A tap as the pulse ends its beat: its shake / press is on the option (on pages 9 and 10 the tray's lift), the pulse inside it, so both play.
- **Pages 4 and 5:** no + signs between the boxes / plates - not on the 3rd wrong tap's line, not in the praise, not after a 3rd wrong tap (they are no longer made). The 5s / 2s, the blank and everything else as before.
- **Page 8 (T5b):** nothing is written out on the right tap or after the 3rd wrong tap - no 5 + 5 + 5, no "3 बार 5", no 3 × 5 moving in (the sums and the result are still built, never shown). The rows light up one by one on "3 बराबर समूह" as before (3rd wrong tap: then the others off and the hand on 3 × 5, as before; praise: the rows, then the page moves on when the line ends). ⚑ After a 3rd wrong tap the right tap moves on as page 3's does, 1.4 s on (was 2.2 s, with the flight).
- **Page 12 (G3):** 12 s of stillness: the question again with the rocket's, slots' and pairs' highlights, the options pulsing all through it - without each one's pop on "सही गुणा चुनिए" on top - and each ending its beat (it used to stop at once). The speaker (the engine's, if a page shows it) keeps the options' pops. The count's words (तीन, दो, एक) 84 px (were 112), their edge 7 px and drop 5 px with them (were 9 / 7), their middle where it was - clear of the top and of the rocket's nose.
- **Checked:** every page in headless Chrome: pages 3–10 left still at the start (the line again 12 s on, the pulse), tapped wrong three times (the speaker after each, the hand, 14.5 s of stillness), then right; pages 3–10 also right at once (the praise - on pages 4, 5 and 8 no + signs, nothing written out); page 11 a wrong match and the speaker; page 12 left still, then the speaker, then the count; page 2 listened through, from the server and from disk. Run one at a time, every page: no errors (side by side, the test server had dropped a few early downloads of other pages' files - nothing of the pages').
- **Files:** app.js (T2X, T3X, T3Y, T3Z, T4E, T5M, T5S, G1P, G1Q, G2M, G3R, the new `sfxTextIn` / `optPulser`, `T2X_SFX`, `ASSET_SIZES`), style.css, card.json and the same card in index.html and MT03A01_L03_S11.html, `assets/t2/sfx_t2_step1.wav` … `sfx_t2_step4.wav`, the version strings (`l3s11-20261220e`). The previous files are in `_backup_2026-12-20_before_inactivity_titlebar/`.

## Options of pages 3–8 and 11, page 12's rocket, to the updated frames 2026-12-20 (row 68)

- **Page 3 (T3a, 139-3185):** the frame is now drawn at 1333 x 750 - the page's own 1280 x 720 frame scaled 1333 / 1280 (its trays land within 1 px of the old ones), so the new values are divided by 1.0414 in the page. The options: 299 x 117 #002F76 plates (were 288 x 121 #063377 lips) under 299 x 111 cream faces with a 2.39 px #002F76 edge, at x 106 / 517 / 928, y 587; their sums Baloo 2 Bold 60 px (were ExtraBold 57), centred 0.5 px right of each middle at y 643 - the middle one's ("3 + 4") at 646, as Figma has it.
- **Page 4 (T3b, 156-3453):** the same pills; the left one now at x 246.5 (its middle; was 269.5) - 420 px either side of the middle.
- **Page 5 (T3c, 167-3750):** the same pills, now at 246.5 / 666.5 / 1086.5 (were 277.5 / 668.5 / 1059.5).
- **Pages 6, 7, 8 (T4 172-3978, T5a 180-5, T5b 189-2):** 299 x 111.43 faces on 299 x 117 plates (were 120 / 126), 411 px either side of the middle (were 399); the words' line at y 646 / 643 / 650; page 8's options at y 591 (were 587). Page 8's "3 x 3" is set as Figma sets it, one 60 px line with a lower-case x (card: `x_plain`); its others keep their X at 50 px. The flying answer starts on the new words' line.
- **Page 11 (G2, 219-2):** the additions' cards 397 x 108 (were 120) at x 78, y 194 / 393 / 592; the forms' pills 428 x 115 at x 833, y 194 / 391 / 585 - the rows no longer evenly spaced, so the shuffle now moves each card to its row's own place (it moved them 187 px a row). The holes are Figma's new 30 px rings (`g2_hole_l30.svg`, `g2_hole_r30.svg`, exported from the frame; the old 38 px ones are kept, unused), each at Figma's own place on its card. The words as Figma sets them: the additions' numbers and + at 60 px (were 75), the spaces at 75 px, 4 + 4 + 4 + 4 + 4 at 45 px; 2 X 6 at 60 / 50 px (was 70 / 55); 3 बार 7 at 60 px (was 65). **The rope:** 7.5 px thick (was 10), as the holes' openings went from 30 px across to 22 - its shade and its green glow keep their share of it, and how far it is seen to go down a hole (10 px, was 13) and the opening's dark (11 px, was 15) with it.
- **Page 12 (G3):**
  - the options (275-201): 315 x 117 (were 128) at y 555; the words' middle at y 614, 158 / 156 / 158 px into each pill (the middle one 1.5 px left of its middle, as Figma has it);
  - the rocket on the pad (275-201): 204 x 306 at 523, 121 (was 186 x 279 at 539, 150) - in the camera's zoom it grows from 260-232's (unchanged) into it, its foot staying put; the smoke and the glow at lift-off come from under its new middle;
  - ⚑ **the closed rocket stays exactly where the open one stands.** 275-2 and 275-417 draw it 7 px further right (its body's middle at x 631, the open one's at 624 in 275-201): followed literally, the rocket would jump sideways the moment its slots close. Its size is theirs;
  - the flying rocket: drawn over the pad's at lift-off (now 0.2554 of its 948 x 1659 drawing), 277-974's 271 x 474 (was 255 x 446) as the camera follows it up, and in 275-604 it and space 83.4 px further left (the rocket's middle at 649.8, was 733.3), the same size and turn;
  - measured in Chrome: the question frame's rocket row for row on 275-201's; the climbing rocket's body at x 588–744 (Figma 587–745), the rocket in space at 580–722 (Figma 580–723); at lift-off the flying drawing takes over from the pad's with its nose and middle in place. The last frame matches 277-1521 but for the window frame's top edge, 2 px higher (where 260-232, the zoom's start, has it).
- **Checked:** each page in headless Chrome with its options open, against Figma's own render of its frame (edges, faces and words' ink boxes); pages 3–8 played to their right answer, page 11 a rope matched, page 12 to the next page - no errors.
- **Files:** app.js (T3X, T3Y, T3Z, T4E, T5M, T5S, G2M, G3R and `ASSET_SIZES`), style.css, card.json and the same card in index.html and MT03A01_L03_S11.html, `assets/g2/g2_hole_l30.svg` and `g2_hole_r30.svg`, the version strings (`l3s11-20261220d`). The previous files are in `_backup_2026-12-20_before_options_resize_all/`.

## Page 12 (G3) options resized, tray exit on its sound 2026-12-20 (row 66)

- **The options (Figma 275-201, as the user resized them):**
  - the pills: 315×137 (were 351×153), at x 83, 509 and 935 (centred 426 px apart about the middle), y 546 (was 538); the white edge 7 px (was 9); the peach, the 78.5 px corners and the shadow as before;
  - the words: Baloo 2 Bold #012F76, the numbers at 65 px (were 70), +, x and "= " at 60 px, the spaces at 75 px; each piece at its own normal line height, the line centred at y 615, 0.5 px right of the pill's middle, as Figma sets them (before: one line 120 px high);
  - measured in Chrome against Figma's own render of 275-201: the white edges of all three pills match to the pixel (83–397, 509–823, 935–1249 × 546–682), and the words' ink boxes match within 1 px (an anti-aliased row);
  - unchanged: their pop-in on page 3's options sound, the glow, the pulse, the wiggle, the green press, the greying and the hand (on the right option's middle, as before).
- **The tray going up** (before the rocket's light):
  - before: its drop played backwards over 1.15 s, so it bobbed for about a second and only then flew up, while its sound (`sfx_g3_tray`, a swoosh that builds from 0.04 s, peaks 0.12 s in and is over by 0.3 s) had already played at the start;
  - now: it dips 5 px as it is taken up, in the 0.11 s before the swoosh, then rises off the screen in 0.3 s from the swoosh's start, as with its drop the sound started early by the device's own sound delay. Measured in Chrome (each frame): the rise starts with the swoosh, is fastest (31 px a frame) 128 ms in, on its peak, and the tray is gone 161 ms in, all of it out by 0.29 s as the sound ends;
  - the rocket's light comes on 0.12 s after the rise ends, as before (so 0.87 s sooner than before, the tray no longer taking 1.15 s to go); all that follows is unchanged.
- **Files:** app.js (`[G3 rocket]`: the options' places and sizes, the hand's place from them, the tray's exit), style.css (`[G3 rocket]`: the pill and its words), card.json and the same card in index.html and MT03A01_L03_S11.html (the options' text sizes), the version strings (`l3s11-20261220b`). Nothing else changed. The previous files are in `_backup_2026-12-20_before_g3_options_tray/`.

## Page 12 (G3) rocket 2026-12-19 (row 65)

- **The page:** a new page type, G3_ROCKET (app.js `[G3 rocket]`, style.css `[G3 rocket]`), built as pages 3–11: the Figma frames are 1333×750, the stage's own size, drawn 1:1 over the whole stage, with no header, header Swiftie or आगे (the page moves on by itself once the rocket is in space). Everything is from the frames' own layers (`assets/g3/`):
  - the lilac room (its two pictures: 504, and 508 as the camera looks up) with its window (frame, view, clouds, the launch pad and tower);
  - the desk, its navy screen (cut to the screen's own outline), its green Power On button;
  - the bird (the GIF of 284-2829, 36 frames, as one sheet);
  - the six rockets of 254-2, the red rocket of 267-1183, "रॉकेट उड़ाएँ!" (Figma's pixel lettering);
  - the rocket on the pad in parts (its body, its open doors, its three slots and their full versions, the panels that close them, its light), so the batteries can go in and the slots close;
  - the tray with its three battery pairs, the options of 275-201 (Baloo 2 Bold navy on peach, each piece of text its own size as Figma sets it), the flying rocket with its flame (515), space with the Earth (514).
- **The way in** (times measured in headless Chrome from the page's start):
  1. 0.69 s: the desk lands as page 3's trays and plates do, from 20 px up, its shadow coming in under it; it touches down on `Machine lands.mp3`'s thump (0.39 s in). The screen stays empty.
  2. 1.45 s: `Pixel text in control desk screen`: the screen's squares light in a sweep, and "रॉकेट उड़ाएँ!" comes up in pixels (big blocks first, smaller and smaller); it is whole 2 s after the sweep began, with a small glint, and stays.
  3. 3.4 s: the bird zooms in as on hi02 page 16 (its whoosh, its glide with a 6 px overshoot, the lean and the slight blur, three speed lines, a little dust at its feet).
  4. 5.1 s: `audio_ 12 G3 1.wav` (`vo_g3_s01`), the bird talking frame by frame on the line's own clock:
     - "इन रॉकेटों" (1.70 s into the line): the words go in pixels and the six rockets come up in pixels, one after another (75 ms apart), on `Rockets appear in the machine`;
     - "अंतरिक्ष में भेजना है": they hop; "इन्हें बैटरियों": they glow one by one; again a hop on the second "अंतरिक्ष";
     - "चलिए शुरू करें" (12.56 s): a slight spotlight, the room a little darker but for soft pools of light on the bird and the green button (the bands round the stage darken with it), and the button starts its slow green blink.
  5. 0.3 s after the line: the bird zooms out the same way backwards, on the same whoosh, its pool of light closing; the tapping hand comes onto the button.
- **Power On** (times from the tap; the button takes no tap while a line plays):
  - 0: `Power On Button`'s click, the button pressed in; 0.15 s: it lights green and the room comes back to full light;
  - 0.25 s: the six rockets go in pixels and `Machine processing` starts: a "calculating" bar of 24 squares fills left to right, with data flickering above and below it, brighter on the sound's beeps;
  - 1.95 s: a battery in pixels, its three cells lighting green on the notes of the charging sound, all of it flashing as it is full;
  - 2.8 s: the red rocket of 267-1183 comes up in pixels; 3.25 s: it is scanned on `Machine scanning and graph creating sound`, a beam down and back up with a mesh drawn over the rocket where it has passed, and graphs drawing themselves on either side;
  - 5.0 s: the camera.
- **The camera** (on `Camera zoom and shift`, twice): it looks up to the window in 1.4 s (the desk and the window lower, the room's first picture turning into its second: 260-232), and from 1.1 s it zooms in for 1.7 s until the view is the whole screen (passing through 260-420 and 260-783; 275-201 at the end). The scanned rocket goes from the desk's screen in pixels as the camera turns, as in 260-232 and 277-1521. The frame never fades while it moves (half-faded over the view it read grey): with the camera still, its four corners fade in 0.24 s and the view's corners square. The bands round the stage carry the room and the window with the camera.
- **The question:**
  - 0.2 s later the tray drops in on its ropes as mt02 page 20's score board (its sound and its drop from off the screen, then a little swing that settles);
  - `audio_ 12 G3 2.wav` (`vo_g3_s02`): on "रॉकेट" the rocket glows; on "तीन खाने" its three slots glow one by one (a tight white-gold rim: a gold glow on the red rocket read as an orange wash); on "हर खाने में दो बैटरियाँ" the three pairs one by one; on "कुल कितनी बैटरियाँ" all three;
  - 0.3 s after it: 3 + 2 = 5, 3 x 2 = 6 and 3 x 3 = 9 pop up one after another on page 3's options sound (`sfx_t3a_options`), as on the earlier pages, and can be tapped 0.8 s later (never while a line plays).
- **Wrong** (slide 14 of the review deck could not be opened, it needs a sign-in, so this is the ladder of pages 3–11): the tapped option wiggles on the wrong sound (`sfx_wrong_new`), then:
  - 1st: "फिर से कोशिश कीजिए।" (page 11's line, `vo_g2_s02`);
  - 2nd: `audio_ 12 G3 4.wav` (`vo_g3_s04`) "हर खाने में दो बैटरियाँ लगानी हैं, देखिए ऐसे कितने खाने हैं": the slots, then the pairs one by one, then the slots one by one;
  - 3rd and on: `audio_ 12 G3 5.wav` (`vo_g3_s05`): the pairs counted as "2 के 3 बराबर समूह" and again on "2 को 3 बार"; on "3 गुणा 2" the other two options grey out and take no tap, 3 x 2 = 6 glows and the hand taps on it until it is tapped.
- **12 s of stillness** (no touch, no line): `vo_g3_s02` again with its lights, the three options pulsing all through it and lit one by one on "सही गुणा चुनिए".
- **Right:** 3 x 2 = 6 presses in green on the correct sound (`sfx_correct_feedback`), the confetti with `sfx_confetti_std` 0.25 s later (the reference's); 0.6 s later `audio_ 12 G3 3.wav` (`vo_g3_s03`) "शाबाश, हमें छह बैटरियाँ चाहिए", the pairs glowing on "छह".
- **The finale:**
  - the options go; the three pairs fly from the tray into the rocket's slots one by one along an arc (0.64 s each), each landing on a click (`dragon-studio-locking-door`);
  - the slots close on `Rockets Slot Close`, each panel swinging shut in 3D on its clunk (left, right, then the middle one); the tray goes up, its drop backwards, on its sound;
  - `Rocket activated after slots closed`: the rocket's green light comes on and beats softly; the tower's lights climb, bottom to top, on its hum and blink, its red beacon flashing; on `Launch tower detach` its two arms swing away from the rocket;
  - "तीन", "दो", "एक" at the top middle, 1 s apart, each on a beep: Baloo 2 ExtraBold, yellow in a navy edge and drop, as mt02's "मछली पकड़ो!", each popping in and out.
- **The launch** (on `Rocket launch`; seconds from its start):
  - 0–1.3 s: the flame grows and flickers under the rocket, a glow on the pad, smoke puffing out to both sides, a slight shake; 1.3 s: lift-off;
  - 1.9–4.7 s: the camera follows it up, the view zooming into the sky over the tower (277-974), clouds streaming past, faster the nearer;
  - 4.0–6.4 s: the sky darkens into space and the Earth comes up below, the rocket turning 13.44° (275-604); 6.2–7.4 s: it drifts in slow motion;
  - 7.3 s: `Rocket launched`; 7.4–8.9 s: off to the upper right, faster and smaller;
  - 8.7 s: the frame's corners come back; 9.0–11.6 s: on `Camera zoom and shift` the camera pulls back out of the window into the room (276-787, 277-1705, 277-1521), space settling into the view;
  - 0.6 s later the page turns to G3b.
- **Sounds** (`assets/g3/`, the user's "Rocket Game Sound effects", cut and levelled): `sfx_g3_land` (Machine lands), `sfx_g3_pixel`, `sfx_g3_rockets`, `sfx_g3_power`, `sfx_g3_process`, `sfx_g3_charge` (pixel level-up), `sfx_g3_scan` (its scanning part), `sfx_g3_camera`, `sfx_g3_click`, `sfx_g3_slots`, `sfx_g3_active`, `sfx_g3_tower`, `sfx_g3_count` (button-press beep), `sfx_g3_hum` (charging machine), `sfx_g3_launch` and `sfx_g3_launched` (the user's own mp3s); `sfx_g3_whoosh` (hi02's bird) and `sfx_g3_tray` (mt02's board). Each starts early by the device's own sound delay, so its hit is heard on the frame it belongs to. Opened from the disk, the seven short ones that must land on a frame (the landing, the button, the clicks, the light, the beeps, the whoosh, the tray) play from copies kept in app.js (`G3R_SFX`), as on pages 3–11; the others play as ordinary sound files there.
- **In the files:** card.json slide 12 (`G3_ROCKET`: its lines, options, sounds and pictures; 5 new voice lines `vo_g3_s01`–`05` with their text; the `sfx_g3_*` ids), the same card inside index.html and MT03A01_L03_S11.html, `ASSET_SIZES` (+59 files), the version strings (`l3s11-20261220a`). The engine: G3_ROCKET joins the answerable types (xAPI question_started) and gets the whole-stage classes, as G2_MATCH. Nothing else changed. The previous files are in `_backup_2026-12-19_before_g3_rocket/`.
- **⚑ Choices to check** (made without asking):
  - **WA1–WA3:** slide 14 of the review deck needs a Google sign-in, so the ladder is pages 3–11's. WA1 reuses page 11's "फिर से कोशिश कीजिए।" (no G3 line was given for it), WA2 = `audio_ 12 G3 4`, WA3 = `audio_ 12 G3 5`, praise = `audio_ 12 G3 3`.
  - **animations the frames do not show:** the pixel sweep and blocks, the "calculating" bar, the battery, the scan's mesh, beam and graphs, the batteries' arc, the panels' 3D swing, the tower's lights and arms, the flame, smoke and shake, the clouds, the dusk.
  - **the bird's sheet** is 1.2 MB (36 frames of 498×488, as the GIF).
  - **the bands** (on a screen that is not 16:9) mirror the room and the window as on other pages, never the desk; in space the bands under the stage fade to space's navy (a mirrored Earth read as a lens).
  - G3b (page 13) is unchanged.

## Pages 1 (T1) and 2 (T2): heels, pots, pace 2026-12-18 (row 64)

- **Page 1, line 2 (उसने हर गमले में 3 बीज बोए।):** the pots no longer light up or lift. Before, they glowed and rose one after another on "हर गमले" (0.79 s into the line). Pari's walk and sowing on that line are unchanged. So are line 1's highlight of the four pots, which has faded out before line 2 starts, and the pots' pop on line 3.
- **Page 1, Pari's footsteps:**
  - **the sound:** heels on the floor, from `freesound_community-walking-in-heels-95578.mp3` (on the Desktop). The recording has 17 steps, about 0.65 s apart. Four of them were cut out, at 1.88, 3.18, 3.88 and 8.75 s into it. Each is the heel's click, the sole's tap 66–96 ms later and their ring: 0.24 s long, mono, with a 2 ms fade-in and a 70 ms fade-out, brought within 1 dB of each other. They are `assets/t1/sfx_t1_heel1.wav` … `sfx_t1_heel4.wav`;
  - **on her steps:** one heel strike for each footstep she had, taken in turn, at the recording's own pitch. Each click falls on the frame her foot comes down on, as her steps did: her heel meeting the floor (frames 12, 8 and 4), stepping off from a pot (14), and her feet coming together at a pot (15). The recording's own rhythm is not used, so every step is hers;
  - **volume:** a full step plays at 70% of the recording's loudness. Her lighter steps keep their place under it, as before: stepping off from a pot at 50%, her feet coming together at 47%. As she walks off, her steps fade as before (64%, 43%, 22%, 21%). Before, a synthesized tap played at 42%, 30% and 28%;
  - **sync:** each sound now starts early by the device's own sound delay, less one screen frame (as page 2's sounds do), so the click is heard as the frame is seen. Without this, on a device with a long sound delay (Bluetooth speakers: 0.15–0.25 s), every step would be heard late;
  - she still has 20 steps, at the same moments as before.
- **Page 2, the tailor between blazers:**
  - **why he seemed to stop:** in the sprite's stride both his feet are on the floor on two frames running, 10 and 1, which are nearly the same picture, and his near foot leaves the floor only on frames 2 and 3. Every frame showed for 4 screen frames (66.7 ms), so a step of his near foot took 6 frames (0.4 s) and a step of his far foot 4 (0.27 s). His steps came 0.27, 0.4 and 0.27 s apart: step, step, a pause, step, step. His body glided evenly, but his feet paused each time;
  - **now:** only how long each frame shows has changed. In screen frames (60 a second):
    - his first step from standing (frames 1–5): 4 each, as before;
    - his far foot's step (6, 7, 8, 9): 5, 4, 5, 4;
    - his near foot's step (10, 1, 2, 3, 4, 5): 3 each, so the two both-feet-down frames pass quickly;
    - his far foot's step again: 5, 4, 5, 4;
    - his last landing (10): 6, as he slows to his stop;
  - so after his first step his steps come evenly, 0.3 s (18 screen frames) apart, and his footsteps with them;
  - each way still takes 80 screen frames (1.33 s). He leaves and reaches every blazer on the same screen frame as before, and his sewing and its sounds are unchanged;
  - his body still moves at one even pace, with his head held steady and his feet planted. His legs now lean a little more over the foot he stands on: at most 13 px at his soles (was 12 px);
  - the buttons still come on while his body covers all four completely (measured on that frame and the next six), at most one screen frame earlier than before.
- **Page 2, walking off:** the same short stop was in every stride, so it was evened out the same way, at his own pace as before:
  - a step every 20 screen frames (0.33 s); before, 0.27 and 0.4 s by turns;
  - his frames show for 6, 5, 4, 5 (frames 6–9) and 3, 3, 3, 4, 4, 3 (frames 10, 1–5);
  - his body moves 2% slower than before (2.77 px per screen frame, was 2.83);
  - his part ends when it did, a little into his last frame, which is past the card's edge, so everything after him on the page comes when it did.
- **Unchanged:** his first walk, to blazer 1 (it starts from standing, with no join between strides); the frames he shows and their order; his sounds and their volumes; Pari's frames, walk and timing; everything else on both pages and in the lesson.
- **Choices made without asking (please check):**
  - "70% sound volume" is read as a full step at 70% of the recording's loudness. Pari's lighter steps and the fade as she walks off stay softer in the same proportion as before. Say if every step should be at 70%;
  - which four of the recording's 17 steps are used: the four cleanest, each a single heel-and-sole strike with the least of the next step in it. Each sound is one strike, so each lands on one of her own steps;
  - her steps now start early by the device's sound delay (page 2's way); on this machine that is 7 ms;
  - the tailor's walking off was evened out too, at his own pace, because the same short stop was in every stride;
  - his first walk, to blazer 1, is unchanged;
  - of the frame times that give even steps in the same 1.33 s, those with the least lean of his legs were chosen (at most 13 px at his soles, was 12 px). Evenly spread times (6, 4, 4, 4) lean up to 14 px;
  - only line 2's highlight of the pots was removed. Line 1's highlight and line 3's pop stay.
- **Files:**
  - `app.js`:
    - the T1 module (`T1X`): `HEEL`, `HEEL_V`, `HEEL_HIT`; her steps in `plan()`; `sfxHit` takes `early`, and the sowing clock passes it; line 2's cue for the pots removed;
    - `T1X_SFX`: copies of the four heel sounds, used when the page is opened from disk;
    - the T2 module (`T2X`): `PACE2` and `PACE_OFF`, used in `walk()` and in walking off; the end of his part kept where it was;
    - `ASSET_SIZES`: the four new files;
  - `card.json`, and its copies in `index.html` and `MT03A01_L03_S11.html`: page 1's sounds (the four heels in place of `sfx_t1_step`, which page 2's tailor still uses);
  - the app.js cache version is now `l3s11-20261218d` (style.css stays `l3s11-20261218b`);
  - new in `assets/t1/`: `sfx_t1_heel1.wav` … `sfx_t1_heel4.wav` (11.6 KB each). If one is replaced, its copy in `T1X_SFX` has to be replaced too;
  - `style.css` is unchanged;
  - the files as they were before this change are in `_backup_2026-12-18_before_t1_heels_t2_pace/`.
- **Checked in headless Chrome** (served over http, and opened from disk), against the backup played the same way:
  - page 1:
    - on line 2 no pot gets the highlight and none moves. The backup lit all four, 0.82–1.54 s into her walk. Line 1's highlight is as before;
    - all 20 heel steps start on the frames the old steps did (12, 15, 14, 8, 12, 15, …, 4, 8, 4, 8), at the same moments (within 0.3 ms), with the four sounds in turn;
    - each volume is exactly 0.7 / 0.42 of the old one: 0.70, 0.50, 0.47, and 0.64 down to 0.21 as she walks off;
    - heard against seen: with this machine's 24 ms sound delay, each click is heard at most 16 ms (one screen frame) before its frame is seen, and never more than 1 ms after. With a 150 ms delay simulated, the same;
    - opened from disk, the copies in `T1X_SFX` give the same four sounds;
    - the whole page runs to its end in 92.5 s, as before, with no errors;
  - page 2:
    - every frame shows for exactly its screen frames, as above;
    - his footsteps between blazers are 18, 18, 18 screen frames apart (were 16, 24, 16), and walking off 20, 20, 20, 20 (were 16, 24, 16, 24);
    - he stops at each blazer on the same screen frame as before, every sewing frame comes at the same time, his part ends on the same frame, and line 4 starts when it did;
    - all five blazers' buttons come on while his body covers them 100% (that frame and the next six);
    - walking off, his body moves 2.8 px every screen frame up to the card's edge;
    - no errors, over http and from disk;
  - all 23 pages open with no script errors in both HTML files;
  - compared with the backup, only the T1X and T2X modules, `T1X_SFX` and `ASSET_SIZES` in `app.js`, page 1's sounds in the card, and the cache version changed.
- **Not checked:** nobody has listened to it yet. The checks measure when and how loud each sound plays, not how it sounds.

## Page 11 (G2) rope into the hole 2026-12-18 (row 63)

- **The rope's ends:**
  - **in the addition's hole:** the rope always starts down inside it. The hole shows dark inside, round the rope; the rope's last 13 px narrow and darken as they go down; and its pattern runs back from its free end, so as it is drawn out, more rope comes up out of the hole. A rope going back slides down into the hole, and the dark fades as its last 18 px go in;
  - **while it is held:** its free end (the rope picture's rounded end) stays with the finger, also over a form and over a form's hole. It no longer drops into a form's hole;
  - **let go on the right form:** the end glides from where it was let go to that form's hole and sinks into it:
    - the glide takes 0.2 s, plus 0.5 ms for each px it has to go (0.42 s at most), slowing as it arrives;
    - from 60% of the way, the hole darkens inside and the rope's end goes down into the dark. It is fully in 0.14 s after it arrives;
    - the rope tightens a little as it goes in;
    - the correct sound and the green glow are as before, from the moment of letting go;
    - the pair is then fixed, its rope down in both holes;
  - **let go on a wrong form, or away from the forms:** as before, the rope slides back down into its own hole (on a wrong form, with the wiggle and the wrong sound). It does not go into the wrong form's hole;
  - the knots were removed.
- **The rope's thickness:** 10 px (was 15). Its shadow and the green glow are scaled down with it (the glow's blur is now 9 px, was 11).
- **The shuffle,** 20% slower and 20% softer:
  - each move takes 0.525 s (was 0.42 s), and the moves start 0.6 s apart (was 0.48 s). That is 1.25 times as long, on the same easing, so every speed in it is 80% of what it was. Each move is still at its fastest where its whoosh is loudest (0.08 s in);
  - the card that jumps two rows now swings out and back on a smooth arc, 34 px out and 1.045× at its widest, as before. Before, it turned sharply at the widest point;
  - the whoosh plays at 56% (was 70%);
  - so the line, the tutorial and the matching come 0.35 s later. Measured from the moment page 10 starts to leave: the whooshes at 1.01 / 1.62 / 2.22 s (were 1.03 / 1.51 / 1.99 s) and the line at 3.10 s (was 2.75 s).
- **Choices made without asking (please check):**
  - "by 20 %" is read as applying to both the speed and the volume: the shuffle is 20% slower (0.42 s → 0.525 s a move) and the whoosh 20% softer (70% → 56%). Say if the shuffle should be slower still;
  - the gaps between the moves were slowed the same way, so the whole shuffle, and everything after it, takes 0.35 s longer;
  - the smooth arc for the card that jumps two rows (the same size of swing);
  - while a rope is held, nothing shows that it is over a form. It goes into a hole only when it is let go on the right form, as asked;
  - the rope's end goes into the hole from wherever it is let go on the right form (the form counts with a 16 px margin, as before); it does not have to be let go on the hole itself;
  - the look of "inside the hole": the hole's inside turns dark round the rope, and the rope narrows and darkens as it goes down. Figma's holes are flat, pale rings;
  - 10 px for the thinner rope (two-thirds of 15). 9 px and 11 px were also tried and compared.
- **Files:**
  - `app.js`: the `G2M` module only:
    - the rope's drawing (`strip`, `paint`, `throat`, `deep`); the knot code was removed;
    - its movement (`step`; `sink` in place of `tie`; no catching while held);
    - the shuffle's timings and arc (`SHUF_AT_MS`, `SHUF_MS`, `INTRO_AT_MS`, `SHUF_VOL`, `move`);
  - `index.html`, `MT03A01_L03_S11.html`: the app.js cache version is now `l3s11-20261218c` (style.css stays `l3s11-20261218b`);
  - `style.css`, `card.json` and the assets are unchanged;
  - the files as they were before this change are in `_backup_2026-12-18_before_g2_rope_in_hole/`.
- **Checked in headless Chrome** (opened from disk, and served over http):
  - a right match let go away from the hole (on 3 बार 7's far right), zoomed 3× frame by frame: the end stays with the finger over the form, then glides into the hole and sinks, with the glow and the correct sound at the moment of letting go;
  - a rope held right on a wrong form's hole lies on top and does not go in. Let go, it goes back into its own hole, with the wiggle and the wrong sound;
  - the addition's hole is dark inside, with the rope coming up out of it, while dragging and once matched. It is empty and clean after a rope has gone back;
  - all three matched, at 1333 × 750, at 1800 × 750 (the ropes redrawn) and at 2× pixel density;
  - the shuffle, frame by frame: 0.525 s moves, 0.6 s apart, each on its whoosh at 56%. The jumping card's sideways speed changes smoothly through its widest point;
  - the way in from page 10: the whooshes at 1.01 / 1.62 / 2.22 s, the line at 3.10 s;
  - the rest of the page, as before:
    - WA1–WA3: the wiggle, the hint, the greying and the hand;
    - a rope let go in the middle;
    - the last match, with the confetti and its sound, then G3;
    - the 12 s nudge and the speaker;
  - all 23 pages open with no script errors in both HTML files;
  - compared with the backup, only the G2M module in `app.js` and the cache version in the two HTML files changed.

## Page 11 (G2) match 2026-12-18 (row 62)

- **The page (Figma 219-2):** built as pages 9 and 10. The frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no header, header Swiftie or आगे (G2 is a guided page; the header is hidden on this page only):
  - Figma's pink (#FFF0FA), carried on into the bands round the stage;
  - the title bar: page 10's (Figma's pale-blue band and its circle, the reference's bird in the circle, page 3's speaker). Its text is the deck's question, "दिए गए जोड़ को उनके सही रूप से मिलाइए।" (Figma's title bar still has page 10's text);
  - the three additions on the left: Figma's white cards (5 px navy edge, 12 px corners, soft shadow), their words in Baloo 2 Bold navy as Figma sets them: 7 + 7 + 7 and 6 + 6 with the numbers at 75 px and each + at 60 px, 4 + 4 + 4 + 4 + 4 at 45 px;
  - the three forms on the right: Figma's lilac pills (#E8CFF0 to #D6A7DD, a 5 px #413C6C edge, the #FFF5FF inside), their words in #413C6C: 4 के 5 समूह (60 px), 2 X 6 (the 2 and 6 at 70 px, Figma's capital X at 55 px), 3 बार 7 (65 px);
  - the holes: Figma's own rings (`g2_hole_l.svg`, `g2_hole_r.svg`, exported through the Figma connector), at the inner end of each card;
  - the rope: the attached rope picture, drawn along the rope's path (`g2_rope.webp`);
  - measured against the Figma render: every card's words within 1 px of Figma's (their ink boxes), and the cards, the holes and the title bar matching.
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on pages 3–10:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the hand (with its ripples as it presses);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction's sound (`sfx_correct_feedback`), the confetti and `sfx_confetti_std`;
  - no rope is taken while a line plays.
- **The way in** (times from the moment page 10 starts to leave, measured in headless Chrome):
  1. 0 s: page 10 slides out, as between pages 9 and 10 (0.34 s, the page-turn swish), and its table goes with it: it slides away with the page and fades into the sky, in the bands round the stage too;
  2. 0.44 s: the empty title bar rises in (page 3's rise) over page 10's sky, which turns to Figma's pink in 0.5 s, the bands with it;
  3. 0.76 s: the six cards pop up, stacked in the middle row of each column;
  4. 1.03 / 1.51 / 1.99 s: three shuffle moves, each on `freesound_community-whoosh-6316.mp3` (trimmed to its 0.45 s whoosh, at 70%) (superseded: since row 63 the moves are 20% slower, at 1.01 / 1.62 / 2.22 s, with the whoosh at 56%, and steps 5–7 come 0.35 s later):
     - the left cards move down a row, the bottom one jumping over them to the top; the right ones move the other way;
     - each move is at its fastest where its whoosh is loudest; the card that jumps two rows swings out a little and passes over the others;
     - after the third move every card is at its Figma place;
  5. 2.75 s: `audio_11 G2` "दिए गए जोड़ को उनके सही रूप से मिलाइए।":
     - the title is written in word by word with the line;
     - on "जोड़ को" the three additions glow one after another; on "सही रूप" the three forms; on "मिलाइए" all six holes (let go 0.66 s later);
  6. 6.91 s (0.3 s after the line): the tutorial. The hand comes in on 7 + 7 + 7's hole, presses, and drags to 3 बार 7's hole, drawing a dotted navy line (Figma's navy, #012F76) behind it. After 2 s the hand and the line are gone;
  7. 8.92 s: the matching opens (the speaker turns blue).
- **Matching:**
  - a rope is taken only from an addition: press anywhere on its card and drag. The rope leaves from the card's hole and follows the finger, swaying a little;
  - over a form (with a 16 px margin) the rope's end drops into that form's hole (superseded: since row 63 it stays with the finger);
  - the creak (`freesound_community-hamp-rope-creaks-49202.mp3`, trimmed to 0.97 s) plays at 65% every time a rope is drawn out, and fades out as it is let go;
  - **let go on the right form:** a knot is tied in the rope at both holes (an overhand knot, its strands crossing over and under), the correct sound plays, and the rope glows a little green with it (up in 0.08 s, held to 0.38 s, gone by 0.9 s). The pair is then fixed: its rope stays tied and neither card takes another (superseded: since row 63 there is no knot; the rope's end goes on into the form's hole and down into it);
  - **let go on a wrong form:** the rope springs back into its own hole, the form wiggles, the wrong sound plays and the bird shows its try-again clip. Then comes the line for that addition's wrong answer (below);
  - **let go anywhere else:** the rope springs back, with no sound and no wrong answer counted;
  - **the last pair:** the knot (no knot since row 63), the correct sound and the green glow, the bird celebrates, and the confetti with `sfx_confetti_std` 0.25 s later. G3 follows once the confetti has landed.
- **The answers** follow slide 12's Recommendations. The voice lines were matched by their words: `audio_11 G2 2` is WA1, `audio_11 G2 3` WA2, and `audio_11 G2 4`, `5` and `6` are the WA3 lines for 7 + 7 + 7, the 4s and 6 + 6 (the reverse of the order in which they were listed, as on pages 3–10).
  - **Correct:** no line (slide 12: no voice-over), as above.
  - Wrong matches are counted for each addition on its own: an addition's first wrong match is its WA1, the second its WA2, the third its WA3.
  - **WA1:** the reaction, then `audio_11 G2 2` "फिर से कोशिश कीजिए।".
  - **WA2:** the reaction, then `audio_11 G2 3` "ध्यान से देखिए, कौन-सी संख्या कितनी बार जोड़ी गई है?". The addition glows on "देखिए", then its numbers light one by one from "संख्या" to "जोड़ी", turning orange (slide 12: "highlight the repeated numbers in sequence").
  - **WA3:** the reaction and the bird's hint clip, then the addition's own line:
    - 7 + 7 + 7: `audio_11 G2 4` "यहाँ 7 को 3 बार जोड़ा गया है। इसे हम 3 बार 7 लिखते हैं।";
    - 4 + 4 + 4 + 4 + 4: `audio_11 G2 5` "यहाँ 4 को 5 बार जोड़ा गया है। यानी, 4 के 5 बराबर समूह हैं।";
    - 6 + 6: `audio_11 G2 6` "यहाँ 6 को 2 बार जोड़ा गया है, यानि 2 बार 6। इसे हम 2 गुणा 6 लिखते हैं।";
    - its numbers light as they are counted. On its answer ("3 बार 7" / "4 के 5 बराबर समूह" / "2 गुणा 6") the other unmatched cards grey out and take no rope, its form glows, and the hand swipes from the addition's hole to its form's hole with the dotted line, again and again until the child ties it. Then every card is back.
  - **12 s of no touch** while the page waits (nothing playing, no rope out): the hand nudges each unmatched addition in turn (on its hole, then a short drag to the right, without the line, so it does not point at an answer), and the instruction is said again. The hand stays until a rope is taken. After a WA3 (the hand already on the answer) only the line is said again.
  - **The speaker** replays the page's current line with its highlights: the instruction (with the cards' and the holes' glows), or the last wrong answer's line.
- **The highlight:** a soft glow with a slight pop that settles, then lets go. There are no rings, outlines or arrows:
  - a card 1.035×, then 1.025×, in page 3's white-gold glow;
  - a hole 1.22×, then 1.14×, in gold;
  - a number 1.16×, then 1.1×, turning orange (page 9's);
  - the rope: the reference's correct green (#00B132), only with the correct sound.
- **Analytics:** as pages 3–10: xAPI `question_answered` on every wrong match and on the last match; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the tutorial and the idle hand), `audio_replay`, `story_question_first_try` and `slide_completed`. New: `match_pair`, sent for each pair tied before the last one, with its tries. Right first time (no wrong match on the page) is recorded in the results.
- **Card:** G2 is now `type: "G2_MATCH"` (still guided, EIS `symbolic`), with the prompt, the three additions and the three forms (Figma's words and sizes; each form names its addition), the six voice lines, the two sounds and the art. It sends `story_question_first_try` instead of `sequence_complete_correct`. G4 still sends `sequence_complete_correct`, so `signals_expected` is unchanged.
- **Choices made without asking (please check):**
  - the old G2 (filling in a sequence, `SEQUENCE_COMPLETE`) is replaced by this match, as the request and slide 12 describe;
  - the title is the deck's question. Figma's title bar still carries page 10's text;
  - the forms keep Figma's words: "4 के 5 समूह" (its WA3 line says "4 के 5 बराबर समूह") and "2 X 6" with Figma's capital X, which reads as ×;
  - the tutorial swipes one pair, 7 + 7 + 7 to 3 बार 7, once, for 2 s. The request says "between the correct matches", but drawing all three would give the answers away. Say if all three should be shown;
  - the order of the way in: page 10 leaves with its table on the one page-turn swish (as between pages 9 and 10), then the empty title bar comes in as the sky turns pink, then the shuffle;
  - the cards come up stacked, then shuffle in three moves. The whoosh is played once for each move (three times), at 70% (56% since row 63);
  - the knot is tied at both holes (superseded: no knots since row 63);
  - the rope glows green only as long as the correct sound. A tied pair has no other mark: the knots show it (since row 63, the rope down in both holes shows it);
  - a rope let go away from every form is not a wrong answer;
  - wrong matches are counted per addition, so each addition has its own WA1 → WA2 → WA3. Right first time means no wrong match on the page;
  - on WA2 the numbers of the addition that was dragged light up;
  - on WA3 the hand keeps swiping until the pair is tied (the hand stays, as on pages 8–10);
  - the idle hand nudges the unmatched additions in turn without the line, so it does not show an answer (as on pages 8–10);
  - the creak is played at 65% of the recording, as asked. The recording itself is quiet (its loudest about −37 dB), so it is soft next to the voice. It can be raised in `app.js` (`CREAK_VOL`);
  - the whoosh and the creak were trimmed to their sounds (0.45 s and 0.97 s), with short fades;
  - slide 12 was read from the local copy of the review deck (`MT03A01_L03_S11_review.pptx`, the same source as pages 3–10).
- **Noticed, not changed:**
  - the old G2's clips (`vo_q_g2`, `vo_try_g2`) stay in the asset lists, unused (no other page played them);
  - the fill-in module (`SEQUENCE_COMPLETE`) is still used by G4.
- **Files:**
  - `assets/g2/`: `g2_rope.webp` (the rope, 1274 × 76), `g2_hole_l.svg` and `g2_hole_r.svg` (Figma's holes), `sfx_g2_shuffle.wav` and `sfx_g2_rope.wav` (the trimmed whoosh and creak);
  - `assets/Audio/vo_g2_s01.wav` … `vo_g2_s06.wav`: `audio_11 G2`, `audio_11 G2 2` … `6`, copied unchanged;
  - `app.js`: the `G2M` module (`[G2 match]`) and `SlideModules.G2_MATCH`. In `mountSlide`, the page coming in may take something of the page going out with it as it slides out (`leave`: page 11 takes page 10's table). Also `mountSlideNow` (`g2m-stage` / `g2m-page`), `XAPI_ANSWERABLE` and 11 `ASSET_SIZES` entries;
  - `style.css`: the `[G2 match]` block at the end. Every rule is scoped to G2, or to page 10 while it leaves for G2;
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: G2, the audio list and its texts; cache version `l3s11-20261218b` (style.css and app.js);
  - the files as they were before this change are in `_backup_2026-12-18_before_g2_match/`.
- **Checked in headless Chrome** (opened from disk, and served over http):
  - the page against the Figma render: each card's words within 1 px of Figma's, the cards, holes and title bar matching;
  - the way in from page 10, frame by frame: the swish, the table leaving with the page, the bar, the sky turning pink, the stack, and the three moves on the three whooshes;
  - at 1800 × 750, 1920 × 1080 and 1024 × 900: the table leaves the bands with the stage, with no line at the stage's edges as it fades and no flash, and the bands turn pink with the stage;
  - scripted drags:
    - a right match: the knots at both holes, the green glow and the correct sound;
    - three wrongs on 4 + 4 + 4 + 4 + 4: the wiggle (−9 / +8 px) and the wrong sound each time; WA1; WA2 with the 4s lit in turn; WA3 with 6 + 6 and 2 X 6 greyed and the hand on 4 के 5 समूह;
    - a rope let go in the middle: back, with no sound, and the hand back;
    - the last two matches: the confetti, its sound 0.25 s after the correct one, then G3;
  - 12 s of stillness: the hand on each unmatched addition in turn and the instruction again. The speaker replays the instruction with its glows;
  - the creak starts every time a rope is drawn;
  - over http the loader fetches the new files like the rest and the sounds play from them; from disk they play from copies inside `app.js`;
  - all 23 pages open with no script errors in both HTML files;
  - compared with the backup, `app.js`, `style.css` and the card are unchanged outside G2 (and page 10's exit to it).

## Pages 9 and 10 table ends 2026-12-18 (row 61)

- **What was seen:** on pages 9 (G1a) and 10 (G1b), on any screen that is not exactly 16:9, another table showed at the table's left and right ends: a notch where two table tops met at each side. On a 4:3 screen (an iPad, 1024 × 768) a flipped table top also lay under the table's front edge.
- **Why:** the lesson is one 1333 × 750 stage. On a screen of another shape, the bands left round it are filled by `Screen.bleed` (`app.js`) with the stage's own backdrop, mirrored at each edge. On pages 9 and 10 the table (Figma's "image 443", 1569 × 523 at -117.5,444 on page 9 and 1568 × 523 at -117,444 on page 10, its ends running off the frame) is in that backdrop, so the side bands showed it flipped and the bottom band showed it upside down.
- **The change** (`style.css` only, scoped to these two pages):
  - the bands now carry on the backdrop without the table: the room on page 9 (mirrored, as before) and Figma's sky blue on page 10;
  - the one table runs on into the bands unflipped, at Figma's place and size. A band is the stage's box mirrored at the stage's edge (x' = 1 - x on the left, 2665 - x on the right, y' = 1499 - y below), so the table is set there at the mirrored place and flipped back. Each band clips it to itself, so none of it reaches over the stage;
  - past the frame's left and right edges there are now only this table's own ends, sloping off as Figma draws them, with the room or the sky round them. Below the frame on a 4:3 screen there are its front edge and its legs. No second table shows anywhere.
- **Not changed:** everything inside the 16:9 frame (the Figma layout), the trays, the label bar, the title bar, the timings, the sounds, the answers and every other page. The band rules apply only while page 9 or 10 is up (`body.g1p-page` / `body.g1q-page`).
- **Files:** `style.css` (two blocks, after `body.g1p-page{…}` in `[G1a trays]` and after `body.g1q-page{…}` in `[G1b trays]`); `index.html` and `MT03A01_L03_S11.html` (stylesheet cache version `l3s11-20261218a`). The files as they were before this change are in `_backup_2026-12-18_before_g1_table_ends/`.
- **Checked in headless Chrome** (opened from disk):
  - at 1800 × 750 and 2560 × 1080 (wider than 16:9) on both pages: one table, with its own two ends in the side bands, and no notch;
  - at 1024 × 768 (4:3) on both pages: the table's front edge and legs below the frame, and no flipped table;
  - at 1333 × 750 (exactly 16:9): page 9's table area is the same, pixel for pixel, as before the change;
  - where the stage meets the bands, zoomed in, on both pages: no seam in the table.
- **Not checked against Figma again:** the Figma connector could not reach Figma in this session. The frame's layout was not changed: it was measured against the Figma render when pages 9 and 10 were built (rows 58 and 59).

## Smooth loading 2026-12-17 (row 60)

- **The ask:** "The file is loading with some glitch and lag this should not be there and the whole file should load and open very smoothly and perfectly synced."
- **How it was checked:** the load was profiled in headless Chrome (on the real GPU), over http (as on the live site) and from the disk (file://, opening the HTML file directly). The checks were screen recordings of the load, main-thread long tasks, frame gaps, full traces, and every page opened in turn.
  - In headless Chrome, any sound playing caps the frame rate at ~30 fps. This is a quirk of the test browser: a blank test page shows it too. So frame rates were measured with the sound stubbed out; long tasks and sync were measured with the sound on.
- **What was wrong, and what was done:**
  1. **A freeze as the loader lifted** (both ways of opening). The screen stood still for ~0.22 s (one 216–220 ms main-thread task) just as the loader began to fade. Swiftee's wave is one 3360 × 3300 sprite sheet drawn on a canvas, and its first draw made the browser decode the whole sheet on the main thread.
     - Now (`swifty-sprites.js` `landing()`, app.js boot) the sheet is decoded to an ImageBitmap under the loader. Over http it is decoded from the lesson's own download of the file, off the main thread. From the disk (where that is impossible) it is decoded from the picture, once the loader's spinner is on screen; the spinner keeps turning meanwhile.
     - His first frame goes in place under the loader, so at the lift the wave only plays.
     - Frames drawn from it are pixel-identical to before (frames 0, 10, 20 and 36 compared: 0 differing values). Once the wave has played (once, as before), the decoded copy is let go and the canvas keeps the last frame.
  2. **The board ran ahead of the greeting.** The cover's pots, 3s and = 4 × 3 ran ~0.25 s ahead of `vo_landing` all the way through. The board started when the loader was removed, on its own clock, while the voice started at the lift and took a moment to get going.
     - Now the board waits for the voice to really start (while the clip is loading, up to 4 s, as the lesson's other cover type does; otherwise 1.5 s), then follows the clip's own clock. A step behind is caught up at once, a step ahead waits for the voice, and a small drift is eased out (timeline speed 0.85–1.2). It may start while the loader fades.
     - Where the browser refuses sound until the first tap, the board runs on its own clock as before, and that tap restarts it with the greeting, in step.
     - Measured (voice time − board time): within ±0.02 s over http and from the disk, where it was −0.25 s. The odd reading of +0.05 to +0.08 s comes from the test browser's slow frames. With sound refused, after the tap: −0.02 to +0.01 s.
  3. **Pages 1 and 2 from the disk.** Each stood still for ~0.17 s as it opened, while Pari's and the tailor's sprite sheets (~52 MB each once decoded) were decoded on the main thread. Over http this already happened off the main thread.
     - From the disk they are now decoded under the loader too (app.js `SheetPre`). Each page takes its copy the first time it opens; a second visit decodes again, as before.
     - From the disk, the loader may stay up ~0.2 s longer for this (1.5 s becomes ~1.7 s).
     - The walks draw the same frames as over http: page 1 drew 146 frames (35 distinct), page 2 drew 943 (80 distinct).
  4. **Downloads under the loader.** Swiftee's sheet (2.1 MB) was downloaded twice, once by the sprite player and once by the lesson's prefetch. The old animated wave (`new_landing_swiftee_anim.webp`, 0.64 MB) was one of the files the loader waited for, although it only shows if the sheet player fails.
     - Now the sheet is one of the landing's files and is downloaded once. The old animation comes with the rest of the lesson.
- **Measured after:**
  - over http: no main-thread long task after the first paint (there was one of 216 ms at the lift). With the sound stubbed out, 511 frames in 9 s (~57 fps), and no frame gap over 34 ms after the lift;
  - from the disk: the decodes run under the loader (0.1–0.8 s) and none after. With the sound stubbed out, no frame gap after the lift;
  - the real flow from the disk (load, wait for the greeting, tap play, the gate screen, page 1): no long task after the loader;
  - every page opened in turn from the disk, with the sound stubbed out: no long tasks or frame gaps on pages 1–22;
  - with the sound on, the longest main-thread task seen on any page after the loader was 78 ms (page 1 over http, before the walk);
  - all 23 pages open with no script errors in index.html and MT03A01_L03_S11.html, over http and from the disk; `?noprefetch` still works.
- **Unchanged:** the look; the landing's cues, at the same points of the greeting; every page's flow. The celebration page (23) is also left as it was: its first frame comes ~0.15 s late while the browser decodes Swiftee's jump sheet (`cel_jump.webp`) on a background thread. That is not a freeze and not part of loading.
- **Files:** `app.js`, `swifty-sprites.js`. The cache version is now `l3s11-20261217d` (style.css, app.js) and `swifty-sprites.js?v=20261217a`, in both HTML files. `style.css` and the card are unchanged. The previous files are in `_backup_2026-12-17_before_smooth_load/`.

## Page 10 (G1b) trays 2026-12-17 (row 59)

- **The page (Figma 198-499):** built as page 9. The frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no header, header Swiftie or आगे (G1b is a guided page; the header is hidden on this page only):
  - Figma's plain sky blue (#B5E3FF, the frame's own colour; this frame has no room), the long wooden table, the label bar and the three trays of laddoo boxes (2 boxes of 2, 5 boxes of 3, 5 boxes of 2, each tray with Figma's soft shadow), all at Figma's places and sizes;
  - the title bar: Figma's pale-blue band and its circle (as on pages 4–9), the reference's bird in the circle (in place of Figma's bird), and page 3's speaker;
  - the label bar: Figma's white box with its 5 px navy edge and shadow, with Figma's own text, **5 × 2** (slide 11's "Display 5 × 2"), set as Figma sets it (the numbers 75 px, the × as Figma's capital X at 60 px);
  - **the art is the frame's own layers**, exported through the Figma connector: the three trays ("image 497", "493", "494"). The table ("image 443") is byte for byte the file of page 9's table, so page 9's file is used. The sky and the table are the stage's backdrop, so the bands round the stage carry them on;
  - each box and each laddoo is also cut out of its tray's picture (12 boxes, 29 laddoos), lying exactly on the tray's own pixels, so it can glow and pop by itself. A box of 3 has two laddoos in front and one behind; the one behind stays behind the front two when they pop;
  - measured against the Figma render: the title's words, the label's glyphs, the trays and the table sit where Figma puts them (within 1 px).
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on pages 3–9:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction (the press and bounce, `sfx_correct_feedback`, confetti, `sfx_confetti_std`). The trays are pictures, so the reference's green face is a green glow round the tray, held;
  - the tapping hand;
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in (page 3's rise). The sky and the table are there from the start; the label bar and the trays are not;
  2. 0.9 s: `audio_G8` "यहाँ 5 गुणा 2 दिया गया है। इसके लिए सही चित्र चुनिए।":
     - the label bar pops in on "यहाँ" (0.38 s into the line), then its 5, × and 2 come in as they are said (0.82 / 1.17 / 1.51 s);
     - the title is written in word by word with the rest of the line: "दिए गए गुणा" on "दिया गया है" (1.71 / 2.00 / 2.23 s), "के लिए सही चित्र चुनिए" on "इसके लिए सही चित्र चुनिए" (3.07 … 4.32 s);
  3. 0.4 s after the line: page 1's slide sound (`sfx_whoosh`, the girl's view to the four pots, at page 1's level). The three trays slide up together from below the stage into their places, fading in as they come over its foot. The slide takes 1.1 s and is at its fastest when the sound is loudest (0.33 s in). The slide starts as the sound is heard: where a device's audio output lags (Bluetooth, some tablets), it waits for the sound, up to 0.3 s;
  4. 0.3 s after the slide: taps are taken (the speaker turns blue).
  - Measured in headless Chrome from the page opening: the title bar at 0.31 s, the line at 1.24 s, the label bar at 1.80 s, 5 / × / 2 at 2.25 / 2.60 / 2.98 s, the title's words from 3.13 s (दिए) to 5.77 s (चुनिए), the sound at 6.94 s (heard 0.19 s later, the test machine's audio output lag), the slide from 7.12 s, taps from 8.52 s. Each highlight comes at its word's time on the clip's own clock.
- **The answers** follow slide 11's Recommendations. The voice lines were matched by their words: `audio_G8 2` is the praise, `audio_G8 3` WA1, `audio_G8 4` WA2 and `audio_G8 5` WA3 (the reverse of the order in which they were listed, as on pages 3–9).
  - **Correct (5 × 2, the right tray):** the right reaction and the bird celebrates. Then `audio_G8 2` "शाबाश! 5 गुणा 2 का मतलब है, 5 बार 2। इस चित्र में 5 डिब्बे हैं और हर डिब्बे में 2 लड्डू हैं।":
    - the label's 5 and 2 glow as they are said, twice ("5 गुणा 2", "5 बार 2");
    - on "5 डिब्बे" the five boxes glow one by one (slide 11: "Highlight all five boxes sequentially");
    - on "2 लड्डू" the laddoos glow, each box's first laddoo together, then its second ("followed by the two laddoos in each box");
    - G2 opens 1.7 s after the line.
  - **WA1 (2 × 2 or 5 × 3):** the wrong reaction and the bird's try-again clip, then `audio_G8 3` "कौन-सी संख्या कितनी बार जोड़नी है?" (slide 11 gives only the wiggle and the sound).
  - **WA2:** the same reaction, then `audio_G8 4` "5 गुणा 2 का मतलब है, 5 बार 2। यानी, हमें 2 के 5 बराबर समूह चाहिए।":
    - the label's 5 and 2 glow as they are said, twice ("Highlight 5 and 2 in the multiplication expression in sync with the VO");
    - on "2 के 5 बराबर समूह" the tapped tray's laddoos glow (each box's first laddoo together, then its second, then its third on 5 × 3), then its boxes one by one, so the child can see its groups are not 5 groups of 2 ("Highlight the boxes and laddoos in the selected incorrect option").
  - **WA3:** the same reaction and the bird's hint clip, then `audio_G8 5` "हमें 2 के 5 बराबर समूह चाहिए। यानी, 5 डिब्बे और हर डिब्बे में 2 लड्डू।":
    - the label's 2 and 5 glow as they are said;
    - on "5 डिब्बे" 5 × 2's five boxes glow one by one;
    - on "हर डिब्बे में 2 लड्डू" the other two trays grey out and stop taking taps, its laddoos glow (first, then second in each box), and the reference's hand taps on 5 × 2 until the child taps it;
    - that tap gets the right reaction without the praise line (as in the reference and on pages 8–9), and G2 opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the reference's hand nudges towards the trays. It taps once on each tray in turn, gliding from one to the next and back, and the instruction is said again (`audio_G8`). The hand stays until a tray is tapped (the reference's way). After another 12 s of stillness the instruction comes again. After the 3rd wrong the hand stays on 5 × 2.
  - **The speaker** replays the page's current line (the instruction, or the last wrong answer's line) with its highlights.
- **The highlight:** a soft glow with a slight pop that settles, then lets go (page 9's):
  - a box 1.06×, then 1.04×, from its middle, in page 3's white-gold glow;
  - a laddoo 1.14×, then 1.09×, in page 9's warmer gold glow (it shows on the pink boxes);
  - the label's 5 and 2 1.16×, then 1.1×, turning orange (page 9's);
  - the right tray: a green glow round it, held to the end.
  - There are no rings, outlines or arrows.
- **Analytics:** as pages 3–9: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the idle hand), `story_question_first_try` and `slide_completed`. Right first time is recorded in the results.
- **Card:** G1b is now `type: "G1B_TRAYS"` (still guided; EIS `iconic`, as the picture pages; it was `symbolic`), with the prompt, the label 5 × 2, the three trays and the five voice lines. It sends `story_question_first_try` instead of `sequence_complete_correct`. G2 and G4 still send `sequence_complete_correct`, so `signals_expected` is unchanged.
- **Choices made without asking (please check):**
  - the old G1b, filling ? × ? = 15 for the beads ("5 + 5 + 5 = 15। कुल मोतियों की संख्या को गुणा में लिखिए।", tiles 15 / 5 / 3), is replaced by this question, as the request and slide 11 describe. Both G1 pages are now tray questions (4 × 3 apples, 5 × 2 laddoos). Right first time is recorded, as it was for the old G1b;
  - the trays slide up together on the slide sound, as the request asks; slide 11 says to reveal the options one by one with the instruction;
  - the slide sound is page 1's `sfx_whoosh` at page 1's level (0.35), as on page 9;
  - the deck's डिब्बे are the picture's boxes and its लड्डू the laddoos in them;
  - the title's words are not all in the voice line ("दिए गए गुणा के लिए …" against "दिया गया है। इसके लिए …"), so "दिए गए गुणा" comes in on "दिया गया है" (as on page 9);
  - in a box of 3, the laddoos light front left, front right, then the one behind;
  - each tray takes taps only on the tray itself: the three pictures' clear margins overlap their neighbours';
  - the right tray glows green (the reference's correct colour) since it has no face to turn green;
  - WA3 greys the wrong trays on "हर डिब्बे में 2 लड्डू", where slide 11 places it, and the hand comes after the laddoos;
  - the idle hand taps on each tray in turn rather than resting on one, so the nudge does not point at the answer (as on pages 8–9). The idle replay has no highlights; the speaker's replay lights the label's 5 and 2;
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - the table is page 9's file (the same bytes as Figma's layer), not a second copy, and the slide sound's bytes for opening from disk are page 9's;
  - slide 11 was read from the local copy of the review deck (`MT03A01_L03_S11_review.pptx`, the same source as pages 3–9): the Google link asks for a sign-in.
- **Noticed, not changed:**
  - the old G1b's clips (`vo_q_g1b`, `vo_try_g1b`) stay in the asset lists, unused (no other page played them). Its other two clips, `vo_reveal_dekhiye` and `vo_ok_shabash`, are still used by G2–G4 and P4;
  - the fill-in module (SEQUENCE_COMPLETE) is still used by G2 and G4;
  - the README's engine specs 2 and 3 still name G1; they describe the old bead pages;
  - page 9's trays start 60 ms after its slide sound is started, without waiting for a slow audio output: on a Bluetooth speaker (0.15–0.3 s behind) they move up to about 0.25 s before the sound is heard. Page 10 waits for the sound. Page 9 is not changed (outside this request).
- **Files:**
  - `assets/g1b/`: the three trays (half size, 768×512), and the 12 box and 29 laddoo cut-outs from them (44 files);
  - `assets/Audio/vo_g1b_s01.wav` … `vo_g1b_s05.wav`: `audio_G8`, `audio_G8 2` … `audio_G8 5`, unchanged;
  - `app.js`: the `G1Q` module (`[G1b trays]`); `SlideModules.G1B_TRAYS`; `mountSlideNow` (`g1q-stage` / `g1q-page`); `XAPI_ANSWERABLE`; 49 `ASSET_SIZES` entries;
  - `style.css`: the `[G1b trays]` block at the end, every rule scoped to G1b (it reuses the keyframes of pages 3, 4 and 9);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: G1b (type `G1B_TRAYS`, prompt, label, trays, voice lines, art), the audio list and its texts; cache version `l3s11-20261217c`;
  - the files as they were before this change are in `_backup_2026-12-17_before_g1b_trays/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render (the label's glyphs and the title's words within 1 px; the trays and the table matching);
  - every tap area: each tray answers only on its own tray, nothing between them;
  - the entrance timeline (above), and the sound's loudest moment with the slide's fastest;
  - correct first time: the praise with its highlights, then G2, recorded as right;
  - three wrongs: each reaction, line and highlight (the 5 × 3 tray's laddoos and boxes on WA2); taps on the greyed trays are ignored; the hand shows on 5 × 2. Then the right tap: no praise, G2, recorded as not right first time;
  - 12 s of stillness brings the hand onto the trays, one after another, and the instruction; the hand goes on a wrong tap and comes back after the next 12 s; the speaker replays the instruction with the label's 5 and 2 lit;
  - at 1024×768, 1280×800 and 1920×1080 the sky and the table fill the bands round the stage;
  - opened from disk, the slide sound still plays (from page 9's bytes);
  - all 23 pages open with no script errors in both HTML files, and outside G1b, `app.js`, `style.css` and the card are unchanged (compared with the backup).

## Page 9 (G1a) trays 2026-12-17 (row 58)

- **The page (Figma 192-255):** the frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no header, header Swiftie or आगे (G1a is a guided page; the header is hidden on this page only):
  - the room, a long wooden table, the label bar and the three trays of apples (4 plates of 4, 4 plates of 3, 2 plates of 5, each tray with Figma's soft shadow), all at Figma's places and sizes;
  - the title bar: Figma's pale-blue band and its circle (as on pages 4–8), the reference's bird in the circle (in place of Figma's bird), and page 3's speaker;
  - the label bar: Figma's white box with its 5 px navy edge and shadow. Figma's text is "8 X 8", a placeholder; it shows the deck's **4 × 3**, set as Figma sets its text (the numbers 75 px, the × as Figma's capital X at 60 px);
  - **the art is the frame's own layers**, exported through the Figma connector: the table ("image 443") and the three trays ("image 486", "488", "489"). The room ("image 456") is the same picture as page 5's room (compared pixel by pixel: a mean difference of 0.75 of 255, compression only), so page 5's file is used. The room and the table are the stage's backdrop, so the bands round the stage carry them on;
  - each plate and each apple is also cut out of its tray's picture (10 plates, 38 apples), lying exactly on the tray's own pixels, so it can glow and pop by itself;
  - measured against the Figma render: the title's words, the label's glyphs, the trays and the table sit where Figma puts them (within 1 px).
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on pages 3–8:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction (the press and bounce, `sfx_correct_feedback`, confetti, `sfx_confetti_std`). The trays are pictures, so the reference's green face is a green glow round the tray, held;
  - the tapping hand;
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in (page 3's rise). The room and the table are there from the start; the label bar and the trays are not;
  2. 0.9 s: `audio_G7` "यहाँ 4 गुणा 3 दिया गया है। इसके लिए सही चित्र चुनिए।":
     - the label bar pops in on "यहाँ" (0.28 s into the line), then its 4, × and 3 come in as they are said (0.84 / 1.29 / 1.70 s);
     - the title is written in word by word with the rest of the line: "दिए गए गुणा" on "दिया गया है" (1.96 / 2.21 / 2.47 s), "के लिए सही चित्र चुनिए" on "इसके लिए सही चित्र चुनिए" (3.31 … 4.74 s);
  3. 0.4 s after the line: page 1's slide sound (`sfx_whoosh`, the girl's view to the four pots, at page 1's level). The three trays slide up together from below the stage into their places, fading in as they come over its foot. The slide takes 1.1 s and is at its fastest 330 ms in, where the sound is loudest, then settles softly. Taps are taken 0.3 s after the trays land.
  - Measured in headless Chrome from the page opening: the title bar at 0.33 s, the line at 1.24 s, the label bar at 1.53 s, 4 / × / 3 at 2.10 / 2.55 / 2.95 s, the title's words from 3.21 s (दिए) to 6.00 s (चुनिए), the sound at 7.12 s and the slide from 7.13 s to 8.23 s, taps from 8.53 s.
- **The answers** follow slide 10's Recommendations. The voice lines were matched by their words: `audio_G7 2` is the praise, `audio_G7 3` WA1, `audio_G7 4` WA2 and `audio_G7 5` WA3 (the reverse of the order in which they were listed, as on pages 3–8).
  - **Correct (4 × 3, the middle tray):** the right reaction and the bird celebrates. Then `audio_G7 2` "शाबाश! 4 गुणा 3 का मतलब है, 4 बार 3। इस चित्र में 4 टोकरियाँ हैं और हर टोकरी में 3 सेब हैं।":
    - the label's 4 and 3 glow as they are said, twice ("4 गुणा 3", "4 बार 3");
    - on "4 टोकरियाँ" the four plates glow one by one (slide 10: "Highlight all four baskets sequentially");
    - on "3 सेब हैं" the apples glow, each plate's first apple together, then its second, then its third ("followed by the three apples in each basket");
    - G1b opens 1.7 s after the line.
  - **WA1 (4 × 4 or 2 × 5):** the wrong reaction and the bird's try-again clip, then `audio_G7 3` "कौन-सी संख्या कितनी बार जोड़नी है?" (slide 10 gives only the wiggle and the sound).
  - **WA2:** the same reaction, then `audio_G7 4` "4 गुणा 3 का मतलब है, 4 बार 3। यानी, हमें 3 के 4 बराबर समूह चाहिए।":
    - the label's 4 and 3 glow as they are said, twice ("Highlight 4 and 3 in the multiplication expression in sync with the VO");
    - on "3 के 4 बराबर समूह" the tapped tray's apples glow (each plate's first apple together, then its second …), then its plates one by one, so the child can see its groups are not 4 groups of 3 ("Highlight the baskets and apples in the selected incorrect option").
  - **WA3:** the same reaction and the bird's hint clip, then `audio_G7 5` "हमें 3 के 4 बराबर समूह चाहिए। यानी, 4 टोकरियाँ और हर टोकरी में 3 सेब।":
    - the label's 3 and 4 glow as they are said;
    - on "4 टोकरियाँ" 4 × 3's four plates glow one by one;
    - on "हर टोकरी में 3 सेब" the other two trays grey out and stop taking taps, its apples glow (first, second, third in each plate), and the reference's hand taps on 4 × 3 until the child taps it;
    - that tap gets the right reaction without the praise line (as in the reference and on page 8), and G1b opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the reference's hand nudges towards the trays. It taps once on each tray in turn, gliding from one to the next and back, and the instruction is said again (`audio_G7`). The hand stays until a tray is tapped (the reference's way). After another 12 s of stillness the instruction comes again. After the 3rd wrong the hand stays on 4 × 3.
  - **The speaker** replays the page's current line (the instruction, or the last wrong answer's line) with its highlights.
- **The highlight:** a soft glow with a slight pop that settles, then lets go:
  - a plate 1.06×, then 1.04×, from its middle, in page 3's white-gold glow;
  - an apple 1.14×, then 1.09×, in a warmer gold glow (the white-gold glow does not show on the cream plates);
  - the label's 4 and 3 1.16×, then 1.1×, turning orange (page 3's word highlight, a little gentler for the 75 px numbers);
  - the right tray: a green glow round it, held to the end.
  - There are no rings, outlines or arrows.
- **Analytics:** as pages 3–8: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the idle hand), `story_question_first_try` and `slide_completed`. Right first time is recorded in the results.
- **Card:** G1a is now `type: "G1A_TRAYS"` (still guided; EIS `iconic`, as the picture pages), with the prompt, the label 4 × 3, the three trays and the five voice lines. It sends `story_question_first_try` instead of `count_oto_complete`. G1a was the lesson's only counting page, so no page sends `count_tap` or `count_oto_complete` any more; both were removed from `signals_expected`, so the end-of-lesson check still passes (as `make_set_add` and `make_set_correct` were when T1 changed).
- **Choices made without asking (please check):**
  - the old G1a, tapping three strings of 5 beads to count them ("हर माला में 5 मोती हैं। मालाओं पर टैप करके गिनिए।"), is replaced by this question, as the request and slide 10 describe. It was always recorded as right (counting cannot go wrong); now right first time is recorded. G1b (fill ? × ? = 15 for the beads) is unchanged and now follows an apples question;
  - the label shows 4 × 3 (slide 10's "Display 4 × 3"), not Figma's placeholder "8 X 8", in Figma's style (capital X, smaller than the numbers);
  - the trays slide up together on the slide sound, as the request asks; slide 10 says to reveal the options one by one with the instruction;
  - the slide sound is page 1's `sfx_whoosh` at page 1's level (0.35), the sound of its change from the girl's view to the four pots;
  - the deck's टोकरियाँ (baskets) are the picture's plates;
  - the title's words are not all in the voice line ("दिए गए गुणा के लिए …" against "दिया गया है। इसके लिए …"), so "दिए गए गुणा" comes in on "दिया गया है";
  - the right tray glows green (the reference's correct colour) since it has no face to turn green;
  - WA3 greys the wrong trays on "हर टोकरी में 3 सेब", where slide 10 places it, and the hand comes after the apples;
  - the idle hand taps on each tray in turn rather than resting on one, so the nudge does not point at the answer (as on page 8). The idle replay has no highlights; the speaker's replay lights the label's 4 and 3;
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - the room is page 5's file (the same picture as Figma's), not a second copy;
  - slide 10 was read from the local copy of the review deck (`MT03A01_L03_S11_review.pptx`, the same source as pages 3–8): the Google link asks for a sign-in.
- **Noticed, not changed:**
  - the old G1a's clip (`vo_q_g1a.mp3`) and picture (`obj_mala`) stay in the asset lists, unused. No page plays `vo_total_3` now (the shared-clip note below is from before T1 and G1a changed);
  - the counting module (COUNT_TAP) is still in `app.js`, unused.
- **Files:**
  - `assets/g1a/`: the table (the Figma layer as WebP, 2172×724), the three trays (half size, 768×512), and the 10 plate and 38 apple cut-outs from them (52 files);
  - `assets/Audio/vo_g1a_s01.wav` … `vo_g1a_s05.wav`: `audio_G7`, `audio_G7 2` … `audio_G7 5`, unchanged;
  - `app.js`: the `G1P` module (`[G1a trays]`) and `G1P_SFX` (the slide sound's bytes, for opening from disk); `SlideModules.G1A_TRAYS`; `mountSlideNow` (`g1p-stage` / `g1p-page`); `XAPI_ANSWERABLE`; 57 `ASSET_SIZES` entries;
  - `style.css`: the `[G1a trays]` block at the end, every rule scoped to G1a (it reuses the keyframes of pages 3, 4 and 6);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: G1a (type `G1A_TRAYS`, prompt, label, trays, voice lines, art), `signals_expected`, the audio list and its texts; cache version `l3s11-20261217b`;
  - the files as they were before this change are in `_backup_2026-12-17_before_g1a_trays/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render (the label's glyphs on Figma's pixels; the trays, the table and the room matching);
  - the entrance timeline (above), each highlight within about 0.1 s of its word, and the sound's loudest moment with the slide's fastest;
  - correct first time: the praise with its highlights, then G1b, recorded as right;
  - three wrongs: each reaction, line and highlight (the 2 × 5 tray's apples and plates on WA2); taps on the greyed trays are ignored; the hand shows on 4 × 3. Then the right tap: no praise, G1b, recorded as not right first time;
  - 12 s of stillness brings the hand onto the trays, one after another, and the instruction; the hand stays through a touch elsewhere, goes on a wrong tap, and comes back after the next 12 s; the speaker replays the instruction with the label's 4 and 3 lit;
  - at 1024×768, 1280×800 and 1920×1080 the room and the table fill the bands round the stage;
  - all 23 pages open with no script errors in both HTML files, and outside G1a, `app.js`, `style.css` and the card are unchanged (compared with the backup), apart from the two signals removed from `signals_expected`.

## Page 8 (T5b) students 2026-12-17 (row 57)

- **The page (Figma 189-2):** the frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no tutorial card, header or आगे:
  - the school ground, fifteen children standing in three rows of five, a soft shadow under each, and the options 3 × 3 · 5 × 5 · 3 × 5 (cream cards on navy plates; the × is Figma's capital X, a little smaller than the numbers), all at Figma's places and sizes;
  - the title bar: Figma's pale-blue band and its circle (as on pages 4–7), the reference's bird in the circle (in place of Figma's bird), and page 3's speaker;
  - **the art is the frame's own layers**, exported through the Figma connector: the ground ("image 470", the stage's backdrop, so the bands round the stage carry it on), the boy and the girl ("image 471" … "image 485": one boy picture and one girl picture, each child its own box of it, as Figma draws them, in Figma's order) and the shadows (Figma's blurred ellipses, its own SVGs at their own sizes);
  - measured against the Figma render: the children, the options and the title sit where Figma puts them (no offset; the closest match is at 0 px).
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on pages 3–7:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction (tap, green face, `sfx_correct_feedback`, confetti, `sfx_confetti_std`);
  - the tapping hand;
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in (page 3's rise). The ground and the children are there from the start; 5 + 5 + 5 and the options are not;
  2. 0.9 s: `audio_G6` "यहाँ स्कूल में प्रार्थना के लिए बच्चे खड़े हैं।". The three rows glow one by one on "बच्चे खड़े" (2.27 / 2.51 / 2.75 s into the line), so the three rows stand out (slide 9: "three clearly distinguishable vertical rows");
  3. 0.45 s after it: `audio_G6 2` "कुल बच्चों की संख्या पता करने के लिए सही गुणा चुनिए।":
     - the title is written in word by word as each word is spoken (कुल at 0.26 s … चुनिए at 3.62 s into the line);
     - all fifteen children glow together on "कुल बच्चों", until "पता";
  4. 0.4 s after the line: `standard sfx_options_appear.wav`. The three options pop in one by one, each on one of the sound's first three pops. Taps are taken 0.8 s after the last option.
  - Measured in headless Chrome from the page opening: the title bar at 0.28 s, the first line at 1.19 s, the rows lit at 3.47 / 3.72 / 3.95 s, the second line at 5.15 s, all the children lit at 5.65 s, the title's words from 5.41 s (कुल) to 8.78 s (चुनिए), the options at 10.00 / 10.12 / 10.24 s, taps from 11.04 s.
- **The answers** follow slide 9's Recommendations. The voice lines were matched by their words: `audio_G6 3` is the praise, `audio_G6 4` WA1, `audio_G6 5` WA2 and `audio_G6 6` WA3, the reverse of the order in which they were listed (as on pages 3–7).
  - **Correct (3 × 5):** the right reaction and the bird celebrates. Then `audio_G6 3` "शाबाश! यहाँ 5 के 3 बराबर समूह हैं। इसलिए हम 5 को 3 बार जोड़ेंगे। इसे गुणा में 3 गुणा 5 लिखेंगे।":
    - on "3 बराबर समूह" the rows glow one by one as equal groups, a 5 popping in over each row as it glows, then the +s pop in between them (slide 9: "Reveal 5 below each row, followed by the addition symbols, forming 5 + 5 + 5");
    - the three 5s glow one after another on "5 को 3 बार", then both +s on "जोड़ेंगे";
    - on "3 गुणा 5" the chosen 3 × 5 moves from its option into a box below 5 + 5 + 5 and glows there;
    - G1a opens 1.7 s after the line.
  - **WA1 (3 × 3 or 5 × 5):** the wrong reaction and the bird's try-again clip, then `audio_G6 4` "हर पंक्ति में कितने बच्चे हैं?" (slide 9 gives only the wiggle and the sound).
  - **WA2:** the same reaction, then `audio_G6 5` "हर पंक्ति में बराबर बच्चे हैं। किसी एक पंक्ति में बच्चे गिनिए और देखिए, ऐसे कितने समूह हैं।": the first row's five children glow one at a time, front to back, 0.2 s apart, on "बच्चे गिनिए", then the three rows glow one after another on "ऐसे कितने समूह" (slide 9: "Highlight the five children in the first vertical row individually, followed by all three rows sequentially").
  - **WA3:** the same reaction and the bird's hint clip, then `audio_G6 6` "यहाँ 5 के 3 बराबर समूह हैं। यानी, 5 को 3 बार जोड़ेंगे। इसे गुणा में 3 गुणा 5 लिखेंगे।":
    - the rows glow one by one with their 5s, then the +s come in (5 + 5 + 5);
    - "3 बार 5" comes in below 5 + 5 + 5, each part on its word in "5 को 3 बार";
    - on "3 गुणा 5", 3 × 3 and 5 × 5 grey out and stop taking taps, and the reference's hand taps on 3 × 5 until the child taps it;
    - that tap gets the right reaction without the praise line (as in the reference). "3 बार 5" gives way to 3 × 5, which moves from its option into the box and glows, and G1a opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the reference's hand nudges towards the options. It taps once on each option in turn, gliding from one to the next and back. The instruction is said again (`audio_G6 2`, which is the instruction alone). The hand stays until an option is tapped (the reference's way). After another 12 s of stillness the instruction comes again. After the 3rd wrong the hand stays on 3 × 5.
  - **The speaker** replays the page's current line (the question, or the last wrong answer's line) with its highlights.
- **The highlight:** page 3's soft white-gold glow, a little smaller, with a slight pop that settles, then lets go:
  - a child 1.05×, then 1.03×, from the middle of its soles, so its feet stay on the ground; a row is its five children together;
  - the 5s and the +s 1.12×, then 1.08×, their signs turning orange;
  - the box with 3 × 5 1.05×, then 1.03×, held to the end.
  - There are no rings, outlines or arrows.
- **Analytics:** as pages 3–7: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the idle hand), `story_question_first_try` and `slide_completed`. Right first time is recorded in the results.
- **Choices made without asking (please check):**
  - the old T5b, a question on the diyas set out two ways ("दोनों तरीकों में कुल कितने दीये हैं?" 7 / 12 / 15), is replaced by this question, as the request and slide 9 describe. It counted in the results before, and still does;
  - 5 + 5 + 5 sits over the rows, in the sky under the title bar (each 5 over its row's middle child, the +s halfway between), not below each row as slide 9 says ("Reveal 5 below each row"). Below the rows there is no room: the front children stand 7–29 px above the options;
  - "3 बार 5" (WA3) and 3 × 5 (correct) sit in a box in 5 + 5 + 5's style, centred under the middle 5, clear of the back children's heads;
  - Figma sets the X of "3 X 3" at 60px but the X of "5 X 5" and "3 X 5" at 50px (as on pages 6 and 7). All three are 50px here, so the options match;
  - the students are there from the start, with no entrance of their own (the request names none); only the title bar rises in;
  - after the 3rd wrong, the right tap moves 3 × 5 into the box in place of "3 बार 5" (slide 9 asks only for the hand there), so the page ends on 3 × 5 either way;
  - "3 बार 5" comes in word by word with the voice, so its 5 comes first ("5 को"), then the 3, then बार;
  - the idle hand: slide 9 asks for "a hand nudge towards the options". The hand taps on each option in turn rather than resting on one, so the nudge does not point at the answer;
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - the options sound is page 3's file (the same bytes as the file sent);
  - slide 9 was read from the local copy of the review deck (`MT03A01_L03_S11_review.pptx`, the same source as pages 3–7): the Google link now asks for a sign-in.
- **Noticed, not changed:**
  - the old T5b's clips (`vo_q_t5b.mp3`, `vo_hint_t5b.mp3`, `vo_reveal_t5b.mp3`, `vo_cr_t5b.mp3`) and picture (`th_t5.png`) stay in the asset lists, unused.
- **Files:**
  - `assets/t5b/`: the ground, the boy and the girl (the Figma layers, as WebP; the children at half size, 444×888) and the seven shadow SVGs, unchanged;
  - `assets/Audio/vo_t5b_s01.wav` … `vo_t5b_s06.wav`: `audio_G6`, `audio_G6 2`, `audio_G6 3` … `audio_G6 6`, unchanged;
  - `app.js`: the `T5S` module (`[T5b students]`); `SlideModules.T5B_STUDENTS`; `mountSlideNow` (`t5s-stage` / `t5s-page`); `XAPI_ANSWERABLE`; 16 `ASSET_SIZES` entries;
  - `style.css`: the `[T5b students]` block at the end, every rule scoped to T5b (it reuses the keyframes of pages 3, 4 and 6);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: T5b (type `T5B_STUDENTS`, prompt, equation, options, voice lines, art), the audio list and its texts; cache version `l3s11-20261217a`;
  - the files as they were before this change are in `_backup_2026-12-17_before_t5b_students/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render (no offset in the children, the options or the title);
  - the entrance timeline (above), with each highlight within about 40 ms of its word;
  - correct first time: the praise with its highlights, 5 + 5 + 5, 3 × 5 into its box, then G1a, recorded as right;
  - three wrongs: each reaction, line and highlight; the first row's children one at a time; "3 बार 5" word by word; taps on the greyed options are ignored; the hand shows on 3 × 5. Then the right tap: no praise, 3 × 5 in place of "3 बार 5", G1a, recorded as not right first time;
  - 12 s of stillness brings the hand onto the options, one after another, and the instruction; the hand stays through a touch elsewhere, goes on a wrong tap, and comes back after the next 12 s; the speaker replays the question with its highlights;
  - at 1024×768, 1280×800 and 1920×1080 the ground fills the bands round the stage;
  - all 23 pages open with no script errors in both HTML files, and outside T5b, `app.js`, `style.css` and the card are unchanged (compared with the backup).

## Page 7 (T5a) malas 2026-12-16 (row 56)

- **The page (Figma 180-5):** the frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no tutorial card, header or आगे:
  - the room, the rod, three garlands of eight marigolds hanging from it and the options 3 + 8 · 8 × 8 · 3 × 8 (cream cards on navy plates; the × is Figma's capital X, a little smaller than the numbers), all at Figma's places and sizes;
  - the title bar: Figma's pale-blue band and its circle (as on pages 4–6), the reference's bird in the circle (in place of Figma's bird), and page 3's speaker;
  - **the art is the frame's own layers**, exported through the Figma connector: the room ("image 464"), the rod ("image 466", in front of the garlands' strings) and the garland ("image 467" / "image 468" / "image 469", one picture used three times). Each flower is cut out of the garland picture, out to its petals' own edge, so a lit flower does not glow along its string, and laid exactly over it. The cut-outs show only while a flower glows, so the garlands at rest are exactly Figma's picture;
  - measured against the Figma render: the title, the garlands, the rod and the options sit within 1 px. Figma places the room 1 px in from the left; the page fills that 1 px column with the room's own edge, so the bands round the stage show no seam.
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on pages 3–6:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction (tap, green face, `sfx_correct_feedback`, confetti, `sfx_confetti_std`);
  - the tapping hand;
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in (page 3's rise). The room and the rod are there from the start; the garlands, 8 + 8 + 8 and the options are not;
  2. 0.2 s, 0.32 s and 0.44 s: the garlands are hung on the rod, left to right. This is the request's hanging animation, played once, when the page first appears:
     - each fades in just under the rod and drops onto its hooks (0.26 s);
     - its strings take its weight: a slight stretch from the top (3%) and back;
     - it sways a little to rest (1.8°, 1.1°, 0.45°), 1 s in all;
     - both strings stay on the rod throughout, and nothing of a garland shows above the rod;
  3. 1.35 s: `audio_G5` "यहाँ 3 मालाएँ हैं।". The garlands glow one by one on "3 मालाएँ";
  4. 0.45 s after it: `audio_G5 2` "हर माला में 8 फूल हैं। कुल फूलों की संख्या पता करने के लिए सही गुणा चुनिए।":
     - the garlands glow one by one on "हर माला में";
     - on "8 फूल" a glow runs along the flowers of all three garlands, one flower after another, 50 ms apart: down each garland's left side, across its foot and up its right side (slide 8: "Highlight the malas and flowers in sync with the VO");
     - the title is written in word by word as each word is spoken (कुल at 3.07 s … चुनिए at 6.42 s into the line);
     - all 24 flowers glow together on "कुल फूलों";
  5. 0.4 s after the line: `standard sfx_options_appear.wav`. The three options pop in one by one, each on one of the sound's first three pops. Taps are taken 0.8 s after the last option.
  - Measured in headless Chrome from the page opening: the garlands hung at 0.50 / 0.62 / 0.74 s, the first line at 1.66 s, the garlands lit at 2.64 / 2.91 / 3.19 s, the second line at 4.57 s, the title's words from 7.64 s (कुल) to 10.99 s (चुनिए), the options at 12.17 / 12.29 / 12.41 s, taps from 13.2 s.
- **The answers** follow slide 8's Recommendations. The voice lines were matched by their words: `audio_G5 3` is the praise, `audio_G5 4` WA1, `audio_G5 5` WA2 and `audio_G5 6` WA3, the reverse of the order in which they were listed (as on pages 3–6).
  - **Correct (3 × 8):** the right reaction and the bird celebrates. Then `audio_G5 3` "शाबाश! यहाँ 8 के 3 बराबर समूह हैं। इसलिए हम 8 को 3 बार जोड़ेंगे। इसे गुणा में 3 गुणा 8 लिखेंगे।":
    - on "3 बराबर समूह" the garlands glow one by one, an 8 popping in inside each garland's loop as it glows, then the +s pop in between them (slide 8: "Reveal 8 below each mala, followed by the addition symbols, forming 8 + 8 + 8");
    - the three 8s glow one after another on "8 को 3 बार", then both +s on "जोड़ेंगे";
    - on "3 गुणा 8" the chosen 3 × 8 moves from its option into a box below 8 + 8 + 8 and glows there;
    - T5b opens 1.7 s after the line.
  - **WA1 (3 + 8 or 8 × 8):** the wrong reaction and the bird's try-again clip, then `audio_G5 4` "कौन-सी संख्या कितनी बार जोड़नी है?" (slide 8 gives only the wiggle and the sound).
  - **WA2:** the same reaction, then `audio_G5 5` "हर माला में 8-8 फूल हैं। देखिए, 8 फूलों के ऐसे कितने बराबर समूह हैं?": the glow runs along the first garland's eight flowers on "8-8 फूल", then the three garlands glow one after another on "कितने बराबर समूह" (slide 8: "Highlight the eight flowers in the first mala, followed by all three malas sequentially").
  - **WA3:** the same reaction and the bird's hint clip, then `audio_G5 6` "यहाँ 8 के 3 बराबर समूह हैं। यानी, 8 को 3 बार जोड़ेंगे। इसे गुणा में 3 गुणा 8 लिखेंगे।":
    - the garlands glow one by one with their 8s, then the +s come in (8 + 8 + 8);
    - "3 बार 8" comes in below 8 + 8 + 8, each part on its word in "8 को 3 बार";
    - on "3 गुणा 8", 3 + 8 and 8 × 8 grey out and stop taking taps, and the reference's hand taps on 3 × 8 until the child taps it;
    - that tap gets the right reaction without the praise line (as in the reference). "3 बार 8" gives way to 3 × 8, which moves from its option into the box and glows, and T5b opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the reference's hand nudges towards the options. It taps once on each option in turn, gliding from one to the next and back. The instruction is said again (its sentence of `audio_G5 2`). The hand stays until an option is tapped (the reference's way). After another 12 s of stillness the instruction comes again. After the 3rd wrong the hand stays on 3 × 8.
  - **The speaker** replays the page's current line (the question, or the last wrong answer's line) with its highlights.
- **The highlight:** page 3's soft white-gold glow with a slight pop that settles, then lets go:
  - garlands 1.06×, then 1.04×, from the point they hang from;
  - flowers 1.1×, then 1.06×, from their middles (page 6's eggs);
  - the 8s and the +s 1.12×, then 1.08×, their signs turning orange;
  - the box with 3 × 8 1.05×, then 1.03×, held to the end.
  - There are no rings, outlines or arrows.
- **Analytics:** as pages 3–6: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the idle hand), `story_question_first_try` and `slide_completed`. Right first time is recorded in the results.
- **Choices made without asking (please check):**
  - the old T5a, a picture of diyas set out two ways ("दीये सजाने के दो तरीके": 4 rows of 3, then 3 rows of 4), is replaced by this question, as the request and slide 8 describe. T5a now asks a question, so it counts in the results as T3a–T4 do;
  - the hanging animation: the request asks for "a quick, smooth and perfect hanging animation" and no more. Each garland drops onto its hooks, its strings take its weight and it sways to rest, in 1 s, the three 0.12 s apart. The sway is a lean from the rod rather than a turn, so both strings stay on their hooks;
  - 8 + 8 + 8 sits inside the garlands' loops (each 8 in its garland's loop, the +s between the garlands), not below the garlands as slide 8 says ("Reveal 8 below each mala"). Below them there are only 146 px before the options, too little for 8 + 8 + 8 and the box under it: "3 बार 8" would have sat on the skirting, right against the options;
  - "3 बार 8" (WA3) and 3 × 8 (correct) sit in a box in 8 + 8 + 8's style, centred under the middle garland, 14 px below the garlands;
  - after the 3rd wrong, the right tap moves 3 × 8 into the box in place of "3 बार 8" (slide 8 asks only for the hand there), so the page ends on 3 × 8 either way;
  - "3 बार 8" comes in word by word with the voice, so its 8 comes first ("8 को"), then the 3, then बार;
  - the idle hand: slide 8 asks for "a hand nudge towards the options". The hand taps on each option in turn rather than resting on one, so the nudge does not point at the answer;
  - the idle line is the instruction cut from `audio_G5 2` (2.80 s to the end, faded in and out over 10 ms), because the whole line starts with "हर माला में 8 फूल हैं।";
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - the options sound is page 3's file (the same bytes as the file sent).
- **Noticed, not changed:**
  - T5b still asks "दोनों तरीकों में कुल कितने दीये हैं?" ("both ways" were the old T5a's two ways of setting out the diyas). Its own picture shows both ways (4 × 3 and 3 × 4), so it can still be answered, but it now follows the garlands rather than the diyas; (Superseded: since row 57, T5b is the Figma frame 189-2, a question on fifteen children in three rows.)
  - the old T5a's clip (`vo_t5a.mp3`) and picture (`sc_t5.png`) stay in the asset lists, unused.
- **Files:**
  - `assets/t5/`: the room, the rod and the garland (the Figma layers, as WebP; the rod and the garland cropped to their own pixels), and the eight flower cut-outs (cut from the garland picture);
  - `assets/Audio/vo_t5a_s01.wav` … `vo_t5a_s06.wav`: `audio_G5`, `audio_G5 2`, `audio_G5 3` … `audio_G5 6`, unchanged; `vo_t5a_s02_ask.wav`: the instruction cut (above);
  - `app.js`: the `T5M` module (`[T5a malas]`); `SlideModules.T5A_MALAS`; `mountSlideNow` (`t5m-stage` / `t5m-page`); `XAPI_ANSWERABLE`; 18 `ASSET_SIZES` entries;
  - `style.css`: the `[T5a malas]` block at the end, every rule scoped to T5a (it reuses the keyframes of pages 3, 4 and 6);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: T5a (type `T5A_MALAS`, prompt, equation, options, voice lines, art), the audio list and its texts; cache version `l3s11-20261216g`;
  - the files as they were before this change are in `_backup_2026-12-16_before_t5a_malas/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render (text and edges within 1 px);
  - each flower cut-out shown flat over the garland picture: no offset beyond Chrome's rounding of each picture to the pixel (under 0.5 px);
  - the hanging, frame by frame: both strings stay on the rod, and nothing shows above it;
  - the entrance timeline (above), with each highlight within about 40 ms of its word;
  - correct first time: the praise with its highlights, 8 + 8 + 8, 3 × 8 into its box, then T5b, recorded as right;
  - three wrongs: each reaction, line and highlight; "3 बार 8" word by word; taps on the greyed options are ignored; the hand shows on 3 × 8. Then the right tap: no praise, 3 × 8 in place of "3 बार 8", T5b, recorded as not right first time;
  - 12 s of stillness brings the hand onto the options, one after another, and the instruction; the hand stays through a touch elsewhere, goes on a wrong tap, and comes back after the next 12 s; the speaker replays the question with its highlights;
  - at 1024×768, 1280×800 and 1920×1080 the room fills the bands round the stage;
  - all 23 pages open with no script errors in both HTML files, and outside T5a, `app.js`, `style.css` and the card are unchanged (compared with the backup).

## Page 6 (T4) eggs 2026-12-16 (row 55)

- **The page (Figma 172-3978):** the frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no tutorial card, header or आगे:
  - the room, the table with its soft shadow on the floor, two trays of eight eggs, 8 + 8 below them (white boxes with Figma's lavender edge, the + in a smaller box) and the options 2 + 8 · 8 × 8 · 2 × 8 (pale cards on lavender plates; the × is Figma's capital X, a little smaller than the numbers), all at Figma's places and sizes;
  - the title bar: Figma's pale-blue band and its circle with one shared shadow, the reference's bird in the circle (in place of Figma's bird), and page 3's speaker;
  - **the art is the frame's own layers**, exported through the Figma connector: the room ("image 461") and the tray ("image 462" / "image 463", one picture used twice). The table ("image 455") is the same picture as page 5's table, so page 5's file is used. Each egg is cut out of the tray picture and laid exactly over it, and so are the parts of the tray in front of each row of eggs. A lit egg pops up from where it sits and stays behind the eggs and tray wall in front of it. The cut-outs show only while an egg glows, so the trays at rest are exactly Figma's picture;
  - measured against the Figma render: the title, 8 + 8, its boxes and the options sit within 1 px. Figma draws the boxes' 2 px edge outside the box, and so does the page.
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on pages 3–5:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction (tap, green face, `sfx_correct_feedback`, confetti, `sfx_confetti_std`);
  - the tapping hand;
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in (page 3's rise). The room, the table and the two trays are there from the start; 8 + 8 and the options are not;
  2. 0.9 s: `audio_G4` "यहाँ अंडों की 2 ट्रे हैं।". All sixteen eggs glow on "अंडों", then the trays glow one by one on "2 ट्रे";
  3. 0.45 s after it: `audio_G4 2 (1)` "हर ट्रे में 8 अंडे हैं। कुल अंडों की संख्या पता करने के लिए सही गुणा चुनिए।":
     - the trays glow one by one on "हर ट्रे में";
     - on "8 अंडे हैं" the first tray's eggs glow and its 8 pops in below it, then the second tray's, then the + pops in between them (slide 7: "Reveal 8 below each tray, followed by the addition symbol between the two numbers, forming 8 + 8");
     - the title is written in word by word as each word is spoken (कुल at 2.81 s … चुनिए at 5.64 s into the line);
     - all the eggs glow again on "कुल अंडों";
  4. 0.4 s after the line: `standard sfx_options_appear.wav`. The three options pop in one by one, each on one of the sound's first three pops. Taps are taken 0.8 s after the last option.
  - Measured in headless Chrome from the page opening: the first line at 1.21 s, the trays at 2.88 / 3.14 s, the 8s at 5.85 / 6.11 s and the + at 6.41 s, the options at 11.26 / 11.38 / 11.50 s, taps from 12.3 s.
- **The answers** follow slide 7's Recommendations. The voice lines were matched by their words: `audio_G4 3` is the praise, `audio_G4 4` WA1, `audio_G4 5` WA2 and `audio_G4 6` WA3, the reverse of the order in which they were listed (as on pages 3–5).
  - **Correct (2 × 8):** the right reaction and the bird celebrates. Then `audio_G4 3` "शाबाश! यहाँ 8 के 2 बराबर समूह हैं। हमने 8 को 2 बार जोड़ा है। इसे गुणा में 2 गुणा 8 लिखते हैं।":
    - the trays glow one by one on "2 बराबर समूह";
    - the two 8s of 8 + 8 glow one after the other on "8 को 2 बार";
    - on "2 गुणा 8" the chosen 2 × 8 moves from its option into a box below 8 + 8, landing on "8", and glows there;
    - T5a opens 1.7 s after the line.
  - **WA1 (2 + 8 or 8 × 8):** the wrong reaction and the bird's try-again clip, then `audio_G4 4` "8 को कितनी बार जोड़ा गया है?" (slide 7 gives only the wiggle and the sound).
  - **WA2:** the same reaction, then `audio_G4 5` "यहाँ 8 के 2 बराबर समूह हैं। 8 को 2 बार जोड़ने को गुणा में कैसे लिखेंगे?": both trays glow one after the other on "2 बराबर समूह", then both 8s on "8 को 2 बार जोड़ने".
  - **WA3:** the same reaction and the bird's hint clip, then `audio_G4 6` "यहाँ 8 के 2 बराबर समूह हैं। यानी, 8 को 2 बार जोड़ेंगे। इसे गुणा में 2 गुणा 8 लिखेंगे।":
    - the trays glow one by one, then 8, + and 8 in turn;
    - "2 बार 8" comes in below 8 + 8, each part on its word in "8 को 2 बार";
    - on "2 गुणा 8", 2 + 8 and 8 × 8 grey out and stop taking taps, and the reference's hand taps on 2 × 8 until the child taps it;
    - that tap gets the right reaction without the praise line (as in the reference). "2 बार 8" gives way to 2 × 8, which moves from its option into the box and glows, and T5a opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the reference's hand nudges towards the options. It taps once on each option in turn, gliding from one to the next and back. The instruction is said again (its sentence of `audio_G4 2 (1)`). The hand stays until an option is tapped (the reference's way). After another 12 s of stillness the instruction comes again. After the 3rd wrong the hand stays on 2 × 8.
  - **The speaker** replays the page's current line (the question, or the last wrong answer's line) with its highlights.
- **The highlight:** page 3's soft white-gold glow with a slight pop that settles, then lets go:
  - trays 1.06×, then 1.04×;
  - eggs 1.1×, then 1.06×;
  - the 8s and the + 1.12×, then 1.08×, their signs turning orange;
  - the box with 2 × 8 1.05×, then 1.03×, held to the end.
  - There are no rings, outlines or arrows.
- **Analytics:** as pages 3–5: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the idle hand), `story_question_first_try` and `slide_completed`. Right first time is recorded in the results, as it was for the old T4.
- **Choices made without asking (please check):**
  - the old T4, a two-picture question ("किस चित्र में सभी गमलों में बराबर बीज हैं?", "4 + 3" / "3 + 3 + 3 + 3"), is replaced by this question, as the request and slide 7 describe;
  - the idle hand: slide 7 asks for "a hand nudge towards the options". The hand taps on each option in turn rather than resting on one, so the nudge does not point at the answer;
  - "2 बार 8" (WA3) and 2 × 8 (correct) sit in a box in 8 + 8's style, 12 px below them and centred under the +. The box covers part of the table's front edge;
  - after the 3rd wrong, the right tap moves 2 × 8 into the box in place of "2 बार 8" (slide 7 asks only for the hand there), so the page ends on 2 × 8 either way;
  - "2 बार 8" comes in word by word with the voice, so its 8 comes first ("8 को"), then the 2, then बार;
  - the idle line is the instruction cut from `audio_G4 2 (1)` (2.66 s to the end, faded in over 5 ms and out over 20 ms), because the whole line starts with "हर ट्रे में 8 अंडे हैं।";
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - the options sound is page 3's file (the same bytes as the file sent), and the table is page 5's file (the same picture as Figma's).
- **Noticed, not changed:** the old T4's clips (`vo_q_t4`, `vo_try_t4`, `vo_cr_t4`) and pictures (`opt_t4_uneq.png`, `opt_t4_eq.png`) stay in the asset lists, unused.
- **Files:**
  - `assets/t4/`: the room and the tray (the Figma layers, as WebP), the eight egg cut-outs and the two in-front layers (cut from the tray picture);
  - `assets/Audio/vo_t4_s01.wav` … `vo_t4_s06.wav`: `audio_G4`, `audio_G4 2 (1)`, `audio_G4 3` … `audio_G4 6`, unchanged; `vo_t4_s02_ask.wav`: the instruction cut (above);
  - `app.js`: the `T4E` module (`[T4 eggs]`); `SlideModules.T4_EGGS`; `mountSlideNow` (`t4e-stage` / `t4e-page`); `XAPI_ANSWERABLE`; 19 `ASSET_SIZES` entries;
  - `style.css`: the `[T4 eggs]` block at the end, every rule scoped to T4 (it reuses the keyframes of pages 3 and 4);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: T4 (type `T4_EGGS`, prompt, equation, options, voice lines, art), the audio list and its texts; cache version `l3s11-20261216f`;
  - the files as they were before this change are in `_backup_2026-12-16_before_t4_eggs/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render (text and edges within 1 px);
  - the trays at rest against the tray picture alone: no pixel differs, at 1× and 2×;
  - the entrance timeline (above), with each highlight within about 50 ms of its word;
  - correct first time: the praise with its highlights, 2 × 8 into its box, then T5a, recorded as right;
  - three wrongs: each reaction, line and highlight; "2 बार 8" word by word; taps on the greyed options are ignored; the hand shows on 2 × 8. Then the right tap: no praise, 2 × 8 in place of "2 बार 8", T5a, recorded as not right first time;
  - 12 s of stillness brings the hand onto the options, one after another, and the instruction; the hand stays through a touch elsewhere, goes on a wrong tap, and comes back after the next 12 s; the speaker replays the question with its highlights;
  - at 1024×768 and 1280×800 the room fills the bands round the stage;
  - all 23 pages open with no script errors in both HTML files, and outside T4, `app.js`, `style.css` and the card are unchanged (compared with the backup).

## Page 5 (T3c) samosas 2026-12-16 (row 54)

- **The page (Figma 167-3750):** the frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no tutorial card, header or आगे:
  - the room, the table with its soft shadow on the floor, five plates (three at the back, two in front), each with two samosas and a bowl of green chutney, the label bar "5 बार [ ] = 10" (5 and 10 in olive, बार in navy, = in orange, the blank with a dashed olive edge) and the options 5 · 3 · 2, all at Figma's places and sizes;
  - the title bar: Figma's pale-blue band and its circle with one shared shadow, the reference's bird in the circle (in place of Figma's "Happy"), and page 3's speaker;
  - **the art is the frame's own layers**, exported through the Figma connector: the room ("image 456"), the table ("image 455") and the plate ("image 454", used five times). Each samosa and the bowl are cut out of the plate picture and laid exactly over it. A lit samosa pops up from where it stands, and the back one stays behind the front one and the bowl. The back samosa's cut-out shows only while it glows, so the plates at rest are exactly Figma's picture;
  - measured against the Figma render: the title, the label bar's text, the blank, the label bar and the options sit within 1 px.
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on pages 3 and 4:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction (tap, green face, `sfx_correct_feedback`, confetti, `sfx_confetti_std`);
  - the tapping hand;
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in, then 0.1 s later the empty label bar (page 3's rise);
  2. 0.38 s: the five plates land together from 20 px above with the pots' landing (page 3's trays), and their shadows darken in. The clatter of `freesound_community-plate-slide-over-table-84487.mp3` is heard as they touch down; it is scheduled on the audio clock against the touchdown frame;
  3. 1.55 s: `audio_G3 1` "यहाँ 5 प्लेटें हैं। हर प्लेट में 2 समोसे हैं।". The plates glow one by one on "5 प्लेटें हैं", one by one again on "हर प्लेट में", then each plate's two samosas glow one after the other on "2 समोसे";
  4. 0.45 s after it: `audio_G3 2` "कुल समोसे पता करने के लिए किस संख्या को 5 बार जोड़ेंगे? सही संख्या चुनिए।":
     - all ten samosas glow on "कुल समोसे";
     - the title is written in word by word as each word is spoken (कुल at 0.28 s … जोड़ेंगे at 3.67 s into the line);
     - the label bar's parts come in with the words they stand for: "= 10" on "कुल समोसे", the blank on "किस संख्या", "5" on "5", "बार" on "बार";
     - the blank pulses from "जोड़ेंगे?" until the options are out (slide 6: "Pulsate the blank");
  5. 0.4 s after the line: `standard sfx_options_appear.wav`. The three options pop in one by one, each on one of the sound's first three pops. Taps are taken 0.8 s after the last option.
  - Measured in headless Chrome from the page opening: plates in at 0.68 s, the clatter at the touchdown (1.07 s), the first line at 1.86 s, the options at 13.16 / 13.29 / 13.40 s, taps from 14.2 s.
- **The answers** follow slide 6's Recommendations. The voice lines were matched by their words: `audio_G3 3` is the praise, `audio_G3 4` WA1, `audio_G3 5` WA2 and `audio_G3 6` WA3, the reverse of the order in which they were listed (as on pages 3 and 4).
  - **Correct (2):** the right reaction and the bird celebrates. Then `audio_G3 3` "शाबाश! यहाँ 2 के 5 बराबर समूह हैं। इसलिए हम 2 को 5 बार जोड़ेंगे।":
    - the plates glow one by one on "5 बराबर समूह", a 2 popping in under each as it glows, then the four + signs (2 + 2 + 2 + 2 + 2);
    - the five 2s glow orange on "2" (of "2 को");
    - from "को" the chosen 2 flies from its option into the blank, landing on "5 बार";
    - "5 बार 2 = 10" glows, and T4 opens 1.7 s after the line.
  - **WA1 (5 or 3):** the wrong reaction and the bird's try-again clip, then `audio_G3 4` "हर प्लेट में कितने समोसे हैं?" (slide 6 gives only the wiggle and the sound).
  - **WA2:** the same reaction, then `audio_G3 5` "हर समूह में बराबर समोसे हैं। किसी एक समूह के समोसे गिनिए।": all five plates glow on "हर समूह में बराबर समोसे हैं", then the first plate on "एक समूह", and its two samosas one after the other on "समोसे गिनिए".
  - **WA3:** the same reaction and the bird's hint clip, then `audio_G3 6` "यहाँ 2 के 5 बराबर समूह हैं। इसलिए हम 2 को 5 बार जोड़ेंगे।":
    - the plates glow one by one with their 2s, then the + signs come in;
    - on "2 को 5 बार जोड़ेंगे", 5 and 3 grey out and stop taking taps, and the reference's hand taps on 2 until the child taps it;
    - that tap gets the right reaction without the praise line (as in the reference); the 2 flies into the blank, "5 बार 2 = 10" glows, and T4 opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the reference's hand taps on the blank and the instruction is said again (all of `audio_G3 2`). The hand stays until an option is tapped (the reference's way). After another 12 s of stillness the instruction comes again. After the 3rd wrong the hand stays on 2.
  - **The speaker** replays the page's current line (the question, or the last wrong answer's line) with its highlights.
- **The highlight:** page 3's soft white-gold glow with a slight pop that settles, then lets go:
  - plates 1.06×, then 1.04×;
  - samosas 1.1×, then 1.06×;
  - the label bar 1.05×, then 1.03×;
  - the 2s turn orange;
  - the blank's pulse is a gentle swell with the same glow every 1.1 s.
  - There are no rings, outlines or arrows.
- **Analytics:** as pages 3 and 4: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the idle hand), `story_question_first_try` and `slide_completed`. The old T3c recorded nothing; right first time is now recorded in the results.
- **Choices made without asking (please check):**
  - the old T3c, a narrated scene ("जोड़ से गुणा": "… 3 को 4 बार जोड़ने को 4 गुणा 3 लिखते हैं। 4 गुणा 3 बराबर 12 …"), is replaced by this question, as the request and slide 6 describe. Multiplication is still named before the guided part, on T1, T2 and T5a;
  - 2 + 2 + 2 + 2 + 2 is shown as small round cream chips with the label bar's olive edge, one on the front rim of each plate (slide 6: "Reveal 2 below each plate"). The + signs sit between the plates of each row. The third + comes after the last plate of the back row, so the sum reads "2 + 2 + 2 +" along the back row and "2 + 2" along the front row;
  - the plate sound is 4.7 s long. Only its clatter (1.10–2.20 s of the file, faded in and out) is used, so the sound ends as the plates settle;
  - the idle line is all of `audio_G3 2`, which is itself the instruction (on page 4 the instruction had to be cut out of a longer line);
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - on the blank, the hand's fingertip taps the blank's middle; on 2 it is placed as page 3 places it;
  - the options sound is page 3's file (the same bytes as the file sent).
- **Noticed, not changed:** the old T3c's clip (`vo_t3c.mp3`) stays in the audio list, unused.
- **Files:**
  - `assets/t3c/`: the room, the table, the plate, its two samosa cut-outs and the bowl cut-out (the Figma layers, as WebP), and `sfx_t3c_plates.wav` (the plate sound's clatter, above);
  - `assets/Audio/vo_t3c_s01.wav` … `vo_t3c_s06.wav`: `audio_G3 1` … `audio_G3 6`, unchanged;
  - `app.js`: the `T3Z` module (`[T3c samosas]`); `T3Z_SFX` (the clatter's bytes, used when the page is opened from disk); `SlideModules.T3C_SAMOSAS`; `mountSlideNow` (`t3z-stage` / `t3z-page`); `XAPI_ANSWERABLE`; 13 `ASSET_SIZES` entries;
  - `style.css`: the `[T3c samosas]` block at the end, every rule scoped to T3c (it reuses the keyframes of pages 3 and 4);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: T3c (type `T3C_SAMOSAS`, prompt, equation, options, voice lines, art), the audio list and its texts; cache version `l3s11-20261216e`;
  - the files as they were before this change are in `_backup_2026-12-16_before_t3c_samosas/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render (text and edges within 1 px);
  - the entrance timeline (above), with each highlight within about 40 ms of its word;
  - correct first time: the praise with its highlights, 2 + 2 + 2 + 2 + 2, the 2 into the blank, then T4, recorded as right;
  - three wrongs: each reaction, line and highlight; taps on the greyed options are ignored; the hand shows on 2. Then the right tap: no praise, the 2 into the blank, T4, recorded as not right first time;
  - 12 s of stillness brings the hand onto the blank and the instruction; the hand stays through a touch elsewhere, goes on a wrong tap, and comes back after the next 12 s; the speaker replays the question with its highlights;
  - at 1024×768 and 1280×800 the room fills the bands round the stage;
  - all 23 pages open with no script errors, and outside T3c, `app.js`, `style.css` and the card are unchanged (compared with the backup).

## Page 4 (T3b) bangles 2026-12-16 (row 53)

- **The page (Figma 156-3453):** the frame is 1333×750, the stage's own size, so it is drawn 1:1 over the whole stage, with no tutorial card, header or आगे:
  - the room, the table with its soft shadow on the floor, three red boxes of five bangles (teal, red, blue, purple, green), the label bar "[ ] बार 5 = 15" (blank, then बार in navy, 5 = 15 in maroon, = in orange) and the options 3 · 5 · 4, all at Figma's places and sizes;
  - the title bar: Figma's pale-blue band and its circle with one shared shadow, the reference's bird in the circle (in place of Figma's "Happy"), and page 3's speaker;
  - **the art is the frame's own layers**, exported through the Figma connector (now signed in): the room ("image 450"), the table ("image 451") and the box ("image 449", used three times). Each bangle is cut out of the box picture, laid exactly over it and shown only while it glows, so the boxes at rest are exactly Figma's picture;
  - measured against the Figma render: the title, the equation, the blank, the label bar and the options sit within 1 px.
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/), as on page 3:
  - the bird's still talking head and its try-again, hint and celebrate clips;
  - the speaker icon (grey while a line plays);
  - the wrong reaction (`sfx_wrong_new`, the wiggle);
  - the right reaction (tap, green face, `sfx_correct_feedback`, confetti, `sfx_confetti_std`);
  - the tapping hand;
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in, then 0.1 s later the empty label bar (page 3's rise);
  2. 0.38 s: the three boxes land together from 20 px above with the pots' landing (page 3's trays), and their shadows darken in. The first jingle of `u_6kikvbcb6g-bangles-259574.mp3` is heard as they touch down; it is scheduled on the audio clock against the touchdown frame;
  3. 1.55 s: `audio_ G2` "यहाँ चूड़ियों के 3 डिब्बे हैं।". All 15 bangles glow on "चूड़ियों", then the boxes one by one on "3 डिब्बे हैं";
  4. 0.45 s after it: `audio_ G2 2` "हर डिब्बे में 5 चूड़ियाँ हैं। कुल चूड़ियाँ पता करने के लिए 5 को कितनी बार जोड़ेंगे? सही संख्या चुनिए।":
     - the boxes glow one by one on "हर डिब्बे में", and each box's bangles are counted 1–5 on "5 चूड़ियाँ हैं";
     - the title is written in word by word as each word is spoken (कुल at 2.81 s … जोड़ेंगे at 5.70 s into the line);
     - the label bar's parts come in with the words they stand for: "= 15" on "कुल चूड़ियाँ", "5" on "5 को", the blank on "कितनी", "बार" on "बार";
     - the blank pulses from "जोड़ेंगे?" until the options are out (slide 5: "Pulsate the blank");
  5. 0.4 s after the line: `standard sfx_options_appear.wav`. The three options pop in one by one, each on one of the sound's first three pops. Taps are taken 0.8 s after the last option.
  - Measured in headless Chrome from the page opening: boxes in at 0.68 s, the jingle at the touchdown (1.07 s), the first line at 1.86 s, the options at 13.27 / 13.39 / 13.51 s, taps from 14.3 s.
- **The answers** follow slide 5's Recommendations. The voice lines were matched by their words: `audio_ G2 3` is the praise, `audio_ G2 4` WA1, `audio_ G2 5` WA2 and `audio_ G2 6` WA3, the reverse of the order in which they were listed (as on page 3).
  - **Correct (3):** the right reaction and the bird celebrates. Then `audio_ G2 3` "शाबाश! यहाँ 5 के 3 बराबर समूह हैं। इसलिए हम 5 को 3 बार जोड़ेंगे।":
    - the boxes glow one by one on "3 बराबर समूह", a 5 popping in under each as it glows, then the two + signs (5 + 5 + 5);
    - the three 5s glow orange on "5 को";
    - on "3 बार" the chosen 3 flies from its option into the blank;
    - "3 बार 5 = 15" glows, and T3c opens 1.7 s after the line.
  - **WA1 (5 or 4):** the wrong reaction and the bird's try-again clip, then `audio_ G2 4` "डिब्बों की संख्या गिनिए।" (slide 5 gives only the wiggle and the sound).
  - **WA2:** the same reaction, then `audio_ G2 5` "हर डिब्बे में 5-5 चूड़ियाँ हैं। ध्यान से देखिए, 5 चूड़ियों के ऐसे कितने बराबर समूह हैं?": the first box's bangles are counted 1–5 on "5-5 चूड़ियाँ हैं", then the boxes glow one by one on "कितने बराबर समूह".
  - **WA3:** the same reaction and the bird's hint clip, then `audio_ G2 6` "यहाँ 5 के 3 बराबर समूह हैं। इसलिए हम 5 को 3 बार जोड़ेंगे।":
    - the boxes glow one by one with their 5s, then the + signs come in;
    - on "5 को 3 बार जोड़ेंगे", 5 and 4 grey out and stop taking taps, and the reference's hand taps on 3 until the child taps it;
    - that tap gets the right reaction without the praise line (as in the reference); the 3 flies into the blank, "3 बार 5 = 15" glows, and T3c opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the reference's hand taps on the blank and the instruction is said again ("कुल चूड़ियाँ पता करने के लिए 5 को कितनी बार जोड़ेंगे? सही संख्या चुनिए।"). The hand stays until an option is tapped (the reference's way). After another 12 s of stillness the instruction comes again. After the 3rd wrong the hand stays on 3.
  - **The speaker** replays the page's current line (the question, or the last wrong answer's line) with its highlights.
- **The highlight:** page 3's soft white-gold glow with a slight pop that settles, then lets go:
  - boxes 1.06×, then 1.04×;
  - bangles 1.14×, then 1.09×;
  - the label bar 1.05×, then 1.03×;
  - the 5s turn orange;
  - the blank's pulse is a gentle swell with the same glow every 1.1 s.
  - There are no rings, outlines or arrows.
- **Analytics:** as page 3: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `nudge_shown` (the idle hand), `story_question_first_try` and `slide_completed`. Right first time is recorded in the results.
- **Choices made without asking (please check):**
  - 5 + 5 + 5 is shown as small cream chips with the label bar's maroon edge, on the table's front edge under the boxes (slide 5: "Reveal 5 below each box"). The middle 5 sits higher because the middle box stands further back, and the + signs sit in the gaps;
  - the idle line is the instruction half of `audio_ G2 2` (from 2.70 s: "कुल चूड़ियाँ … सही संख्या चुनिए।"), cut into its own file, `vo_t3b_s02_ask.wav`. Slide 5 says "replay the instruction VO", and no separate file was sent;
  - the bangles sound is 7.8 s of jingling. Only its first jingles (0.64–1.66 s of the file, faded in and out) are used, so the sound ends as the boxes settle;
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - on the blank, the hand's fingertip taps the blank's middle; on 3 it is placed as page 3 places it;
  - the options sound is page 3's file (the same bytes as the file sent).
- **Noticed, not changed:** the old T3b's clips (`vo_q_t3b`, `vo_hint_t3b`, `vo_reveal_t3b`, `vo_cr_t3b`) stay in the audio list, unused.
- **Files:**
  - `assets/t3b/`: the room, the table, the box and its 5 bangle cut-outs (the Figma layers, as WebP), and `sfx_t3b_bangles.wav` (the bangles sound's first jingles, above);
  - `assets/Audio/vo_t3b_s01.wav` … `vo_t3b_s06.wav`: `audio_ G2`, `audio_ G2 2` … `audio_ G2 6`, unchanged; `vo_t3b_s02_ask.wav` (above);
  - `app.js`: the `T3Y` module (`[T3b bangles]`); `T3Y_SFX` (the jingle's bytes, used when the page is opened from disk); `SlideModules.T3B_BANGLES`; `mountSlideNow` (`t3y-stage` / `t3y-page`); `XAPI_ANSWERABLE`; 16 `ASSET_SIZES` entries;
  - `style.css`: the `[T3b bangles]` block at the end, every rule scoped to T3b (it reuses page 3's keyframes);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: T3b (type `T3B_BANGLES`, prompt, equation, options, voice lines, art), the audio list and its texts; cache version `l3s11-20261216c`;
  - the files as they were before this change are in `_backup_2026-12-16_before_t3b_bangles/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render (text and edges within 1 px);
  - the entrance timeline (above), with each highlight within about 40 ms of its word;
  - correct first time: the praise with its highlights, 5 + 5 + 5, the 3 into the blank, then T3c, recorded as right;
  - three wrongs: each reaction, line and highlight; taps on the greyed options are ignored; the hand shows on 3. Then the right tap: no praise, the 3 into the blank, T3c, recorded as not right first time;
  - 12 s of stillness brings the hand onto the blank and the instruction; the hand stays through a touch elsewhere, goes on a wrong tap, and comes back after the next 12 s; the speaker replays the question with its highlights;
  - at 1024×768 and 1280×800 the room fills the bands round the stage and the whole hand stays inside the stage;
  - all 23 pages open with no script errors, and outside T3b, `app.js`, `style.css` and the card are unchanged (compared with the backup).

## Page 3 (T3a) trays 2026-12-16 (row 52)

- **The page (Figma 139-3185):** the 1280×720 frame is drawn over the whole stage (scaled to its 1333×750), with no tutorial card, header or आगे:
  - the room (wall and floor), the table and three trays (blue, maroon, green) of 4 clay horses each, at Figma's places;
  - the title bar: the pale-blue band with its white border, the round bird circle and the speaker;
  - the options 4 + 4 + 4 · 3 + 4 · 3 + 3 + 3 (cream face, navy lip, Baloo 2), at Figma's places;
  - measured against the Figma render, the title's and the options' text sit within 1–2 px.
  - **The art was recreated from the Figma render.** The Figma connector is not signed in for this session, and Figma's file server refuses automated downloads, so the room, the table, the trays and the horses were cut from the frame's render. Each tray and each horse is its own picture, so it can glow and pop by itself. Once Figma is signed in (`/mcp`), the frame's own exported layers can replace them file for file.
- **Taken from the reference** (https://mt02a05l01s01-six.vercel.app/):
  - the bird in the circle: its still talking head, plus its clips for a wrong answer (try again), for the 3rd wrong (hint, with the bulb) and for the right answer (celebrate). They are the reference's files byte for byte, and each clip starts from its first frame;
  - the speaker icon (its SVG), with its sound waves; it is grey while a line plays;
  - the wrong reaction: `sfx_wrong_new` at 0.85 volume and the option's wiggle (0.64 s, then a 0.26 s settle), with 0.75 s before the voice line;
  - the right reaction: the option's tap and green face, `sfx_correct_feedback`, the confetti burst (100 pieces) and `sfx_confetti_std` 0.25 s later. The praise line starts 0.9 s after the tap, and the next page opens 1.7 s after the line;
  - the hand nudge (`nudge_hand_new.svg`, with its press, ripples and sparks on a 1.3 s beat), placed as the reference places it but 18 px higher (see the choices below);
  - no taps are taken while a line plays.
- **The flow** (times from the start of the entrance, which waits until the pictures and sounds are ready, about 0.3 s):
  1. 0 s: the empty title bar rises in (0.6 s);
  2. 0.38 s: the three trays land together from 20 px above with the pots' landing (a squash and settle, over a shorter drop), and their shadows darken in. The clink of `freesound_community-cup-on-table-91925.mp3` is heard as they touch down; it is scheduled on the audio clock against the touchdown frame;
  3. 1.55 s: `audio_G1 1` "यहाँ मिट्टी के खिलौनों की 3 ट्रे हैं।". The 12 horses glow on "खिलौनों", then the trays one by one on "3 ट्रे हैं";
  4. 0.45 s after it: `audio_G1 2` "हर ट्रे में 4 खिलौने हैं। कुल खिलौनों की संख्या पता करने के लिए सही जोड़ चुनिए।". The trays glow one by one on "हर ट्रे में", and each tray's horses are counted 1–4 on "4 खिलौने हैं". The title is written in word by word as each word is spoken (कुल at 2.45 s … चुनिए at 5.53 s into the line);
  5. 0.4 s after the line: `standard sfx_options_appear.wav`. The three options pop in one by one, each on one of the sound's first three pops (8, 128 and 248 ms into it). Taps are taken 0.8 s after the last option.
  - Measured in headless Chrome from the page opening: trays in at 0.70 s, the clink at the touchdown (1.08 s), the first line at 1.87 s, the options at 12.16 / 12.28 / 12.40 s, taps from 13.2 s.
- **The answers** follow slide 4's Recommendations. The voice lines were matched by their words: `audio_G1 3` is the praise, `audio_G1 4` WA1, `audio_G1 5` WA2 and `audio_G1 6` WA3, the reverse of the order in which they were listed.
  - **Correct (4 + 4 + 4):** the right reaction (above) and the bird celebrates. Then `audio_G1 3` "शाबाश! यहाँ 4 के 3 बराबर समूह हैं। इसलिए हम 4 को 3 बार जोड़ेंगे।": the trays glow one by one on "3 बराबर समूह", then on "3 बार जोड़ेंगे" each tray glows again with its 4 in 4 + 4 + 4, which turns orange. T3b opens 1.7 s after the line.
  - **WA1:** the wrong reaction and the bird's try-again clip, then `audio_G1 4` "कौन-सी संख्या बार-बार जोड़नी है?".
  - **WA2:** the same reaction, then `audio_G1 5` "हर ट्रे में 4 खिलौने हैं। ध्यान से देखिए, 4 खिलौनों के ऐसे कितने बराबर समूह हैं?": the first tray's horses are counted 1–4 on "4 खिलौने हैं", and the trays glow one by one on "कितने बराबर समूह".
  - **WA3:** the same reaction and the bird's hint clip, then `audio_G1 6` "यहाँ 4 के 3 बराबर समूह हैं। इसलिए हम 4 को 3 बार जोड़ेंगे।": the trays glow one by one on "3 बराबर समूह". On "4 को 3 बार", 3 + 4 and 3 + 3 + 3 grey out and stop taking taps, and the reference's hand taps on 4 + 4 + 4 until the child taps it. That tap gets the right reaction without the praise line (as in the reference), and T3b opens.
  - **12 s of no touch** while the page waits for an answer (nothing playing): the options pulse, a soft swell with a warm glow every 1.1 s, until the next touch, when they finish their beat. There is no voice line (slide 4 gives none). The pulse comes again after another 12 s of stillness.
  - **The speaker** replays the page's current line (the question, or the last hint) with its highlights.
- **The highlight:** a soft white-gold glow with a slight pop that settles (trays 1.06×, then 1.04×; horses 1.18×, then 1.12×), then back; the 4s in 4 + 4 + 4 turn orange with a pop. There are no rings, outlines or arrows.
- **Analytics:** the same as the engine's other question screens: xAPI `question_answered` on every answer; `answer_wrong`, `hint_shown` (WA2), `answer_revealed` (WA3), `story_question_first_try` and `slide_completed`. Right first time is recorded in the results.
- **Choices made without asking (please check):**
  - the room, table, trays and horses were recreated from the Figma render (above);
  - after the 3rd wrong, the right tap gets no praise line, as in the reference, and the item counts as not right first time;
  - the hand sits 18 px higher on the option than the reference's place. Figma's options sit low: at the reference's place the hand's cuff ran past the foot of the stage and was cut off in a hard line on screens that are not 16:9 (4:3, 16:10). Its finger now taps the lower part of the middle 4;
  - the title's words appear one at a time as `audio_G1 2` says them (the ask: "the text in the title bar will come completely synced with the vo");
  - the inactivity nudge is the options' pulse with no voice, as slide 4 gives it, and it comes back after each 12 s of stillness;
  - T3a stays in the tutorial phase, and it moves on by itself after the answer (no आगे), as the reference's question pages do.
- **Noticed, not changed:** T3b (the next page) still asks "3 कितनी बार जोड़ा है?" about Pari's pots (3 + 3 + 3 + 3 = 12), so it no longer follows from T3a's trays (4 + 4 + 4). Moving it to the trays would be a separate change (for example "4 कितनी बार जोड़ा है?" with 3 / 4 / 12). (Now replaced: row 53 makes T3b the bangles question.) The old T3a's clips (`vo_q_t3a`, `vo_hint_t3a`, `vo_reveal_t3a`, `vo_cr_t3a`) stay in the audio list, unused.
- **Files:**
  - `assets/t3a/`: the room, the three trays and their 12 horse cut-outs, the reference's 4 bird files, and the cup and options sounds (the files sent, unchanged);
  - `assets/sfx/`: the reference's `sfx_wrong_new.ogg`, `sfx_correct_feedback.ogg` and `sfx_confetti_std.ogg` (new files; no existing sound changed);
  - `assets/Audio/vo_t3a_s01.wav` … `vo_t3a_s06.wav`: `audio_G1 1` … `audio_G1 6`, unchanged;
  - `app.js`: the `T3X` module (`[T3a trays]`); `T3X_SFX` (the two short sounds' bytes, used when the page is opened from disk); `SlideModules.T3A_TRAYS`; `mountSlideNow` (`t3x-stage` / `t3x-page`); `XAPI_ANSWERABLE`; 31 `ASSET_SIZES` entries;
  - `style.css`: the `[T3a trays]` block at the end, every rule scoped to T3a;
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: T3a (type `T3A_TRAYS`, prompt, options, voice lines, art), the audio list and its texts; cache version `l3s11-20261216b`;
  - the files as they were before this change are in `_backup_2026-12-16_before_t3a_trays/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the page against the Figma render: the trays, horses, table, band, circle, title and options in place (text within 1–2 px);
  - the entrance timeline (above), with each highlight within about 40 ms of its word;
  - correct first time: the praise with its highlights, then T3b, recorded as right;
  - three wrongs: each reaction, line and highlight; taps on the greyed options are ignored; the hand shows. Then the right tap: no praise, T3b, recorded as not right first time;
  - 12 s of stillness starts the pulse and a touch stops it; the speaker replays the question with its highlights;
  - at 1024×768 and 1280×800 the room fills the bands round the stage and the whole hand stays inside the stage;
  - T2 → the bird screen → T3a; T5b → G1a and G5b → P1 as before. All 23 pages open with no script errors, and outside T3a, `app.js`, `style.css` and the card are unchanged (compared with the backup).

## Bird screen after page 2 (T2) 2026-12-16 (row 51)

- **What the reference does:** in https://mt02a05l01s01-six.vercel.app/ (MT02A05_L01_S01), its page 1 (T1) carries `data.gate_to: "guided"`. When page 1 is done, the guided phase's bird screen plays before page 2 (T10), and the screen is not played again at the start of G1 (its `completeSlide`: `gatePhase` / `gateMoved`).
- **What changed here:**
  - page 2 (T2) carries `data.gate_to: "guided"` (`card.json` and the card in both HTML files). When T2's आगे is tapped, the bird screen plays, then T3a opens;
  - the screen is the reference's own (`app.js` `phaseBlurTransitionRef`, style `[t2-gate]`, both ported from the reference's `phaseBlurTransition` / `GATE_H04` and its `[gate-h04]` rules):
    - the frosted screen: rgba(57,55,55,.6) with a 10 px blur;
    - the bird: `peeking_talk_up.webp`, the reference's file byte for byte (it was already this lesson's file). It starts from its first frame and lifts in over 0.3 s, already up and talking;
    - the voice: the reference's `vo_pt_guided.mp3` (5.3 s, "बहुत बढ़िया! अब हम साथ मिलकर शुरू करते हैं। चलिए, साथ में करें!"), starting as the screen opens;
    - the pink headline "चलिए, साथ में करें!": 96 px #CD0FD5 with a white stroke 10/96 of its size, 271 px from the top, smaller on small screens by the reference's formula. It is written left to right over 0.9 s when the voice reaches "चलिए" (3600 ms on the line's own clock, the reference's value; "चलिए" starts at 3.62 s in the clip);
    - the screen stays at least 4 s and closes 0.2 s after the line ends (the line is 5.3 s). The bird does not sink on the way out, and there is no whoosh (the reference has neither on this screen);
  - the guided phase's screen is no longer played before G1, as in the reference, including when a page is opened from the dev list or `?slide=`.
- **Unchanged:** the start screen ("चलिए, शुरू करें!") and the screen before P1 ("अब आपकी बारी!") keep their look, voice and timing (`phaseBlurTransition`). Page 2 itself and everything else are unchanged.
- **Choices made without asking (please check):**
  - the bird screen before G1 was dropped, because the reference plays it once, at the place it is brought forward to. To have it before G1 as well, remove `gate_to` and the `gateMoved` check (it would then play only before G1), or ask for both;
  - the reference's voice file replaces the stand-in `vo_pt_guided.mp3` (same line, same file name). The old stand-in (Kalpana voice, 8.1 s, a WAV with an .mp3 name) is in the backup. Nothing else used it.
- **Files:**
  - `assets/Audio/vo_pt_guided.mp3`: the reference's recording (85,293 bytes, MP3 24 kHz mono; was 260,584);
  - `app.js`: `phaseBlurTransitionRef`, `GATE_REF`, `PHASE_GATE_TITLE_AT_REF`, `completeSlide` (`gate_to` / `gateMoved`), `cancelPhaseTransition` (also clears `pg-ref` / `pg-say`), the preload list (the screen's bird and voice with T3a), the `ASSET_SIZES` entry for the voice;
  - `style.css`: the `[t2-gate]` block at the end (rules scoped to `.phase-gate.pg-ref`);
  - `card.json`, `index.html`, `MT03A01_L03_S11.html`: T2's `gate_to`; cache version `l3s11-20261216a`;
  - the files as they were before this change are in `_backup_2026-12-16_before_t2_gate/`.
- **Checked in headless Chrome** (served over http and opened from disk):
  - the screen's computed styles (frosted screen, headline, bird) match the live reference's exactly at 1280×720, 1920×1080, 1024×768, 844×390 and 390×844 (headline font, size, line height, stroke, colour, place, width; bird size and place; blur and tint);
  - T2 → the screen → T3a: the voice starts as the screen opens, the headline comes at 3.63 s into the line (reference: 3.62–3.63 s), the screen closes 0.2 s after the line ends and T3a opens with its question;
  - T5b → G1a goes straight on with no screen; G5b → P1 still plays "अब आपकी बारी!" as before;
  - no script or console errors.

## Page 2 (T2) tailor, steady 2026-12-15 (row 50)

- **Why he seemed to move too much, wobble and stop for a moment (row 49):**
  - The sprite draws his head swaying on his neck: up to 34 px of the sprite (about 17 px on the page) from one side of his body to the other on every stride (his collar and shoulders hardly sway). In row 49 his head kept that sway, and it came in jumps as each frame came up. Twice a stride his face moved back by up to 2.4 px, then lunged forward by up to 8 px in one screen frame. That read as a short stop.
  - His whole upper body rose and fell by 14 px of the sprite (about 7 px on the page), also in jumps.
  - The walk's fit took most of the difference from the sprite's own steps off frames 5 and 6, where his feet slid back 11 px a frame and his legs leaned up to 16 px. His body looked like it went unevenly.
  - Once his head was held in place (first fix below), his face still wobbled: the sprite draws it turned a little differently on every walking frame (it turns, tilts, and the mouth and eyes shift).
- **What changed:**
  - **One head:** on the sprite sheet, his 12 walking frames (1–10, 36, 37) now all have frame 0's head, the same as his standing picture. It is set on each frame's own neck and collar and joined to them in a soft band just under his chin. On 9 and 10 (his last stride before each stop) its eyes are shut with the lids of his standing blink, so he still blinks as he stops.
  - **Head steady:** on his way his head is held at one place over his waist, so it moves forward at the same even pace as his body, on every screen frame. It is moved as one piece (his face is never bent); only his neck bends to follow, by up to 8 px of the sprite (4 px on the page).
  - **Less bobbing:** his upper body rises and falls 40% as much as the sprite's (about 3 px on the page), smoothly, not in jumps.
  - **Even strides:** every step is shortened by the same part to reach Figma's places. His feet slip back evenly, and his legs lean at most about 12 px at his soles (row 49: about 16).
  - These come in over 0.2 s as he sets off and go over 0.2 s as he stops, so his stops and the sewing look as before.
- **Unchanged:** his frame rates, timing (21.1 s for the tailor's part), stops at Figma's places, footsteps, needle ticks, thread zips, the buttons and his shadow are exactly as in row 49. So are his standing picture, the sewing frames and the rest of the page.
- **Choices made without asking (please check):**
  - the head used while he walks is his standing head (frame 0), so nothing changes as he sets off. The sprite's own walking heads are no longer used;
  - his head keeps none of the sprite's side-to-side sway; his upper body keeps 40% of its rise and fall;
  - he still blinks on the last stride before each stop (as the sprite does), with the lids of his standing blink in place of the sprite's own shut eyes;
  - at each stop he still turns his head to the button on the sprite's frame 11. That frame's head is the sprite's own, so his face changes once there, as he stops;
  - the sheet was rebuilt from the lossless sprite the same way as before (WebP quality 84). Frames that did not change differ from the previous sheet only by re-encoding noise (mean 0.6 of 255).
- **Files:**
  - `assets/t2/t2_tailor_sheet.webp`: rebuilt; frames 1–10, 36 and 37 have the one head (1,751,268 bytes, was 1,749,564);
  - `app.js`, the T2 module (`T2X`):
    - `STRIDE` (no flight flag);
    - `WAIST`, `HEADM` and `BOB` per frame, in place of `VEST` and `KP`;
    - `HM`, `NECK`, `KEEP`, `RAMP` and `EASE`;
    - `plan()`: every step fitted by the same part;
    - `track()`: his waist at one even pace, his head held over it, his rise and fall smoothed;
    - `draw()`: his head, neck, body and legs drawn as four bands;
    - `sewAll()`: redraws when any of these change;
    - `ASSET_SIZES` entry for the sheet;
  - `index.html` and `MT03A01_L03_S11.html`: cache version `l3s11-20261215g`;
  - `style.css` and `card.json` are unchanged;
  - the files as they were before this change, including the old sheet (`assets/t2/`), are in `_backup_2026-12-15_before_t2_tailor_steady/`.
- **Checked in headless Chrome** (served over http, and opened from disk):
  - page 2 runs start to end in about 88.5 s with no script or console errors, both served over http and opened from disk. All 10 lines play in order, and all 20 buttons come on;
  - his timing, the moments of all 23 footsteps, 20 needle ticks and 20 thread zips, the moments the buttons come on, his box and his legs' lean are identical to row 49's plan (only his head and upper body are drawn differently);
  - frames on his way show for 64.6–67.7 ms (median 66.7 ms); at a blazer for 82.3–84.6 ms (both runs);
  - on the page his head moves forward 1.9–3.4 px on every screen frame and never back (row 49: from 2.4 px back to 8 px forward). Mid-walk it stays at one place over his waist (within 0.01 px); its height changes by at most 1 px between screen frames (row 49: 6.3 px);
  - his face is the same picture on every walking frame. The join under his chin was looked at 4–5× enlarged on all 12 frames and in screenshots of the live page. The only mark is a 1 px tick on the right edge of his collar on a few frames, under half a screen pixel at his size;
  - each blazer's 4 buttons come on while 100% hidden behind him (checked against the new sheet's pixels);
  - the end screen is unchanged (only the pulsing आगे button differs between runs).
- **Not checked:**
  - nobody has watched it at full speed on a real screen. The checks measure where he is and look at still frames, not how it feels in motion;
  - hiding the tab and leaving the page mid-walk were not run again (that code did not change; row 49 checked them).

## Page 2 (T2) tailor, smooth 2026-12-15 (row 49)

- **Why he looked slow and laggy (row 48):**
  - Each sprite frame showed for 116.7 ms: 8.6 frames a second, the GIF's own pace.
  - His box moved only as each frame came up, by a hop of about 11 px, and stood still between hops. That kept his planted foot still, but his whole body jumped forward 8.6 times a second.
  - The sprite's steps are short (113 px a stride at this size), so at that pace he covered only about 100 px a second.
- **What changed:**
  - **Faster frames:** on his way a frame shows for 66.7 ms (4 screen frames: 15 frames a second), at a blazer for 83.3 ms (5 screen frames: 12 a second). He walks about 1.7× as fast as before, and his needle goes through a button's holes about every half second. (Since row 64, between blazers and walking off, each frame shows for 3–6 screen frames, so that his steps are even; each way takes as long as before.)
  - **Smooth movement:** he moves on every screen frame (60 or 120 a second), not only as a frame comes up. His body (the middle of his vest, measured on the sprite) is carried at one even pace: it sets off over 0.1 s, keeps one pace, and comes to rest over 0.15 s at Figma's place.
  - **Feet still planted:** on every screen frame his legs (from just under his vest down to his soles) lean slightly over the foot he stands on, so each sole stays exactly on the spot the frame puts it on the floor. The lean is at most about 4.5° (16 px at his soles) and changes smoothly. His head and arms keep the sprite's own sway.
  - **The walk's fit** is as in row 48: between blazers his standing foot slips back at most 7% of its move, and 15% on the short first walk.
  - **Shadow:** it follows his body smoothly (it no longer steps with each frame), and stays still while he sews.
  - **Buttons:** a blazer's 4 buttons still come on hidden behind him as he walks on. The moment is found from his smooth position, every 4 ms of his way: the first moment from which his body hides all four for a little while.
  - **Sounds:** unchanged. Each footstep, needle tick and thread zip is still set on its frame; their times follow the faster frames.
- **Timing now:** to the first blazer about 0.8 s (was 1.4 s); blazer to blazer 1.4 s (was 2.5 s); at each blazer 2.6 s (was 3.6 s); walking off 1.8 s. Walking, sewing and leaving take 21.1 s (was 32.2 s). Line 4 still starts about 2 s after he has gone, about 11 s sooner than in row 48. The whole page takes about 88 s (was about 97 s).
- **Choices made without asking (please check):**
  - 15 frames a second on his way and 12 at a blazer, where the GIF has 8.3. Faster would make his short steps look hurried; at the GIF's pace he looked laggy;
  - his legs lean slightly over the foot he stands on (up to about 4.5°). With only 10 walking frames a stride, this is what lets his body glide while his feet stay planted;
  - his body moves at one even pace; the sprite's frames are not evenly spaced;
  - his shadow no longer sways with his hips while he sews (in row 48 it moved by up to 5 px between frames). As his needle goes in, it is 1.7 px further right than in row 48.
- **Files:**
  - `app.js`, the T2 module (`T2X`):
    - the frame times (`WALK_MS`, `SEW_MS` in place of `FRAME_MS`);
    - his vest per frame (`VEST`), where his legs start and his soles are (`LEG_ROW`, `SOLE_ROW`), and the walk's fit (`KP`, `EASE`). `HIP` is gone: the shadow now follows his body;
    - `plan()`: each frame carries its own time and its lean;
    - `curve()` and `track()` (new): his smooth way between frames;
    - `draw()`: his legs leaning;
    - `place()`: the shadow;
    - `sewAll()`: moves him on every screen frame, and the half-frame grace adapts to 60 or 120 a second;
  - `index.html` and `MT03A01_L03_S11.html`: cache version `l3s11-20261215e`;
  - no new assets; `style.css` and `card.json` are unchanged;
  - the files as they were before this change are in `_backup_2026-12-15_before_t2_tailor_smooth/`.
- **Checked in headless Chrome** (served over http, and opened from disk):
  - page 2 runs start to end in about 88 s with no script or console errors. All 10 lines play in order, and आगे and 🔊 turn on at the end;
  - frames on his way show for 63.5–67.6 ms (median 66.7 ms, 99% within 2 ms), frames at a blazer for 82.2–84.4 ms (median 83.3 ms);
  - his box, legs and shadow move on every screen frame (gaps 16.7–17.7 ms). Mid-walk his body moves 2.37–2.44 px on every screen frame (row 48: 0 px on 6 screen frames, then a hop of about 11 px);
  - each sole stays within 0.015 px of its spot while a frame shows; his legs lean at most 4.4°;
  - all 20 needle ticks, 20 thread zips and 23 footsteps are heard within 1 ms of their frame being seen. The test reported a 192 ms sound card delay this time, and each sound started early by that delay;
  - his box at each blazer is exactly at Figma's place. Screenshots as each needle first goes in match row 48's (none of the differing pixels are on him);
  - each blazer's 4 buttons come on while 100% hidden behind him (checked against the sprite's own pixels), and stay hidden for at least 60 ms after;
  - hiding the tab pauses him, his sounds and the voice; showing it carries on. Leaving the page mid-sewing stops him and his sounds, with no errors;
  - the end screen is unchanged (only the pulsing आगे button and speaker differ).
- **Not checked:**
  - nobody has watched it at full speed on a real screen. The checks measure where he is and when each sound plays, not how it looks or sounds;
  - a 120 Hz screen was simulated (the same plan run on a 120 Hz clock), not run in the browser.

## Page 2 (T2) tailor, new sprite 2026-12-15 (row 48)

_(Row 49 changed the walk's timing and movement: see above.)_

- **The new sprite:** `Animations/sprite-max-px-frames-36-rows-6-cols-6 (1).png`, 36 frames of 470 × 1016 (its GIF, `(2).gif`, shows each frame for 120 ms).
  - Frame 0: standing, a button held up in his left hand, his needle in his right.
  - Frames 1–10: two strides. The near foot comes down on 6 and the far foot on 10; his eyes shut on 9 and 10.
  - Frame 11: his head turns to the button and his needle comes up.
  - Frames 12–33: the needle goes through the button's holes three times (in on 16, 22 and 29; out on 19, 25 and 32).
  - Frames 34–35: his hands come down.
  - All 36 frames are in `assets/t2/t2_tailor_sheet.webp` (1.75 MB, 6 × 7, each frame 376 × 813), with two more after them: frames 9 and 10 with his eyes open. Frame 8's eyes are set inside the glasses' rims, which stay as drawn.
  - His standing picture is still Figma's own (`t2_tailor_stand.webp`). It matches the new frame 0 (99.3% of their outlines overlap), so the switch to the sprite as he sets off is not seen.
- **How he walks now:**
  - He moves as each frame comes up, by exactly as far as the foot he stands on moves back in the drawing (measured on the sprite's soles). That foot stays where it is on the floor: he walks rather than glides.
  - Before, he glided smoothly between frames, so the planted foot slid back and forth a little on every frame. That is why the walk looked wrong.
  - Each frame shows for 116.7 ms. That is 7 of the screen's frames: the GIF's 120 ms rounded to the screen's beat, so every frame shows exactly as long as the next.
  - **To the first blazer:** one stride (frames 1–11). **Blazer to blazer:** two strides (frames 1–10 with his eyes open, then 1–11). **Off to the right:** strides at his own pace until he is past the card's edge, his steps fading.
  - The strides are longer than the gaps: 113 px a stride, but the first blazer is 78 px from where he stands and the blazers are 187–210 px apart. The difference comes mostly off the moment both his feet are off the floor (a shorter step). The rest comes off the other frames, so the foot on the floor slips back by at most 1 px a frame between blazers (7%), and 2.1 px a frame on the much shorter first walk (15%). Walking off, his strides are the sprite's own.
  - He blinks (the sprite's own blink, frames 9–10) as he stops at a blazer, not on every stride.
  - His shadow follows his hips frame by frame.
- **Where he stops:** at Figma's places, as before (128-1825, 128-2026, 128-2226, 128-2430, 129-2638). At each, the button in his hand is at the top of that blazer's button column.
- **At each blazer:**
  - Frame 11 turns his head to the button. Then his needle goes through the button's holes four times, once for each of the blazer's 4 buttons: the sprite's three passes, with the middle one played twice (frame 27 runs on into 21 seamlessly). Then his hands come down: 31 frames, 3.6 s.
  - **No button comes on while he sews.**
  - When he walks on, the blazer's 4 buttons come on together, on the first frame in which his body fully hides all four (and their shadows). So they appear behind him, and as he walks past they are simply there on the blazer he has left. The last blazer's buttons come on the same way as he walks off.
- **Sounds:**
  - **The needle going in:** a tiny bright tick as its point meets the button, a soft knock as it enters the cloth, and a short airy scrape. It is synthesized (`assets/t2/sfx_t2_needle.wav`, 0.13 s) and plays on each frame the needle goes in (16, 22, 22, 29). The four ticks on a blazer are pitched slightly differently.
  - **The thread pulled out:** the existing zip (`sfx_t2_stitch.wav`), on each frame the needle comes out (19, 25, 25, 32).
  - **Footsteps:** page 1's step played deeper, as before: one as each foot comes down (frames 6 and 10).
  - **Timing:** every sound is set on the audio clock for its frame. It starts early by the sound card's own delay, less about one screen frame, so you hear it as the frame is seen.
  - The plate sound, the text tones and the answer sound are unchanged.
- **Choices made without asking (please check):**
  - four needle passes on each blazer (one for each button), though the sprite draws three. With three, each blazer takes 0.8 s less;
  - 116.7 ms a frame instead of the GIF's 120 ms (see above);
  - walking, sewing and leaving now take 32.2 s (row 47's took 19.8 s). Line 4 starts about 2.5 s after he has gone, about 31 s after line 3 ends; between them there are only his sounds;
  - the first walk is one short stride, with his standing foot slipping back up to 15%. The sprite has no shorter step;
  - a blazer's 4 buttons come on together and without a sound, since they appear hidden behind him;
  - frames 9 and 10 with his eyes open are made from the sprite (frame 8's eyes). They are only used mid-walk;
  - at the last blazer, Figma (129-2638) has him 20 px further right of its buttons than at the other four. This was kept;
  - the snip (`sfx_t2_snip.wav`) is no longer used. Its file is still in `assets/t2/`, but it is out of the card, the preload list and `T2X_SFX`.
- **Files:**
  - `app.js`:
    - the T2 module (`T2X`): the new sprite's numbers, the walk (stepped, fitted to each way), the four needle passes and their sounds, the buttons coming on behind him, the shadow following his hips, and the sounds' timing;
    - `T2X_SFX`: the needle's bytes in place of the snip's (used when the page is opened from disk);
    - `ASSET_SIZES`: the new sheet's size; the needle in, the snip out;
  - `style.css` (`[T2 tailor]`): his box (470 × 1016) and his picture's place in it;
  - `card.json`, plus the copies in `index.html` and `MT03A01_L03_S11.html`: T2's sounds (the needle in place of the snip);
  - cache version `l3s11-20261215d`;
  - in `assets/t2/`: `t2_tailor_sheet.webp` (the new sprite) and `sfx_t2_needle.wav` (new). If the needle sound is replaced, its copy in `T2X_SFX` has to be replaced too;
  - the files as they were before this change are in `_backup_2026-12-15_before_t2_tailor_sprite2/`.
- **Checked in headless Chrome** (served over http, and opened from disk):
  - page 2 runs start to end in about 97 s with no script or console errors. All 10 lines play in order, and आगे and 🔊 turn on at the end;
  - every sprite frame is drawn in order: 277 frames, each shown 114–119 ms;
  - all 20 needle ticks, 20 thread zips and 23 footsteps start 6–10 ms before their frame is drawn. The test machine's sound card delay is 24 ms, so each is heard as its frame appears;
  - his box at each blazer is exactly at Figma's place. Screenshots of each stop match 128-1825, 128-2026, 128-2226, 128-2430 and 129-2638, and the end of line 3 matches 129-2850;
  - no button is on a blazer while he sews it. Each blazer's 4 buttons come on while 100% hidden behind him (checked against the sprite's own pixels), and are seen as he walks on;
  - between blazers his standing foot slips at most 1 px a frame; walking off, not at all;
  - hiding the tab mid-walk pauses him, his sounds and the voice. Showing it again carries on in sync. Leaving the page mid-sewing stops him and his sounds, with no errors;
  - the screens after he leaves are unchanged.
- **Not checked:** nobody has listened to it yet, so the new needle sound is untested by ear. The checks measure when each sound plays, not how it sounds.

## Page 2 (T2) tailor sews 2026-12-15 (row 47)

- **Layout (Figma 124-1596):**
  - The shop is as before.
  - The tailor is now Figma's picture of the man of the sprite in `Animations/`, with a needle and thread in one hand and a button in the other. He is at Figma's place and size: 336 × 504 in the card, 32 px further right and 28 px lower than the old tailor. Figma's shadow is under him.
  - The five stands, their shadows and the buttons' places are 20 px higher. The 4s over the blazers are 9 px higher and 8 px to the left. All of these are as 124-1596 and 129-2850 have them.
  - On screenshots laid over the Figma frames, the shop screen matches 124-1596 and his place at each blazer matches 128-1825 / 128-2026 / 128-2226 / 128-2430 / 129-2638. The 4s match 129-2850. None shows a visible offset; the only difference is his pose, because the shots caught him mid-sewing.
- **What the page does now:**
  1. The opening is unchanged: the five stands land together on the plate sound, then `audio_4 T1`, then `audio_2 T2` with the blazers lit in turn on "5 कमीज़ों". He blinks with the same lid as before, fitted to the new picture's eyes, 9 s after the page opens.
  2. Line 3 "उसे हर कमीज़ में 4 बटन लगाने हैं।" starts, and he sets off at the same moment, with two short steps to the first blazer.
     - At each blazer he raises his needle and sews its 4 buttons on, top to bottom, one by one. Each button drops onto Figma's place for it as his needle goes through it, and lands on the snip with the same little squash as before. Then he pulls his thread through.
     - His first button lands on "चार", 1.69 s into the line (the word starts at 1.66 s).
     - After 4 buttons he walks on to the next blazer. From blazer 2 on he stands a little forward (Figma has him 15 px lower there).
     - After blazer 5 he walks off to the right, past the card's edge (129-2638, then 129-2850).
  3. Once he has gone, a 4 comes up over each blazer, one after another, with the same pop and tone as before (129-2850).
  4. From line 4 on, nothing changed.
- **Sounds:**
  - footsteps: page 1's step (`assets/t1/sfx_t1_step.wav`), played a little deeper for a man. There is a soft tap on each step. It is softer when his feet come together, and fades as he walks off. Each step is pitched slightly differently;
  - each button: the snip (`sfx_t2_snip.wav`, as before), on the frame his needle goes through it. The four snips on a blazer are pitched slightly differently;
  - the thread pulled through after each button: a soft zip, quieter than the snip. It is synthesized: `assets/t2/sfx_t2_stitch.wav` (0.19 s);
  - the plate sound, the text tones and the answer sound are unchanged.
- **The sprite:** `sprite-max-px-frames-36-rows-6-cols-6 (1).png` has 36 frames: standing, walking, a blink, his needle going in and out four times, and his hands coming down.
  - All 36 frames are in one WebP sheet, `assets/t2/t2_tailor_sheet.webp` (1.75 MB).
  - His standing picture is Figma's own (`t2_tailor_stand.webp`), so the shop screen is exactly 124-1596. The sprite takes over when he sets off.
  - `(1) copy.gif` has the same 36 frames (120 ms each) and is not used. `(1).gif` is the girl's GIF from page 1.
- **How he moves:** each frame shows for 100 ms. Between frames he glides forward smoothly, as far as his planted foot moves back in the drawing, so that foot stays almost in place on the ground (as Pari's does on page 1). His sounds are timed on the audio clock to the frame they belong to, and each button's drop begins on its frame.
- **Choices made without asking (please check):**
  - each walk to a blazer ends with a short step: his front foot comes forward in one frame, without lifting. The walk to the first blazer is two short steps. The sprite has only full strides (about 148 px for a walk), but the blazers are 187–210 px apart, and the first is 80 px from where he stands. Without the short step his feet would slide on the floor. With it, his glide is at most 15% more than his feet cover (18% on the two short steps), up to about 3 px a frame;
  - over his first two steps, his size goes from his picture's to his sprite's (1.7% smaller). His shadow moves from its place in 124-1596 to its place under him on his way;
  - his frames show for 100 ms, a little quicker than the GIF's 120 ms: walking, sewing and leaving take 19.8 s;
  - the 4s come up after he has gone (Figma 129-2638, then 129-2850), not as each blazer is done. Figma's sewing frames show no 4s;
  - line 3 is 3.3 s long, so blazers 2–5 are sewn after it ends. Line 4 now starts about 19 s after line 3 ends (it was about 9 s), with only his sounds in between;
  - his raised arm partly covers the top button while he sews it, as in Figma;
  - his blink keeps its 9 s timer. It comes about 0.1 s before he sets off, and it is the only one on the timer, because he walks away before the next. While he sews, the sprite's own blink plays at each blazer;
  - his scissors snip is gone: Figma's new picture has no scissors, only a needle and a button. Row 45's needle and thread are replaced by his own sewing;
  - his old picture and its blade (`t2_tailor.webp`, `t2_blade.png`) are no longer used. Their files are still in `assets/t2/`;
  - the Swiftie mascot in the corner differs slightly from Figma's. It comes from the engine and was not changed.
- **Files:**
  - `app.js`:
    - the T2 module (`T2X`): 124-1596's places, the tailor's walk and sewing (in place of the needle and the snip), the new eye data for his blink;
    - `T2X_SFX`: a copy of the new sound (used when the page is opened from disk);
    - `ASSET_SIZES`: the 3 new files;
  - `style.css` (`[T2 tailor]`): his box, canvas and shadow. The needle's and the blade's rules are removed;
  - `card.json`, plus the copies in `index.html` and `MT03A01_L03_S11.html`: T2's art and sounds;
  - cache version `l3s11-20261215c`;
  - new in `assets/t2/`: `t2_tailor_sheet.webp`, `t2_tailor_stand.webp`, `sfx_t2_stitch.wav`. If the sound is replaced, its copy in `T2X_SFX` has to be replaced too;
  - the files as they were before this change are in `_backup_2026-12-15_before_t2_tailor_walk/`.
- **Checked in headless Chrome** (served over http, and opened from disk):
  - page 2 runs start to end in about 84 s with no script or console errors. All 10 lines play in order, and आगे and 🔊 turn on at the end;
  - all 20 buttons land on their snips, to the millisecond. The thread pulls play within 3 ms of their frames, and the 28 footsteps within 18 ms of theirs;
  - Figma overlays of 124-1596, 128-1825, 128-2026, 128-2226, 128-2430, 129-2638 and 129-2850 show no visible offset;
  - he moves smoothly:
    - every frame is drawn in order, about 100 ms each;
    - he moves at most 3.75 px per screen frame, and never backwards;
    - no screen frame was dropped during his walk (the longest gap was 20 ms);
  - hiding the tab mid-walk pauses him, his sounds and the voice. Showing it again carries on in sync. Leaving the page mid-sewing stops him and his sounds, with no errors;
  - the blink lid (open, half shut, shut) covers both eyes cleanly, and his glasses' rim stays whole;
  - the screens after he leaves are unchanged: the blazers from the front, 4 + 4 + 4 + 4 + 4 = 20, 5 × 4 = 20.
- **Not checked:** nobody has listened to it yet. The checks measure when each sound plays, not how it sounds.

## Page 1 (T1) Pari sows 2026-12-15 (row 46)

- **Layout (Figma 120-10):** the courtyard, the pots and their shadows are as before. Pari is now the girl of the sprite in `Animations/` (`sprite-max-px-frames-36-rows-6-cols-6.png`), at Figma's place and size (268 × 466 at 128, 95 in the card), with Figma's shadow under her. On screenshots laid over the Figma frames, her place matches 120-10, and her place at each pot matches 120-400 / 594 / 787 / 983 with no visible offset.
- **What the page does now:**
  1. The opening is unchanged: the four pots land on one thump, then line 1 "परी के पास 4 गमले हैं।". Pari blinks once, just after her name, with the same lid as before, fitted to the new girl's eyes.
  2. Line 2 "उसने हर गमले में 3 बीज बोए।" starts, and Pari sets off at the same moment. The pots still light up on "हर गमले" (since row 64 they do not).
     - At each pot she puts her hand into the packet, reaches out over the pot and lets 3 seeds go, one by one. Each seed falls from between her fingers onto Figma's place for it and lands on the seed sound, with the same little squash as before.
     - Her first three seeds land on "3 बीज बोए".
     - After 3 seeds she walks on to the next pot. She walks in front of the pots, as Figma shows her, and from pot 2 on she stands a little forward (Figma has her 30 px lower there).
     - After pot 4 she walks off to the right, past the card's edge (120-1182).
  3. Once she has gone, a 3 comes up over each pot, one after another, with the same pop and tone as before (120-1387).
  4. From line 3 on, nothing changed.
- **Sounds:**
  - footsteps: a soft tap on each step. It is softer when her feet come together, and fades as she walks off. Each step is pitched slightly differently, so the steps do not sound mechanical. The sound is synthesized: `assets/t1/sfx_t1_step.wav` (since row 64, heel steps cut from the user's recording: `sfx_t1_heel1.wav` … `sfx_t1_heel4.wav`);
  - the packet rustles as her hand goes into it: two crinkles cut from `eaglaxle-paper-2-453400.mp3` (in the FLN @ CG folder), saved as `assets/t1/sfx_t1_rustle.wav`;
  - the seeds landing and the pots' thump keep their existing sounds.
- **The sprite:** all 36 frames in one WebP sheet (`assets/t1/t1_girl_sheet.webp`, 1.6 MB), and frame 0 on its own (`t1_girl_stand.webp`) for her standing pose and blink.
  - Frames 22–35 have seeds drawn falling from her hand. Those were taken out, because the seeds are now real seeds that each land in their own place on their own sound. Where a seed touched her fingertips, the fingertips were patched from a nearby frame with no seed and her hand in the same place.
  - The two GIFs are the same file, with the same 36 frames (each shown for 110 ms), so they are not used.
- **How she moves:** while she lets the seeds go, each frame shows for 110 ms (the GIF's speed); while she walks and reaches, for 100 ms. Between frames she glides forward smoothly, as far as her planted foot moves back in the drawing, so that foot stays almost in place on the ground. Her sounds are timed on the audio clock to the frame they belong to.
- **Choices made without asking (please check):**
  - Pari blinks on line 1, at 0.95 s. Her old blink came 9 s after the page opened, and she now leaves before that;
  - her walk takes about 16 s. Line 2 is 3.3 s long, so pots 2–4 are sown after it ends, with only her sounds. The packet also used to pour after the line;
  - the 3s come up after she has gone (Figma 120-1182, then 120-1387), not as each pot fills;
  - line 2 now starts 0.6 s after line 1 (it was 1.1 s, which included the packet coming in);
  - frames 12 and 13 of the sprite are her last step into each pot; frames 4–11 are her walk;
  - her walking and reaching frames show for 100 ms, a little quicker than the GIF's 110 ms; the letting-go frames keep 110 ms;
  - the seed packet and the old Pari picture are no longer used. Their files (`t1_seed_packet.webp`, `t1_girl.webp`) are still in `assets/t1/`.
- **Files:**
  - `app.js`:
    - the T1 module (`T1X`): Pari, her walk and sowing, the new eye data for her blink;
    - `T1X_SFX`: copies of the two new sounds (used when the page is opened from disk);
    - `ASSET_SIZES`: the 4 new files;
  - `style.css` (`[T1 pots]`): Pari's box and canvas; the packet's rules removed;
  - `card.json`, plus the copies in `index.html` and `MT03A01_L03_S11.html`: T1's art and sounds;
  - cache version `l3s11-20261215b`;
  - new in `assets/t1/`: `t1_girl_sheet.webp`, `t1_girl_stand.webp`, `sfx_t1_step.wav`, `sfx_t1_rustle.wav`. If either sound is replaced, its copy in `T1X_SFX` has to be replaced too;
  - the files as they were before this change are in `_backup_2026-12-15_before_t1_girl_walk/`.
- **Checked in headless Chrome** (served over http, and opened from disk):
  - page 1 runs start to end in about 92 s with no script or console errors. All 13 lines play in order, and आगे turns on at the end;
  - all 12 seeds land on their sound within 1 ms (within 5 ms from disk). The footsteps and rustles play on their frames;
  - Figma overlays of 120-10, 120-400, 120-594, 120-787, 120-983 and 120-1387 show no visible offset;
  - she moves smoothly: every frame drawn in order, at most 0.27 px per ms, never backwards. Her planted foot stays within 2–5 px through a step;
  - hiding the tab mid-walk pauses everything, and it carries on in sync. Leaving the page mid-walk stops her and her sounds, with no errors;
  - the blink lid (open, half shut, shut) covers both eyes cleanly.
- **Not checked:** nobody has listened to it yet. The checks measure when each sound plays, not how it sounds.

## Page 2 (T2) tailor 2026-12-15 (row 45)

- **What the page does** (slide type `T2_TAILOR`; code in `app.js` and `style.css` marked `[T2 tailor]`). Its texts, answer boxes, running total, brace, sparks, sounds and highlights are page 1's own, so both pages look and sound the same.
  1. The tailor, his shop and five blazers on stands (Figma 77-3111). The stands drop in together with page 1's pot drop (0.7 s, squash on the touch-down) on one plate sound (`freesound_community-plate-put-down-88789.mp3`, cut to its knock). Then `audio_4 T1`: "आइए, एक और उदाहरण देखते हैं।"
  2. `audio_2 T2` "एक दर्जी को 5 कमीज़ों में बटन लगाने हैं।": the five blazers light up in turn on "5 कमीज़ों".
  3. `audio_3 T2` "उसे हर कमीज़ में 4 बटन लगाने हैं।": a needle and thread come in and sew the buttons on, one blazer at a time, top to bottom, at Figma's places.
     - Each button drops in as the needle goes through it, with a snip from `kuzu420-scissors-274671.mp3` on the frame it lands. The first button lands on "4".
     - When a blazer has its four, its 4 appears above it, with the soft tone.
     - The line is 3.3 s long, so blazers 2–5 are sewn after it ends: about 7.5 s with only the sewing sounds.
  4. `audio_4 T2` "हर कमीज़ में बराबर बटन हैं – 4-4 बटन। यानी, यहाँ 4 के 5 बराबर समूह हैं।":
     - each blazer's four buttons light up in turn, then the five 4s on "4-4";
     - then each blazer glows softly and pops (page 1's pot glow), and all five pop on "बराबर समूह". The glow stays until the view turns.
  5. `audio_6 T2` "आइए देखते हैं कि दर्जी को कुल कितने बटन लगाने हैं।": the view turns into 82-3322 the way page 1's does.
     - The shop fades to the grid and the tailor steps out.
     - Each blazer turns to its front view as it slides up to its place, and the 4s glide under them.
     - All five blazers light up on "कुल".
  6. `audio_7T2` "यहाँ 4 के 5 समूह हैं। इसलिए हम 4 को 5 बार जोड़ेंगे।": the blazers, then their 4s, light up in turn; the four + signs appear on "जोड़ेंगे".
  7. `audio_8 T2` "4 और 4, 8। 8 और 4, 12। 12 और 4, 16। 16 और 4, 20।":
     - each blazer and its 4 light up as they are added, and the + on "और";
     - the running total 8, 12, 16, 20 grows under a brace;
     - then "=", the 20 goes up into its box, and the answer sound plays.
  8. `audio_9 T2` "हमने 4 को 5 बार जोड़ा है। इसे हम 5 बार 4 बराबर 20 भी लिख सकते हैं।": the five 4s light up in turn and the + signs on "जोड़ा". Then 5 बार 4 = 20 appears word by word under the sum, each part lit as it is read (112-3820).
  9. `audio_10 T2` "‘बार’ की जगह गुणा का चिह्न लगाकर हम लिखेंगे – 5 गुणा 4 बराबर 20।": बार turns into × with the answer sound, then 5 × 4 = 20 lights up as it is read (82-3322).
  10. `audio_11 T2` "यानी, दर्जी को कुल 20 बटन लगाने हैं।": all 20 buttons light up one after another, then the 20 of 5 × 4 = 20.

  आगे opens when the last line ends; 🔊 then replays line 10 with its highlights.
- **The tailor**, while his shop is on screen:
  - he blinks every 9 s with page 1's lid (95 ms down, 45 ms shut, 150 ms up), fitted to his eyes. On his left eye (on the right as we see him), the lid goes behind his glasses' rim;
  - half way between the blinks (from 4.5 s, then every 9 s) he snips his scissors twice: the back blade, cut out of his picture, swings about its root. The snip is silent, so it never talks over the voice.
- **Choices made without asking (please check):**
  - the 4s sit **above** the blazers, as the request and Figma 77-3111 show; the deck's line 3 says "below";
  - line 4 plays `audio_4 T2`, the recording of the deck's line 4. The request lists no clip for it;
  - the sewing goes on after `audio_3 T2` ends (point 3);
  - line 4's groups get page 1's soft glow and pop round each blazer, not the deck's dotted outline (the request: "a subtle highlight … just like the pots");
  - line 8 also lights the + signs on "जोड़ा";
  - the tailor's snip makes no sound;
  - the card's background is page 1's plain #F2F7FA; Figma's 1088 × 508 panel is not drawn, on either page;
  - the voice lines (and the deck) say कमीज़ (shirt); the pictures are blazers, as in Figma.
- **Voice:** the ten recordings, as recorded, are `assets/Audio/vo_t2_s01.wav` … `vo_t2_s10.wav`: `audio_4 T1` = s01, `audio_2 T2` = s02, `audio_3 T2` = s03, `audio_4 T2` = s04, `audio_6 T2` = s05, `audio_7T2` = s06, `audio_8 T2` = s07, `audio_9 T2` = s08, `audio_10 T2` = s09, `audio_11 T2` = s10. `assets.audio_text` has their lines.
- **Card data:** slide T2 is now `type: "T2_TAILOR"` with no on-screen prompt; its `audio` lists `vo_t2_s01` … `vo_t2_s10`. The old `vo_t2` clip and its files are kept, unused.
- **Files:**
  - `app.js`:
    - the T2 module (`T2X`);
    - a base64 copy of the two short sounds (`T2X_SFX`, used when the page is opened from disk);
    - `ASSET_SIZES` regenerated (20 new files, nothing else changed);
  - `style.css`: one block at the end;
  - `card.json`, plus the copies in `index.html` and `MT03A01_L03_S11.html`;
  - cache version `l3s11-20261215a`;
  - new art in `assets/t2/` (the Figma pictures as WebP / PNG / SVG; the tailor without his back scissor blade, and that blade on its own), and the two sounds `sfx_t2_stand_thump.wav` and `sfx_t2_snip.wav`;
  - if either sound is replaced, its copy in `T2X_SFX` has to be replaced too;
  - the files as they were before this change are in `_backup_2026-12-15_before_t2_tailor/`.
- **Google Slides link:** it could not be opened from here. The recommendations were read from slide 3 of `MT03A01_L03_S11_review.pptx`, the same deck.
- **Checked in headless Chrome** (served over http, and opened from disk with and without file access):
  - the page runs start to end in about 74 s with no script errors and no console errors; आगे and 🔊 turn on at the end, and 🔊 then replays line 10;
  - each cue fires within 0.02 s of its time on its clip;
  - every snip plays within a frame of its button landing, and the plate sound on the stands' touch-down. All 21 play through WebAudio, from the files over http and from the copies from disk;
  - Figma match, measured on the screenshots: the shop screen (tailor, stands, buttons, 4s) is within 1 px of 77-3111, and the last screens within 1 px of 82-3322 and 112-3820;
  - checked frame by frame:
    - the needle goes through each button as it lands;
    - the view turns as page 1's does;
    - the blink (open, half shut, shut) leaves the rim whole;
    - the snip;
  - leaving page 2 in the middle of the sewing, forward or back: no page-2 sound after, no errors.
- **Not checked:** nobody has listened to it yet. The checks read the clips' playback positions, not the sound.

## Page 1 (T1) review 2026-12-14 (row 44)

The nine points, each as the page now does it (code in `app.js` / `style.css`, marked `[T1 pots]`):

1. **The pots land together.** All four drop at once with the same cupboard drop (0.7 s, squash on the touch-down), with one thump on the touch-down. Before, they landed one after another, with a thump each.
2. **Pari** is no longer highlighted and no longer hops on "परी".
3. **No orange "4" / "3" bubbles** on Pari's screen (lines 1, 2 and 4). The running total under the brace on the second screen (6, 9, 12) is unchanged.
4. **The seeds come out of the packet.** Each seed starts inside the packet, hidden by it. It slides out of the open end along the packet's slope, then falls, curving to straight down, onto its place in the soil.
   - It starts slowly and speeds up, and turns to the angle it lies at as it falls.
   - Its drop sound hits on the frame it lands.
   - A seed that lies mirrored starts mirrored, so nothing flips in the air.
   - The packet now pours from 8.5 px right of each seed's place instead of straight above it, so the seed never turns back.
   - A drop takes 440 ms (was 330 ms, with a fade-in), so each pot's pouring is about 110 ms longer. No voice plays then.
5. **Line 3** "हर गमले में 3 बीजों का एक समूह है।": no ring round the seeds.
   - On "3" (1.62 s), pot 1's 3 and its seeds light up, as before.
   - On "एक समूह" (2.40 s), all four pots give a slight pop together and every pot's seeds light up, with the seeds' own highlight. They stay lit to the end of the line.
6. **Line 4**: instead of the blue dotted outline, each pot in turn glows softly and pops (4.70 / 4.90 / 5.10 / 5.30 s), and all four pop again on "बराबर" (6.48 s).
   - The glow stays until the screen changes.
   - A pop grows the pot by 6% from its foot and back, in 0.46 s; its seeds grow with it.
7. **Seeds from above** now lie in the middle of the soil; they were about 14 px high. Figma's three places moved 14.1 px down and 2 px right. Measured on the screen, the seeds' middle is the soil's middle (±1 px).
8. **Line 10**: no arrow to the 4. The brace on the 3s and "4 बार" still come in on line 9 as before. They now fade out before line 10 starts, instead of staying through it.
9. **Line 13**: no number lights up (the 12s, the 3s, 4, 3, 12 and = stay as they are).
   - The + signs pop one after another on "बार-बार" (5.30 s), and the × pops on "गुणा" (6.91 s). Each stays orange to the end of the line.
   - The pots still light up in turn on "बराबर समूहों".
   - 🔊 replays the line the same way.

- **Sound when opened from disk:** from file://, the browser does not let the page read its own sound files. The pot and seed sounds then fell back to a sound element, which starts tens of ms late.
  - `app.js` now carries a base64 copy of the two WAVs (`T1X_SFX`, about 124 KB, after the T1 module). From disk, that copy is decoded for WebAudio; over http the files are still used.
  - If `sfx_t1_pot_thump.wav` or `sfx_t1_seed_drop.wav` is replaced, its copy in `T1X_SFX` has to be replaced too.
- **Files:**
  - `app.js`: the T1 module, plus `T1X_SFX`;
  - `style.css`, the `[T1 pots]` block: the Pari glow and hop, the ring, the dotted outline and the arrowhead removed; the pot glow and the pop's origin added;
  - cache version `l3s11-20261214f` in both HTML files;
  - no change to assets or to `card.json`.
- **Checked in headless Chrome** (over http, and from disk in a browser without file access):
  - the page runs start to end with no script errors and no console errors; आगे and 🔊 come on at the end;
  - each cue fires within 0.01 s of its word. In one run from disk, the 4.90 s and 5.10 s cues of line 4 fired together at 5.12 s during a one-off stall; the next run had them on time;
  - all 13 sounds play through WebAudio: from the files over http, from the copies from disk. Each seed's sound hits within a frame of its landing;
  - frame by frame: the four pots land as one; each seed stays hidden in the packet, comes out of its open end and lands in its place;
  - the pop and the glow run at 60 fps;
  - leaving page 1 during the pouring: no page-1 sound after, only page 2's voice;
  - 🔊 replays line 13: the pots, then + and ×, all cleared at the end.
- **Not checked:** nobody has listened to it through speakers yet.

## Page 1 (T1) rebuild 2026-12-14 (row 42)

- **What the page does** (slide type `T1_POTS`; code in `app.js` and `style.css` marked `[T1 pots]`; steps = the Recommendations on slide 2 of the review deck):
  1. Pari, her courtyard and four empty pots (Figma 6-5). The four pots drop in together with the cupboard drop of MT02A05 (0.7 s, same easing, squash and bounce), on one impact sound. "परी के पास 4 गमले हैं।": the pots light up on 4. (Row 44: together, not one after another; no glow on Pari, no 4 bubble.)
  2. The seed packet pops in at its Figma 37-1000 place. "उसने हर गमले में 3 बीज बोए।" Then it tips over each pot in turn (37-1194 … 37-1795) and shakes out 3 seeds one at a time. Each seed comes out of the packet's open end and lands on the first drop of the wheat sound. A full pot gets its 3 above it (58-2001). (Row 44: no 3 bubble; the seeds come from inside the packet.)
  3. "हर गमले में 3 बीजों का एक समूह है।": pot 1's 3 and its three seeds light up, then the four pots pop together as every pot's seeds light up. (Row 44: this replaces the orange ring round pot 1's seeds.)
  4. "सभी गमलों में बराबर बीज हैं – 3-3 बीज। यानी, यहाँ 3 बीजों के 4 बराबर समूह हैं।": each pot's seeds light up in turn, then the four 3s. Then each pot glows softly and pops, and all four pop on बराबर. (Row 44: this replaces the dotted outlines and the 4 bubble.)
  5. "आइए देखते हैं कि परी ने कुल कितने बीज बोए।": the screen turns into 66-2892. The courtyard fades to the grid, each pot turns into its top view as it slides to its place, and the 3s glide under the pots.
  6. to 13. The eight Desktop clips, each with its animation:
     - the + signs appear;
     - the running total 6, 9, 12 grows under a brace, with each pot and number lit as it is added;
     - = and the 12 box (answer sound);
     - the pots, then the four 3s, then the brace with "4 बार";
     - the brace and "4 बार" fade out, then 4 बार 3 = 12 appears word by word (row 44: no arrow to the 4);
     - बार turns into × (answer sound);
     - 4 × 3 = 12 lights up as it is read;
     - the pots, then the + signs and the × (row 44: no number lights up).

  आगे opens when the last line ends; 🔊 then replays the last line with its highlights. The final screen is Figma 66-2674.
- **Highlights:** HI02H12's orange (#E86A00) throughout.
  - A number or word being spoken turns orange with HI02H12's word pop (1 → 1.1 → 1).
  - Tiles get an orange border and ring; pots glow and lift, or (row 44) glow softly and pop; seeds glow and grow.
  - The running total (6, 9, 12) sits in an orange-ringed bubble under the brace. (The 4 and 3 bubbles on Pari's screen were removed in row 44.)
- **Sounds:**
  - text appearing: HI02H12's soft tone;
  - the 12 box and the ×: HI02H12's answer sound (`assets/sfx/sfx_fb_correct.ogg`, copied from it);
  - the pots: `freesound_community-human-impact-on-ground-6982.mp3`, cut to its impact;
  - the seeds: the first drop of `prmodrai-wheats-408198.mp3`;
  - the screen change: the lesson's own whoosh.

  The pot and seed sounds are timed on the audio clock, so each one plays on the frame its pot or seed lands. Since row 44 this also works when the page is opened from disk.
- **Pari blinks** every 9 s while she is on screen. A lid in her skin colour comes down over each eye, carrying her lash line, then opens again: 95 ms down, 45 ms shut, 150 ms up.
- **Card:** T1's card has Figma's frame: a 12 px #5A8FEE border with its shadow, instead of the 10 px #50AAF2 one. Swiftie and 🔊 were moved 2 px to make up for the thicker border, so they stay exactly where they were. Every other page keeps its card.
- **Voice (please read):**
  - The Desktop clips are deck steps 6–13, in file order: `audio_1.wav` = 6, `audio_1 copy.wav` = 7, `audio_1 copy 2.wav` = 8, `audio_2.wav` = 9, `audio_3.wav` = 10, `audio_4.wav` = 11, `audio_4 copy.wav` = 12, `audio_6.wav` = 13. `FLN @ CG/audio_1.wav` is step 1.
  - The request also gives `Desktop/audio_1.wav` for the packet (step 2) and the समूह step (3), and `audio_1 copy.wav` for the four groups (step 4). Those are the recordings of steps 6 and 7, so they say other words. Step 5 had no clip.
  - Steps 2–5 first played stand-in clips; since row 43 they play their recordings (`audio_1 T1.wav` … `audio_4 T1.wav`).
  - `Desktop/audio_4 copy 2.wav` is not used.
  - All 13 clips are `assets/Audio/vo_t1_s01.wav` … `vo_t1_s13.wav`, WAV as recorded.
- **Card data:**
  - slide T1 is now `type: "T1_POTS"` with no on-screen prompt (the deck's steps have none);
  - its `audio` lists `vo_t1_s01` … `vo_t1_s13`, and `assets.audio_text` has their lines;
  - the child no longer adds seeds, so `make_set_add` and `make_set_correct` were removed from `signals_expected`;
  - the MAKE_SET mechanic is still in `app.js`, unused, and the old `vo_t1` / `vo_try_t1` files are kept.
- **Files:**
  - `app.js`: the T1 module, WAV support in the loader, and `ASSET_SIZES` regenerated (26 new files, nothing else changed);
  - `style.css`: one block at the end;
  - `card.json`, plus the copies in `index.html` and `MT03A01_L03_S11.html`;
  - cache version `l3s11-20261214d` (now `f`, row 44);
  - the Figma art in `assets/t1/` as WebP / SVG, and the two sounds as WAV.
- **Google Slides link:** it could not be opened from here, because the Google Slides connector is not authorized. The Recommendations were read from slide 2 of `MT03A01_L03_S11_review.pptx`, the same deck.
- **Checked in headless Chrome** (served over http, and opened from disk):
  - the page runs start to end in about 87 s: the 13 lines in order, with no script errors;
  - आगे and 🔊 turn on when the last line ends, and 🔊 then replays line 13 with its highlights;
  - Figma match, measured on the screenshots: the first screen (pots, seeds, 3s, Pari) is within 1 px of 58-2001, and the final screen (pots, tiles, numbers, ×, =) within 2 px of 66-2674;
  - Swiftie (28, 512, 190 × 190) and 🔊 (140, 646, 58 × 58) are where they were on the 1333 × 750 stage;
  - leaving page 1 in the middle of the pouring stops its voice and sounds (only page 2's voice plays after), coming back starts it over, and page 2 is unchanged;
  - from the landing: शुरू करें → "चलिए, शुरू करें!" → page 1;
  - the blink, drawn open, half shut and shut: the open lid matches the picture.
- **Not checked:** nobody has listened to it yet. The checks read the clips' playback positions, not the sound.

## Dev mode 2026-12-14 (row 41)

- **How to open:** add `?dev=1` to the address, e.g. `MT03A01_L03_S11.html?dev=1`, `index.html?dev=1`, or `https://<deploy>/?dev=1`. Works from disk (file://) too. `?slide=N` (0-based) still jumps straight to a screen; `?slide=9&dev=1` does both.
- **What it is:** the reference's own navigator (engine `buildDevNav`), which came with the reference shell. Nothing was redrawn.
- **Made safe for this lesson's screens** (`[L3S11]`), so a jump never carries the screen you left into the next one:
  - three timers in the ported mechanics now stop on a jump: the hint count-up on T1, the fill-in auto-reveal (G1b, G2, G4), and the sort finish (G3, P4). Before, jumping away during the fill-in reveal could complete the next screen by itself;
  - every lesson screen starts with no hint-button handler of an earlier screen; the sort screens' hint button now says their try-again line.
- **⌂ landing (changed beyond the reference):** the reference's ⌂ left the landing with a grey, dead play button, and a speaker that ignored taps, whenever you had left the landing before its greeting ended. Now ⌂ makes the speaker live again and replays the greeting, and the play button wakes when the greeting ends. Dev menu only.
- **Checked in headless Chrome** (http and file://): all 23 screens from the dropdown, in order and out of order; ⏮ ◀ ▶ ⏭, including three quick ◀ taps; after every jump only the new screen's voice plays; mute and 16:9 work; ⌂ followed by play starts at T1. A full scripted run with `?dev=1` reaches the end with "✓ all expected signals fired". No script errors. Without `?dev=1` there is no navigator and no banner.

## Layout port 2026-12-14 (row 40)

- **What changed:**
  - `app.js` and `style.css` are now the reference's (MT03A01_L02_S07 file2, engine stamp `2026.07.16i-r4-unified`).
  - The lesson's code is marked `[L3S11]` in both files.
  - The page is `MT03A01_L03_S11.html`; `index.html` is the same page, for a Vercel deploy.
  - The previous files are in `_backup_2026-12-14_before_reference_layout/`. That includes the old engine's `assets/UI` art, which nothing uses any more.
- **Title page:** the reference's chalkboard cover: the board, the boy at the right, Swiftie with the speaker bottom-left, and the round play button.
  - On the board, in step with the greeting: 4 pots drop in, then 3 + 3 + 3 + 3, then = 4 × 3 (orange 4, blue 3).
  - The play button stays grey until the greeting ends. This also covers row 4 / row 21: "Reveal pots, addition, then multiplication. Start after VO."
- **Transitions:** the reference's three peek screens, with "चलिए, शुरू करें!", "चलिए, साथ में करें!" and "अब आपकी बारी!". Each headline appears as Swiftie says it. The cue times were measured from this lesson's own `vo_pt_*` clips: 3.85 s, 5.53 s and 1.43 s (the first has been the reference's clip, 3.075 s, since row 73).
- **Mechanics ported:** STORY_SCENE, STORY_QUESTION, MAKE_SET, COUNT_TAP, SEQUENCE_COMPLETE, SORT_VACHAN. The reference engine had dropped them. They were ported from the old kit engine and wired to the reference's helpers: nudge hand, confetti, scoring, xAPI.
  - Their look follows the reference: white rounded tiles with a blue rim, navy Baloo 2 digits.
  - Tutorial screens use the reference's large tutorial card (`tc-pv`).
- **Voice:** clip ids resolve through `card.assets.audio`, so the lesson's `assets/Audio/*` clips play. The reference's SFX stay OGG.
- **Card:** `landing_hero` is `{kind:"rep_mul"}`.
  - Guided and practice screens get `data.bg:"workshop"`.
  - New `end_anim` field: the celebration Swiftie's lip-sync track, computed from `vo_well_done`.
  - Card version 0.3.
- **Decided without asking — please check:**
  - **End screen:** like the reference, it shows no text. "शाबाश! आपने गुणा करना सीखा।" and "3 + 3 + 3 + 3 = 4 × 3" are no longer on screen. The VO is unchanged.
  - **T1 goal chip:** the engine's "डालो" chip (tum register) is now "3 [seed] बीज". The seeds go into a pot-shaped frame.
  - **Sum/answer screens:** after a solved fill-in or sort screen, the "correct" line now plays to its end before the next screen. Before, the screen moved on after 1.4 s.
  - **Story pictures:** the slow zoom on story pictures is gone, so the whole picture stays in view. The reference has no zoom.
  - **Fill-in screens:** the operators (+ × =) are plain text; only the numbers are tiles.
  - **Idle nudge:** stays at the review's 7 s. The reference uses 12 s.
- **Stale now:**
  - `_review_shots/` and `MT03A01_L03_S11_review.pptx` still show the previous layout.
  - `_build_report.json` describes the previous engine files.

## CHANGED BEYOND THE DECK (decided without asking — please check)

- **Page 2's tailor (row 108):** you asked for the buttons to go on while he uses the machine. Chosen: he takes the press down the blazer, the top button first, and bends a little for the lower ones; at one height the press would have hidden the buttons.
- **Pages 4 and 5 (row 108):** the sum lights up as the number lands, lets its light go as the voice comes to the first box (plate), and lights up again at the end of the explanation.
- **The title page (row 102):** the flowers wait until the voice has finished, so that voice and sound effects never overlap. The play button therefore comes at 11.5 s (6.1 s before). (The flat lettering of that row is gone again: row 103.)
- **Page 4's bangles (row 97):** you asked for the best suitable animations and left the choice open. Chosen: the slight sway with its soft clinks and the passing light, at the same moments as page 3's toys, and the short tremble as the trays land.
- **T4 mechanic:** the deck shows one picture to tap; it is now two tappable pictures (TAP_IN_SCENE overflowed the tutorial card). The deck's WA2 line plays on the first miss, because two options allow only one miss. (Superseded: since row 55, T4 is the Figma frame 172-3978, a question on two trays of eggs.)
- **T1 / T2 VO split:** T1's completion is "बहुत अच्छे!" only, because the engine moves on 1.4 s after success. "अब सभी गमलों में बराबर बीज हैं।" now opens T2. (Superseded: rows 42 and 45 rebuilt T1 and T2.)
- **T2 VO:** "हर गमले पर टैप करके 3-3 करके गिनिए।" became "3-3 करके गिनिए: 3, 6, 9, 12।", since the child can't tap the pots. Restore the deck line once spec 2 exists. (Superseded: since row 45, T2 is the tailor tutorial.)
- **T5a VO:** added "4 × 3।" after the deck's question and "इसे 3 × 4 लिखते हैं।" at the end. The question then moved to T5b. (Superseded: since row 56, T5a is the Figma frame 180-5, a question on three garlands of marigolds.)
- **G1b:** the screen and VO read "5 + 5 + 5 = 15।" first, because the beads can't stay on the fill screen.
- **G3b:** a new reveal screen with my own VO: "बराबर समूह वाले जोड़ को गुणा में लिख सकते हैं। 4 + 4 + 4 = 3 × 4। और 2 + 2 = 2 × 2।"
- **G5b VO:** my own line, "3 × 4 बराबर कितने? कुल कितने टमाटर हैं? सही संख्या चुनिए।"
- **My own lines where the deck gave none:**
  - CR on T3a, T3b, T5b, G5a, G5b and P1–P6;
  - WA2 on T3a, T3b, T5b, G5a and G5b;
  - every WA3 reveal;
  - the fill reveal "यह देखिए।".
- **Art:** P2's option text was drawn with tighter spacing so the long sums read bigger.
- **Page 3's first question line (row 69):** "Remove the pop and highlight of the toys in the tray for the first time" was read as all of that line's pops - the trays' too, since each tray lights up with its toys in it on "हर ट्रे में". If only the toys were meant, the trays' three cues come back.
- **Page 5's 12 s of stillness (row 69):** no line once the hand is on 2 - asked for pages 4 and 6–10, done on page 5 too so the pages behave alike.
- **Page 8 after a 3rd wrong tap (row 69):** with no 3 × 5 moving in, the right tap moves on after page 3's 1.4 s (was 2.2 s).
- **The title page (rows 70 to 74):**
  - beside the girl the title is smaller and still over the middle of the table; at its old 68 px it would have had to move about 70 px to the left, off that middle;
  - her first blink comes early, 2.55 s in, so that she is alive at once; the 10 s are counted from the start of one blink to the start of the next;
  - the title is gold and plum, not the reference's brown, which goes dull on this lilac wall;
  - the digits are the lesson's own navy and the signs a deep rust that goes with the wood, on the tabletop in front of the plates; Figma's frame has no digits, so their size, colours and place are mine;
  - where the browser refuses sound the page waits, still, for the first tap (it used to play once in silence);
  - the light that passed over the title went with the second bounces, so that its words move once and nothing else does;
  - the voice does not say the numbers: 3 + 3 + 3 = 9 is on "जोड़ की मदद", 3 × 3 = 9 on "गुणा करना सीखेंगे";
  - the speaker plays the animation again with the line.
- **Page 1 (row 89):**
  - "a little more faster" was taken as 1.4 times: at that pace the seeds can still be counted one by one, and her steps stay a walk;
  - the 3s come out of their own pots on line 6, when the voice speaks of the number in each pot;
  - the grid paper has Figma's own shade there (#F6FBFF, it was #F2F7FA).
- **Page 2 (row 91):**
  - the 4s come out from behind their own blazers on line 6, when the voice speaks of the number on each, and only below them;
  - the grid paper keeps its shade (#F2F7FA): the two frames have it over most of the card.
- **Page 2 (row 93):**
  - how far each step goes is mine: Figma has only the first and the last place. With the 4s the group is in the middle of the card; with = 20 it is as far above the last place as page 1's sum is, clear of the bird.
- **Page 3 (row 92):**
  - the options stay where they were, because the frame shows none and the rest was to stay the same. The trays now stand wider apart, so the outer two options are about 70 px nearer the middle than their trays;
  - the 10 s are counted from when the toys have come to rest; a voice line, or the reminder after 12 s of stillness, can make the wait longer;
  - the first rocking comes on "खिलौनों" in the opening line, so that the child sees it early;
  - the bird in the title's circle is the lesson's own talking one, not the frame's still picture, and the speaker stays, as on the other pages.
- **Page 3 (row 95):**
  - the three pictures came in the order purple, maroon, green. On the page they stood green, maroon, purple, as in Figma 805-4092 and as the trays they replaced (replaced the same day: maroon, green, purple, row 96);
  - the options are 53 px above their line on pages 4 to 8 (y 608). On that line they were close to the bottom edge, and the gaps above and below the trays were uneven.
- **Page 5 (row 98):**
  - the steam goes on all the time, unlike page 3's toys, which rock only every 10 s or more: steam from hot food does not stop and start, and this is faint enough not to draw the child away from the question;
  - it has no sound, as none was asked for.
- **Page 6 (row 100):**
  - the frame shows neither the options nor 8 + 8: their places and colours are mine, and so is the place of "2 बार 8" and 2 × 8 below the +;
  - on "हर ट्रे में 8 अंडे हैं।" only the trays glow, as asked on 2026-12-26 (row 80), although this request speaks of the eggs too. The eggs light up on "अंडों" in the opening line, and on "8 के" in the hint, the answer and the praise;
  - the eggs' rocking, their hop at the right answer and the two new sounds are my additions;
  - the bird in the title's circle is the lesson's own talking one, not the frame's still picture, and the speaker stays, as on the other pages.
- **Page 7 (row 104):**
  - the frame shows neither the options nor 8 + 8 + 8: their places and colours are mine, and so is the place of "3 बार 8" and 3 × 8 below the middle garland;
  - the flowers of a garland light up together, never one by one, and on "हर माला में" the garlands only glow softly, without a pop, as asked for pages 6 and 8 (rows 80 and 86);
  - the rail sliding out from behind the title bar, the sway while the page waits, the swing at the right answer and the two new sounds are my additions;
  - the bird in the title's circle is the lesson's own talking one, not the frame's still picture, and the speaker stays, as on the other pages.
- **Bundle housekeeping:** removed the stale `_review_notes.json` and `_review_overview.json` (old 25-screen deck inputs; copies are in `_revise_backup/`). The card version moved to 0.2 and `signals_expected` now lists the new mechanics.

## Observations — noticed, NOT changed

- **Feedback PPT standard lines:** the template suggests a standard title line ("नमस्ते दोस्त! मैं हूँ स्विफ्टी! आज हम -------- सीखेंगे।") and standard end lines. Three of the end lines are in tum register; "शाबाश! आपने कर दिखाया।" is aap. The game keeps the reviewer's own title and celebration VO; switch if the standard lines are wanted.
- **Lead's contract vs this tutorial:** the lead's 3-phase contract ("tutorial = autonomous, never a test") conflicts with this review's interactive tutorial (row 5).
- **"डालो" chip:** the MAKE_SET goal chip says "डालो" (engine text, tum) in an aap game.
- **Nudge target:** the STORY_QUESTION idle hand points at the "फिर से सुनिए" chip, not at the options (engine).
- **Thin margins:**
  - G4's 13-cell number path fits with about 1.5% margin each side.
  - P5's seedling picture is small (300×180 slot).
  - Sort cards are 72 px with 16 px labels.
- **Shared clip:** `vo_total_3` "कुल 3।" is shared by T1 (3 seeds) and G1a (3 strings).
- **🔊 lock (carried over):** tapping 🔊 mid-voice on a teaching screen can leave आगे locked (play() drops onEnd).
- **Kit tooling:**
  - the skill's `build_dist.py` only looks in `KG/`, so the factory's own copy (which knows G3) was used;
  - `loader.gif` was copied into dist by hand (known kit bug).

## EAR-CHECK (stand-in audio — a human must listen before release)

Every voice clip is the Windows Kalpana stand-in voice (no GEMINI_KEY on this machine). Clips generated in this run (64):

vo_landing, vo_t1, vo_try_t1, vo_ok_bahut, vo_total_3, vo_t2, vo_q_t3a, vo_hint_t3a, vo_reveal_t3a, vo_cr_t3a,
vo_q_t3b, vo_hint_t3b, vo_reveal_t3b, vo_cr_t3b, vo_t3c, vo_q_t4, vo_try_t4, vo_cr_t4, vo_t5a, vo_q_t5b,
vo_hint_t5b, vo_reveal_t5b, vo_cr_t5b, vo_q_g1a, vo_q_g1b, vo_try_g1b, vo_q_g2, vo_try_g2, vo_q_g3, vo_try_g3,
vo_g3b, vo_q_g4, vo_try_g4, vo_q_g5a, vo_hint_g5a, vo_reveal_g5a, vo_cr_g5a, vo_q_g5b, vo_hint_g5b, vo_reveal_g5b,
vo_cr_g5b, vo_q_p1, vo_hint_p1, vo_reveal_p1, vo_cr_p1, vo_q_p2, vo_hint_p2, vo_reveal_p2, vo_cr_p2, vo_q_p3,
vo_hint_p3, vo_reveal_p3, vo_cr_p3, vo_q_p4, vo_q_p5, vo_hint_p5, vo_reveal_p5, vo_cr_p5, vo_q_p6, vo_hint_p6,
vo_reveal_p6, vo_cr_p6, vo_reveal_dekhiye, vo_well_done

Also: `assets/t1/sfx_t1_step.wav` (page 1's footstep, synthesized) and `assets/t1/sfx_t1_rustle.wav` (page 1's packet rustle, cut from `eaglaxle-paper-2-453400.mp3`), new on 2026-12-15.

Also: `assets/t2/sfx_t2_stitch.wav` (page 2's thread pull, synthesized), new on 2026-12-15 (row 47). Page 2's footsteps are page 1's step, played deeper.

Also: `assets/t2/sfx_t2_needle.wav` (page 2's needle going through a button's holes, synthesized), new on 2026-12-15 (row 48).

Also: `assets/t1/sfx_t1_heel1.wav` … `sfx_t1_heel4.wav` (Pari's heel steps, cut from the user's `freesound_community-walking-in-heels-95578.mp3`), new on 2026-12-18 (row 64). Since then `assets/t1/sfx_t1_step.wav` is used only for page 2's tailor.

Also: `assets/Audio/vo_landing.wav` (the title page's greeting, the user's audio_1.wav, row 70) and `assets/Audio/vo_pt_tutorial.wav` (the screen after the play button, mt03a01l02s07-file2's clip, row 73), both new on 2026-12-26. They are recordings to keep: do not replace them when the VO is regenerated.

Also: `assets/t3a/sfx_t3a_rock.wav` (page 3's rocking toys, made from page 2's recorded steps), new on 2026-12-29 (row 92).

Also: `assets/t4/sfx_t4_trays.wav` and `assets/t4/sfx_t4_eggs.wav` (page 6's trays set down and its eggs' ticks, made from the lesson's own recorded steps, heels and rustle), new on 2026-12-29 (row 100).

Also: `assets/t5/sfx_t5_hang.wav` and `assets/t5/sfx_t5_sway.wav` (page 7's garlands hung, and their rustle as they sway, made from `prmodrai-wheats-408198.mp3`, `freesound_community-whoosh-6316.mp3` and page 2's step), new on 2026-12-30 (row 104).

Also: `sfx_celebrate.mp3`, a synthesized stand-in chime (no longer used since row 87: the celebration has mt03a03l03s03's own `sfx_celebrate.ogg`, and its voice `vo_cel_shabash.wav`, a recording to keep). Regenerate all VO with `gen_tts.py card.json --voice Kore --ext mp3` once a key is set.
