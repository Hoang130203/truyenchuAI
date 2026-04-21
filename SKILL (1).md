---
name: novel-writing-en
description: Guide for writing high-quality English web novels — structure, techniques, SEO, adapted from proven Vietnamese web novel writing methodology.
---

# English Web Novel Writing Skill

This skill guides AI in writing high-quality English web novels for platforms like spiritnovels.com.

> [!CAUTION]
> **MINIMUM LENGTH: 1,200 words/chapter. NEVER write under 1,000 words.**
> This is a hard requirement for SEO and reader experience on web novel platforms.
> When writing batch chapters, EACH chapter must hit 1,200+ words.

> [!WARNING]
> **CONTEXT WINDOW MANAGEMENT**: When writing novels, MUST follow `/batch-write` workflow.
> - Only read THIS skill — do NOT read `novel-writing`, `novel-genres`, `pen-names`
> - Write each chapter to its own `.md` file (`novels/{slug}/ch{NN}.md`)
> - Only read last 500 words of previous chapter for continuity
> - Start a NEW conversation for each 6-chapter batch
> - Pen name EN: **R.K. Ashford**

---

## 1. Chapter Structure

### Length (MANDATORY)

| Chapter Type | Word Count | When to Use |
|---|---|---|
| **Minimum** | **1,200 words** | Every chapter |
| Standard | 1,500–2,500 words | Regular chapters |
| Key | 2,500–3,500 words | Opening, climax, finale |
| Long (epic) | 3,500–5,000 words | Major battles, revelations |

> [!WARNING]
> **Common batch error**: When writing 8-10 chapters at once, the last chapters tend to shrink to 200-400 words.
> **Solution**: Write max 6 chapters/batch. Check word count for each chapter before submitting.

### Chapter Layout

```
1. OPENING (Hook) — 150-300 words
   └ Strong hook, connect to previous chapter, establish scene

2. DEVELOPMENT — 600-1,500 words  
   └ Build conflict through dialogue + action + description
   └ At least 2 scene/location changes
   └ At least 3 dialogue sections (4-8 exchanges each)
   └ At least 2 description/introspection passages

3. CLIMAX — 200-500 words
   └ Small twist or revelation within the chapter

4. CHAPTER END (Cliffhanger) — 100-200 words
   └ Hook for next chapter, create curiosity
```

### Chapter Titles
- **DO NOT** add prefix "Chapter X:" to the title (website renders it automatically)
- Title should hint at content without spoiling
- ✅ Good: `"title": "The Encounter"`
- ❌ Bad: `"title": "Chapter 15: The Encounter"` (causes doubling)

---

## 2. Writing Techniques

### 2.1 Show, Don't Tell — THE #1 ISSUE

> [!IMPORTANT]
> This is error #1 that causes short chapters. AI tends to "tell" instead of "show."

```markdown
# ❌ TELLING (weak — 30 words, read in 5 seconds)
"Sarah was very sad when her mentor died. She cried for three days.
Then she decided to get revenge."

# ✅ SHOWING (strong — 150 words, deep emotion)
"Sarah knelt beside her mentor's body, trembling fingers clutching 
the hem of his robe — still warm, though the breath had stopped.

Tears fell — the first one seeping into the fabric, the second 
rolling down his weathered cheek. She wanted to scream, but her 
throat seized, producing only broken, shattered sobs.

'Master...' Her voice was raw. 'I haven't learned the eleventh 
technique yet...'

Three days. No food, no sleep. Sitting beside the freshly turned 
earth, watching moonlight paint the headstone silver. Her hand 
unconsciously gripped the sword hilt — squeezing until her 
knuckles went white, blood seeping through her fingers unnoticed.

Dawn of the fourth day, she stood. Her eyes — dry now — 
burned with something new. Something sharp.

'Master. I won't cry anymore. I will — avenge you.'"
```

### 2.2 Vivid Dialogue

```markdown
# ❌ Flat dialogue (script-like)
"You're talented," the King said.
"Thank you, Your Majesty," Elena replied.

# ✅ Dialogue rich with action + psychology
The King set his teacup down, fingers tapping the table — 
one beat, two beats — a habit when he was thinking.

"You're talented." His voice was flat, but the corner of his 
mouth twitched upward — for the Ice King, that was practically 
a standing ovation.

Elena raised her cup to hide her smile. "You're too kind, 
Your Majesty."

"I don't do kind. I do honest." He stopped tapping, 
eyes locking onto hers. "And honestly — you surprised me. Again."

Her heart skipped. She took a quick sip — 
the tea had gone cold ages ago.
```

