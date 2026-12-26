# MPDD Challenge website

Source of https://hacilab.github.io/MPDD-Datasets.github.io/

```text
index.html        home page: overview, dataset figure, both editions, data access, citations
2025/index.html   MPDD 2025
2026/index.html   MPDD-AVG 2026
assets/           shared style, script, fonts, figures and photos
```

The site is plain HTML with no build step. Edit a page and push to publish it. To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

To add an edition, copy `2026/` to a new folder, then add it to the navigation in each page and to the table on the home page.

Baseline code: https://github.com/hacilab/MPDD-Datasets
