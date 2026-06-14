# Workspace Reorganization Plan

Generated on 2026-06-13.

## 1. Overview of the Project

This workspace appears to be a small business research and digital-growth proposal project focused on Saumitrey Computer, a computer repair business in Nehru Place, Delhi.

The project workflow looks like this:

1. Collect raw Google Maps/business listing data for Nehru Place computer repair shops.
2. Parse and rank the businesses by rating, review count, and digital presence opportunity.
3. Produce CSV/XLSX datasets for top leads and competitors.
4. Produce Markdown reports for lead analysis, Saumitrey's profile, SEO keywords, service opportunities, and a client proposal.
5. Export polished Word documents under `SAUMITREY COMPUTER/`.

Current top-level file groups:

- Raw/input data: `Nehru Place Computer repair shops RAW DATA.csv`
- Processed data: `opportunity_database.csv`, `competitors.csv`, `Top 20 businesses.xlsx`
- Scripts: `parse_csv.py`, `process_businesses.py`, `digital_audit.py`, `test.py`
- Working reports: `lead_report.md`, `gap_analysis.md`, `saumitrey_profile.md`, `seo_keywords.md`, `services_to_sell.md`, `proposal.md`
- Final/exported documents: `SAUMITREY COMPUTER/*.docx`

## 2. Current Problems

- The root folder mixes raw data, generated data, scripts, reports, exports, and throwaway test code.
- There is no README explaining the project purpose, data pipeline, or which files are source versus generated output.
- There is no clear separation between drafts, source material, and final client deliverables.
- Several files overlap heavily in purpose:
  - `gap_analysis.md`, `services_to_sell.md`, and `proposal.md` all describe Saumitrey's digital gaps and recommended services.
  - `lead_report.md`, `opportunity_database.csv`, `competitors.csv`, and `Top 20 businesses.xlsx` all represent slices of the same business analysis.
  - `parse_csv.py`, `process_businesses.py`, and `digital_audit.py` represent different stages of the same processing/audit tool.
- Some generated text has encoding issues, visible as corrupted checkmarks, cross marks, rupee symbols, comparison symbols, and replacement characters. The source files should be normalized to UTF-8 before final delivery.
- `test.py` only prints `Hello, World!` and does not appear to serve the project.
- The folder name `FALTU BUSINESS` is informal and does not describe the project clearly.
- The folder `SAUMITREY COMPUTER` contains final-looking Word documents, but its name is all caps and does not distinguish final exports from source reports.
- The `.docx` files are very similar in size and timing, suggesting they are related final exports or variants. Their contents should be reviewed manually before deciding whether both are needed.
- `digital_audit.py` contains placeholder web-search/web-fetch functions, so it is partly a future implementation rather than fully runnable production code.

## 3. Suggested Folder Structure

Recommended structure:

```text
saumitrey-digital-growth-project/
  README.md
  data/
    raw/
      nehru_place_computer_repair_shops_raw.csv
    processed/
      opportunity_database.csv
      competitors.csv
      top_20_businesses.xlsx
  scripts/
    parse_csv.py
    process_businesses.py
    digital_audit.py
  reports/
    research/
      lead_report.md
      gap_analysis.md
      saumitrey_profile.md
      seo_keywords.md
      services_to_sell.md
    proposal/
      proposal.md
  deliverables/
    saumitrey_computer_digital_blueprint.docx
    nehru_place_computer_business_analysis.docx
  archive/
    old_scripts/
    old_exports/
    scratch/
```

Optional cleaner structure if the project becomes client-facing:

```text
saumitrey-computer/
  01_data/
  02_scripts/
  03_analysis/
  04_proposal/
  05_deliverables/
  99_archive/
```

## 4. Duplicate Files

No exact duplicate files were found by SHA-256 hash.

Near-duplicates or strongly related files:

| Files | Relationship | Recommendation |
| --- | --- | --- |
| `opportunity_database.csv`, `lead_report.md` | Same top-20 opportunity analysis in data and report form. | Keep both, but store CSV under `data/processed/` and report under `reports/research/`. Treat the Markdown as generated from the CSV/script. |
| `competitors.csv`, competitor table inside `proposal.md`, competitor table inside `gap_analysis.md` | Same competitor dataset reused in different narrative documents. | Keep `competitors.csv` as source data. Consider regenerating tables in reports from this file to avoid drift. |
| `gap_analysis.md`, `services_to_sell.md`, `proposal.md` | Overlapping strategic recommendations. | Merge the strongest content into `proposal.md`; keep `gap_analysis.md` and `services_to_sell.md` as supporting research notes. |
| `saumitrey_profile.md`, Saumitrey section in `lead_report.md`, Saumitrey details in `proposal.md` | Same core business profile repeated across files. | Keep `saumitrey_profile.md` as the canonical source profile. Reference it when updating reports/proposals. |
| `parse_csv.py`, `process_businesses.py`, `digital_audit.py` | Related parsing/audit scripts at different maturity levels. | Consolidate into one maintained pipeline eventually. For now, classify `parse_csv.py` as early helper, `process_businesses.py` as current generator, and `digital_audit.py` as planned expanded audit tool. |
| `SAUMITREY COMPUTER/Saumitrey Computer Digital Blueprint.docx`, `SAUMITREY COMPUTER/Nehru Place Computer Business Analysis.docx` | Similar-size final Word exports created close together. | Keep both until manually reviewed. Rename and place in `deliverables/`; archive older versions after confirming which is final. |