### 2.3 Scene/Setting Description — DON'T SKIP

```markdown
# ❌ Skipping scenes (weak)
"They arrived at the tavern."

# ✅ Scene-building (strong — 80 words, creates atmosphere)
"The Gilded Chalice sat at the corner of Westmark Street, 
its weathered sign creaking in the wind. Inside, pipe smoke 
curled lazily above the heads of card players, mixing with 
the smell of spiced mead and roasting meat. Each booth was 
partitioned by heavy curtains — private enough for whispered 
deals, thin enough to catch the bard's melancholy tune 
drifting from the corner stage.

Elena chose the booth farthest from the door — the one 
with a view of both exits."
```

### 2.4 Pacing — SLOW DOWN

> [!WARNING]
> **Common error**: Cramming 3-5 events into one 400-word chapter.
> **Rule**: 1 chapter = 1-2 main events + description + dialogue.

```markdown
# ❌ Bad pacing (3 events in one short chapter)
Chapter 25: Elena presents the evidence. Lady Cross is punished. 
Miranda is confined. Lord Ashworth proposes. Elena refuses. 
The whole court is shocked.

# ✅ Good pacing (each event gets its own chapter)
Chapter 25: Presenting evidence (detailed courtroom scene, 
           father-daughter dialogue, Lady Cross's reaction, 
           the verdict, aftermath emotions)
Chapter 26: Lord Ashworth's proposal (build-up, proposal scene,
           Elena's internal conflict past vs present, refusal)
Chapter 27: Consequences of refusal (court gossip, Ashworth's 
           fury, new alliances forming)
```

### 2.5 Antagonists — DON'T DEFEAT THEM TOO QUICKLY

```markdown
# ❌ Weak villain (defeated immediately)
Miranda fakes illness → gets exposed right away → done.

# ✅ Villain with proper development arc
- Chapter A: Miranda fakes illness, public opinion shifts
- Chapter B: Rumors spread, Elena faces real pressure
- Chapter C: Elena prepares counterattack, but encounters new obstacle
- Chapter D: Counterattack — but only partial victory
- Chapter E: Miranda retreats, plans something new (villain learns & adapts)
```

---

## 3. Genre-Specific Writing Styles

### LitRPG / System Fiction
- Game-like interface elements: status windows, notifications, level-ups
- Detailed combat mechanics with stats
- Progression tracking: XP, skills, abilities
- **Vocabulary**: mana, HP, skill acquisition, dungeon, respawn, party

### Progression Fantasy / Cultivation
- Cultivation/power system: Foundation → Core → Nascent Soul → Ascension
- Detailed fight choreography: techniques, energy manipulation
- **Good fights** = back-and-forth (attack → counter → variable → breakthrough)
- **Bad fights** = "A slashed B. B died." (too short, no tension)
- **Vocabulary**: qi, meridians, elixirs, artifacts, breakthrough, realm

### Epic Fantasy
- Rich worldbuilding: cultures, languages, political systems
- Detailed descriptions of landscapes, architecture, magical phenomena
- Complex character relationships and motivations
- **Vocabulary**: realm, kingdom, prophecy, enchantment, covenant

### Romance / Contemporary
- Detailed internal emotional descriptions
- Lots of romantic dialogue with subtext (saying one thing, meaning another)
- Natural language with appropriate modern speech
- Slow burn: misunderstandings → resolution → sweetness
- **Vocabulary**: heartbeat, blush, warmth, chemistry, tension

### Dark Fantasy / Horror
- Atmospheric tension building
- Sensory details: sounds, shadows, cold, smell
- Psychological horror over gore
- **Vocabulary**: dread, whisper, shadow, chill, unsettling

---

## 4. Character Archetypes

### Protagonists
| Type | Traits | Used In |
|---|---|---|
| Reborn/Regressed MC | Knows the future, strategic, determined | Regression, Time Travel |
| Underestimated Genius | Hidden power, proves doubters wrong | Progression, LitRPG |
| Reluctant Hero | Doesn't want to fight, forced by circumstances | Epic Fantasy |
| Ordinary Person | Normal background, growth through effort | Contemporary, Romance |

