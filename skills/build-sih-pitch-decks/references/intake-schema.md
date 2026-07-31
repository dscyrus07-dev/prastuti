# SIH deck intake schema

Capture these fields before building. `title`, `problem_statement`, `solution`, and `audience` are required for planning; factual claims still require sources.

```json
{
  "mode": "idea-submission | finale-pitch | template-following | critique",
  "edition": "SIH year or event",
  "title": "project/idea name",
  "problem_statement": {
    "id": "",
    "title": "",
    "issuer": "",
    "theme": "",
    "category": "software | hardware",
    "official_url": ""
  },
  "team": {"id": "", "name": "", "strengths": []},
  "audience": ["primary user", "buyer/operator", "judge/issuer"],
  "current_state": {"workflow": [], "pain_points": [], "evidence": []},
  "solution": {"thesis": "", "modules": [], "differentiators": []},
  "technical": {
    "architecture": [], "data": [], "integrations": [],
    "deployment": "", "privacy_security": [], "failure_modes": []
  },
  "prototype": {
    "status": "concept | wireframe | working",
    "screenshots": [], "demo_url": "", "measured_results": []
  },
  "feasibility": {"dependencies": [], "risks": [], "mitigations": [], "pilot": ""},
  "impact": {"beneficiaries": [], "metrics": [], "calculation": "", "measurement_plan": ""},
  "sustainability": {"owner": "", "operating_model": "", "maintenance": "", "scale_path": []},
  "sources": [],
  "template_path": "",
  "output": {"format": ["pptx", "pdf"], "language": "English"},
  "constraints": []
}
```

Accept rough notes, codebases, Figma links, screenshots, survey files, research PDFs, and existing decks as inputs. Do not force the user to fill JSON manually; Codex may assemble it from supplied material.
