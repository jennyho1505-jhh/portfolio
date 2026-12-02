# Lab data dashboard

An interactive dashboard over five laboratory projects, 2023–2025. Live at
**[jennyho1505-jhh.github.io/portfolio/dashboard/](https://jennyho1505-jhh.github.io/portfolio/dashboard/)**.

Every value is read off a lab report I wrote or co-wrote. Nothing is simulated, and results
that contradicted the expected outcome are on the charts rather than left off them.

## What's here

| File | What it is |
|---|---|
| `index.html` | The page: markup, theme tokens, layout |
| `charts.js` | ~150 lines of SVG drawing primitives — scales, axes, rounded bars, tooltips |
| `figures.js` | The ten figures and the project filter |
| `data.js` | All thirteen tables as one JSON object, generated from the CSVs |
| `data/*.csv` | The source tables, one file each |
| `data/JennyHo_Lab_Portfolio_PowerBI.xlsx` | The same data as a Power BI–ready workbook with live formulas |

No build step, no dependencies, no chart library, no tracking. Open `index.html` and it runs.

## The data model

A star schema. `dim_project` (5 rows) sits at the centre; ten fact tables join to it on
`project_id`. `dim_technique` (23 rows) reaches projects through
`bridge_project_technique`, because the relationship is many-to-many.

```
fact_purification      fact_standard_curve
fact_kinetics          fact_patient_dilution
fact_expression   →  dim_project  ←   fact_fraction_screen
fact_purity_qc         fact_build_stage
fact_assay_panel       fact_outcome
                          ↑
                  bridge_project_technique
                          ↑
                    dim_technique
```

## The projects

| ID | Project | Lab | Year |
|---|---|---|---|
| P01 | Synthetic promoter library | Davey Laboratory (BIOC 3620) | 2024 |
| P02 | Antifreeze protein characterisation | Ewart Laboratory | 2025 |
| P03 | Aldolase purification and inhibition | BIOC 3700 | 2024 |
| P04 | Clinical diagnostic case study | BIOC 3300 | 2024 |
| P05 | Wheat genome extraction | BIOC 3400 | 2023 |

## Verification

Derived columns are recomputed from their inputs and checked against the source reports
before `data.js` is written — specific activity, yield, fold purification, fold induction,
and the Bradford least-squares fit (slope 0.716, intercept 0.416, R² 0.926). The build
fails rather than publishing a figure that disagrees with its report.

## Known limits

Stated on the page as well, because a dashboard makes numbers look more certain than they are:

- Most values are **n = 1**. Only the expression screen carries replicate standard deviations.
- Inhibition type is **undetermined** — Kₘ fell under all three inhibitors, against prediction.
- Every A260/A230 ratio sits **outside** the 2.0–2.2 window; one was never recorded.
- The Bradford curve is loose at R² = 0.926; derived concentrations inherit that scatter.
- The ice-work micrographs are labelled **stickleback**; a résumé line says winter flounder. Unresolved.

## Colour

Charts use a categorical palette validated for colour-vision deficiency separation,
lightness band, chroma and surface contrast in both light and dark mode. Series identity is
never carried by colour alone — every chart ships a legend, direct labels, or a table view.