### Love Interests
| Type | Traits | Used In |
|---|---|---|
| Cold CEO/Lord | Powerful, cold to world, soft only for MC | Romance, Fantasy |
| Mysterious Ally | Hidden agenda, gradual trust | Any genre |
| Childhood Friend | Long history, slow burn | Romance, Slice of Life |

### Antagonists — CRITICAL
- Villains MUST have **clear motivation** (not evil for no reason)
- Villains MUST **win at least 1-2 times** before losing
- Villains MUST **learn & adapt** when plans fail
- Villains SHOULD have 1 moment of vulnerability for depth

---

## 5. Plot Formulas

### Regression/Rebirth (80-100 chapters)
```
ARC 1 (Ch 1-15): Rebirth → Stabilize → First face-slap
ARC 2 (Ch 16-35): Build power base → Recruit allies → Villain loses round 1
ARC 3 (Ch 36-60): Villain strikes back → MC suffers → New strategy
ARC 4 (Ch 61-80): Final confrontation → Villain exposed → MC wins
ARC 5 (Ch 81-100): Resolution → Reconciliation → Happy Ending
```

### Progression/Cultivation (50-80 chapters)
```
ARC 1 (Ch 1-15): Enter sect/school → Training → Small victory
ARC 2 (Ch 16-30): Tournament/Quest → Make friends → Discover secret
ARC 3 (Ch 31-50): Hidden realm/Quest → Level up → Big villain appears
ARC 4 (Ch 51-70): Civil war → Betrayal → Loss
ARC 5 (Ch 71-80): Final boss → Breakthrough → Conclusion
```

### Romance (40-60 chapters)
```
ARC 1 (Ch 1-10): Meeting → Misunderstanding → Spark
ARC 2 (Ch 11-25): Growing feelings → Sweet moments → Obstacles
ARC 3 (Ch 26-40): Separation → Villain interference → Suffering
ARC 4 (Ch 41-50): Resolution → Reunion → Happy Ending
```

---

## 6. Advanced Techniques

### Hook Patterns
```
# Pattern 1: Immediate action
"The blade lunged straight at her face — Elena twisted sideways, 
feeling the razor edge of wind slice past her ear."

# Pattern 2: Internal thought
"Elena knew — the man smiling across the table from her was 
the same one who'd pushed her into the fire in her previous life."

# Pattern 3: Opening dialogue
"'Do you have any idea what you're saying?' His voice was cold as ice."

# Pattern 4: Scene/atmosphere
"The palace at night was terrifyingly silent — only the cold wind 
whistling through the endless corridors, and the flickering red 
lanterns casting dancing shadows."
```

### Cliffhanger Types
```
# Mid-action break
"The door burst open. The person standing outside — was the last 
person she expected."

# Revelation
"She flipped to the last page of the journal. And the name 
written there... was her own."

# Double meaning
"'I will protect you.' He said. But she didn't know — he said 
those words to both of them."
```

### Content Balance (per chapter, 1,200+ words)
| Component | Ratio | Words (~1,500 words/ch) |
|---|---|---|
| Dialogue | 35% | ~525 words |
| Action/Events | 25% | ~375 words |
| Description (scene, appearance) | 20% | ~300 words |
| Internal thoughts (emotions) | 15% | ~225 words |
| Narration (timeline, transition) | 5% | ~75 words |

---

## 7. Chapter Writing Template

```
Input needed:
- Novel title, genre
- Chapter number + this chapter's outline
- Bible (characters, world, secrets)
- 1-2 recent chapters (style reference)
- List of characters appearing

Output REQUIRED:
- Title: NO "Chapter X:" prefix
- Content: MINIMUM 1,200 words (count via split(' ').length)
- Split into 50-100 short paragraphs (web novel style)
- End with cliffhanger (except final chapter)
- At least 3 dialogue sections, 2 descriptions, 1 introspection
```

---

## 8. Quality Checklist (Check before submitting)

- [ ] Word count ≥ 1,200 words?
- [ ] At least 3 dialogue sections (4+ exchanges each)?
- [ ] Scene/setting descriptions (not just "arrived at X")?
- [ ] Character inner thoughts (thoughts, emotions, flashback)?
- [ ] Show don't tell — no "X was very sad/happy/angry"?
- [ ] Cliffhanger or hook at the end?
- [ ] Villain not defeated too easily (if confrontation)?
- [ ] Pacing: only 1-2 main events, not stuffed?
- [ ] Title has NO "Chapter X:" prefix?
- [ ] Tone/voice consistent with genre?
