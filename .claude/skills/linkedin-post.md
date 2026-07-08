# Skill: linkedin-post

Generate a new LinkedIn post in the DMS Limited brand voice and append it to `linkedin-posts/posts.json`.

## Usage

```
/linkedin-post [optional topic]
```

If no topic is provided, invent one grounded in the DMS Limited universe.

---

## Brand Context

**DMS Limited** (Denia Mind Spa Limited) is a satirical private company — five friends who've formalised their annual holiday to Denia, Spain into a mock professional services firm. The website is a parody of corporate culture, executed with genuine design craft.

**The five founding partners:**
- Paul Marsh (CLO) — says "Outrageous!", all advice without prejudice
- Jody Litchfield (CSLO) — undefeated in beach territory disputes, Final Boss of Benidorm, calls everyone "cocker"
- Adam Fennelly (CTO) — built the site, maintains WhatsApp at 100% uptime
- Jonathan Badger (CEDO) — fabricates garden gates as compensation (the Gate Standard)
- Daniel Wilson (CDO) — sole authority on brand, delivers "The Eric Draven Story" keynote annually

**Inside references available to use:**
- The Gate Standard (asset-backed currency, garden gates)
- The Denia offsite (annual strategic retreat, Mediterranean villa, pool)
- Benidorm (previous offsite, Jody's greatest achievement)
- The WhatsApp group (primary enterprise infrastructure)
- The 4-phase Delivery Framework: Convene → Deliberate → Deploy → Debrief
- NYSE: N/A, stock ticker DMS ▲ 420.69 (+6.9%)
- Zero revenue, ∞ synergy
- Dick magnet procurement (Q4 shortfall of 78%)
- The Buzzword Engine™
- "Limited by banter" (the constitutional standard)
- Rotating CEO (whoever last bought a round)

---

## Post Style Guide

Posts should be:
- **Shamelessly self-promotional** — every observation leads back to DMS's brilliance
- **Stereotypically LinkedIn** — hooks, short paragraphs, rhetorical questions, occasional emoji
- **Subtly satirical** — funny to people who know, plausible to people who don't
- **Focused on ONE small topic** — resist the urge to cram in multiple ideas

**Structure:**
1. Hook — humble-brag, fake revelation, or bold claim
2. 3–5 short paragraphs with LinkedIn-style line breaks
3. A "lesson" or "what we've learned" paragraph
4. Closing rhetorical question or CTA to the reader

**Tone markers:**
- Use corporate buzzwords naturally: synergy, alignment, scalability, learnings, headspace, pivot, framework
- Reference the team or Denia experience specifically
- Never be obviously jokey — play it straight

**Unsplash keywords:** 5 concrete, image-search-friendly terms that would find a relevant stock photo (e.g. "team meeting", "sunlit office", "strategy whiteboard", "beach at sunrise"). Avoid abstract terms.

---

## Output Format

Return a single JSON object matching this schema:

```json
{
  "id": <next integer after last post in posts.json>,
  "topic": "<one-line topic description>",
  "title": "<LinkedIn post headline>",
  "body": "<full post body with \\n\\n between paragraphs>",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
  "scheduledDate": "<date 7 days after the last scheduledDate in posts.json, formatted YYYY-MM-DD>"
}
```

After generating the object:
1. Read `linkedin-posts/posts.json`
2. Find the last post's `scheduledDate` and add 7 days to get the new `scheduledDate`
3. Append the new object to the array
4. Write the updated array back to `linkedin-posts/posts.json`
5. Show the new post to the user in a readable format

**Note:** There is no `publishedAt` field. Publishing is handled by the API route at `src/app/api/linkedin/publish/route.ts`, which matches posts by `scheduledDate === today`.

---

## Example

**Invocation:** `/linkedin-post sun cream procurement strategy`

**Output post:**
```json
{
  "id": 31,
  "topic": "Sun cream procurement — operational preparation",
  "title": "We've never run out of SPF. This is not an accident.",
  "body": "Preparation is the difference between a successful offsite and a medical incident.\n\nAt DMS Limited...",
  "keywords": ["sunscreen", "beach preparation", "operational planning", "summer strategy", "supply chain"]
}
```
