# Saumitrey Digital Growth Project

This workspace contains research, data processing scripts, analysis reports, proposal material, and final deliverables for a digital-growth audit of Saumitrey Computer in Nehru Place, Delhi.

## Folder Structure

- `data/`: Raw and processed business datasets.
- `scripts/`: Active Python scripts used to parse data and generate lead reports.
- `reports/`: Markdown research notes and proposal source documents.
- `deliverables/`: Client-facing Word documents and final exports.
- `docs/`: Project documentation and reorganization notes.
- `archive/`: Preserved uncertain, scratch, old, or superseded files. Nothing has been deleted.

## Main Workflow

1. Keep original source data in `data/raw/`.
2. Generate or update processed datasets in `data/processed/`.
3. Use `scripts/generate_lead_report.py` for the current report-generation workflow.
4. Use `reports/research/` as supporting analysis.
5. Use `reports/proposal/` as the source for client-facing proposal content.
6. Store exported documents in `deliverables/`.

## Important Notes

- `scripts/digital_audit_pipeline.py` is a future expanded audit pipeline and still contains placeholder web-search functions.
- `archive/` contains preserved files that may be old, experimental, or uncertain.
- Some original generated files may contain encoding artifacts. Normalize to UTF-8 before preparing final client documents.

