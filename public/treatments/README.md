# Treatment hero photographs

Drop a file here named after the treatment slug and the next build picks it up.
Nothing to wire.

    public/treatments/profhilo.jpg
    public/treatments/botox.jpg
    public/treatments/hydrafacial.jpg

Accepted extensions, in order of preference: `.jpg`, `.jpeg`, `.png`, `.webp`.

## The twelve slugs

| Slug | Treatment |
| --- | --- |
| `profhilo` | Profhilo |
| `jalupro` | Jalupro |
| `mesotherapy` | Mesotherapy |
| `botox` | Botox |
| `fillers` | Dermal Fillers |
| `iv-revitalife` | IV Revitalife — *has a photo* |
| `laser-hair-removal` | Laser Hair Removal — *has a photo* |
| `rf-microneedling` | RF Microneedling |
| `hydrafacial` | HydraFacial |
| `weight-loss` | Medical Weight Loss — *has a photo* |
| `prp-hair-restoration` | PRP Hair Restoration |
| `hair-mesotherapy` | Hair Mesotherapy |

The three marked above already use the homepage carousel crops, listed in
`EXPLICIT_PHOTO` in `components/treatment-team.tsx`. A file dropped here will
**not** override those — remove the entry from that map first if you want it to.

## What the image needs to be

The page does the blending, so supply a plain photograph — no gradient, no
overlay, no text baked in. At render the hero applies:

- a crop to the right-hand 42% of the panel (`object-fit: cover`),
- a left-to-right gradient that fades the photo into the navy panel, so the
  edge nearest the copy disappears rather than ending on a hard line,
- the gold arc between copy and photograph.

That means:

- **Subject to the right of centre.** The left third is covered by the fade.
- **Landscape or square both work.** Roughly 3:2 or wider is ideal; a square
  portrait crops acceptably.
- **Darker or neutral backgrounds blend best.** A bright white studio
  background will show a visible seam where the gradient ends.
- **At least 1400px wide**, so it stays sharp on a large screen.
- **No text or logos** — the page supplies the title, strapline and chips.

## After adding files

Rebuild (`pnpm build`) or redeploy. The lookup runs while pages are statically
generated, so a file added to a running server will not appear until the next
build.