## 5. Files That Should Be Archived

Recommended archive candidates:

- `test.py`: Scratch file; only contains `print("Hello, World!")`.
- `parse_csv.py`: Archive after confirming `process_businesses.py` fully replaced it.
- Older or alternate `.docx` exports inside `SAUMITREY COMPUTER/`: Archive any version that is not the final client deliverable.
- `Top 20 businesses.xlsx`: Archive or keep under `data/processed/` depending on whether it is a required deliverable. It appears to be an export of processed lead data rather than source data.
- Any future files matching temporary patterns such as `*.tmp`, `*.bak`, `*.old`, `*.orig`, `*.log`, `*.pyc`, or `__pycache__/`. None were found in the current scan.

Files that should not be archived yet:

- `Nehru Place Computer repair shops RAW DATA.csv`: This is the raw source dataset.
- `opportunity_database.csv`: This is the processed top-20 lead database.
- `competitors.csv`: This is a useful curated competitor subset.
- `proposal.md`: This is likely the main client-facing source document.
- `lead_report.md`: This is the main generated research report.

## 6. Naming Improvements

Recommended workspace/folder naming:

- Rename project folder from `FALTU BUSINESS` to `saumitrey-digital-growth-project` or `saumitrey-computer-digital-audit`.
- Rename `SAUMITREY COMPUTER` to `deliverables` or `deliverables/saumitrey_computer`.

Recommended file naming:

| Current Name | Suggested Name |
| --- | --- |
| `Nehru Place Computer repair shops RAW DATA.csv` | `nehru_place_computer_repair_shops_raw.csv` |
| `Top 20 businesses.xlsx` | `top_20_businesses.xlsx` |
| `lead_report.md` | `nehru_place_lead_report.md` |
| `gap_analysis.md` | `saumitrey_gap_analysis.md` |
| `saumitrey_profile.md` | `saumitrey_business_profile.md` |
| `seo_keywords.md` | `nehru_place_seo_keywords.md` |
| `services_to_sell.md` | `saumitrey_service_opportunities.md` |
| `proposal.md` | `saumitrey_digital_growth_proposal.md` |
| `Saumitrey Computer Digital Blueprint.docx` | `saumitrey_computer_digital_blueprint.docx` |
| `Nehru Place Computer Business Analysis.docx` | `nehru_place_computer_business_analysis.docx` |

Recommended script naming:

| Current Name | Suggested Role |
| --- | --- |
| `parse_csv.py` | `scripts/archive/parse_csv_initial.py` if superseded |
| `process_businesses.py` | `scripts/generate_lead_report.py` or `scripts/process_businesses.py` |
| `digital_audit.py` | `scripts/digital_audit_pipeline.py` once placeholder functions are implemented |
| `test.py` | Archive/delete after approval |

## 7. Recommended Next Steps

1. Create the folder structure shown above.
2. Move files into `data/`, `scripts/`, `reports/`, `deliverables/`, and `archive/`.
3. Decide which script is canonical:
   - Use `process_businesses.py` as the current working generator.
   - Keep `digital_audit.py` as the future richer audit pipeline.
   - Archive `parse_csv.py` if it is no longer needed.
4. Normalize all Markdown and CSV files to UTF-8 and fix broken symbols/currency characters.
5. Add a `README.md` documenting:
   - Project purpose.
   - File/folder structure.
   - How to regenerate `opportunity_database.csv` and `lead_report.md`.
   - Which files are final deliverables.
6. Treat the CSV files as canonical data sources and regenerate tables in Markdown from them when possible.
7. Merge overlapping recommendation content:
   - Use `saumitrey_profile.md` as the canonical business profile.
   - Use `gap_analysis.md` as supporting analysis.
   - Use `services_to_sell.md` as offer/package research.
   - Use `proposal.md` as the polished client-facing proposal.
8. Review both `.docx` files and mark one or both as final deliverables.
9. Add a simple `.gitignore` if this becomes a Git project, covering `__pycache__/`, `*.pyc`, temporary Office lock files, logs, and scratch exports.
10. After reorganizing, run the scripts once to confirm relative paths still work.
