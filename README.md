# Jenny Ho — Research Portfolio

A single-page research portfolio covering work in regulated laboratory
environments and five university laboratory projects in biochemistry and
molecular biology.

**Live site:** https://jennyho1505-jhh.github.io/jennyhoportfolio/

## Contents

| Section | Subject |
|---|---|
| Work experience | Sentrex Health Solutions · Drumlin Plasma Inc |
| Davey Lab | Synthetic promoter library — construct design, assembly, cloning, repressor characterisation |
| Ewart Lab | Winter flounder antifreeze proteins — purification and ice-crystal morphology screening |
| BIOC 3700 | Aldolase purification and enzyme inhibition kinetics |
| Additional work | BIOC 3300 clinical diagnostics · BIOC 3400 wheat genome · DSSLP science communication |
| Techniques, Credentials, Résumé | Capability matrix, certifications, one-page CV |

Every section links to the source report, presentation or poster it was
written from. Those documents are in `docs/` as page images and open in an
in-page viewer — 109 pages across seven documents.

## Structure

```
index.html     the whole site: markup, styles and scripts in one file
docs/          source document pages and micrographs (JPEG)
.nojekyll      serve docs/ verbatim on GitHub Pages
```

No build step and no dependencies. Fonts load from Google Fonts; everything
else is local. Open `index.html` directly, or serve the folder.

## Publishing on GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
