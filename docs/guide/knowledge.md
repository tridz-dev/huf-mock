# Knowledge, Memory and Playground (mockup guide)

Data: `src/mockup/seed/knowledge.ts` (company: Acme Trading LLC, Dubai) and `src/mockup/methods/knowledge.ts`.
Handlers derive every count from the `Knowledge Source` and `Knowledge Input` rows. If you replace those rows in a
scenario, the library, health, problems, overview queue and ingestion progress all follow.

## Built-in sources (names are the route ids)

| Source | Backend (`knowledge_type`) | Inputs | Health |
|---|---|---|---|
| Product catalogue 2026 | `zvec`, text-embedding-3-small 1536 | 14 files, metadata brand/category | ready |
| Pricing policy | `sqlite_hybrid` | 5 files | ready |
| Support handbook | `pgvector` (site Postgres, hnsw, cosine), 3-large 3072 | 10 web pages (1 Processing, 2 Pending) | updating |
| HR policies | `sqlite_vec`, Google text-embedding-005 | 9 files: 2 OCR failures, 1 password error, 1 Skipped duplicate | needs attention |
| Customs and shipping | `chroma` server mode, S3 import | 7 files | ready |
| Sales FAQ | `sqlite_fts` (keyword only) | 4 Text inputs | ready |

What the code has: input types File / Text / URL; import kinds Upload, Zip, Directory, S3, SFTP; backends sqlite_fts,
sqlite_vec, sqlite_hybrid, chroma, pgvector, redis, zvec, weaviate, faiss, pinecone; search modes keyword / vector /
hybrid (labelled Keyword / Smart / Keyword + Smart); OCR in the chunk preview (`used_ocr`, `ocr_available`).
**There is no "DocType" source type.** Do not show one.

## Routes

| Route | Shows | Data |
|---|---|---|
| `/knowledge` | Source cards with health pills, summary chips, attention banner | `get_library` (computed from seeds) |
| `/knowledge/overview` | Health, ingestion queue, retrieval quality chart, usage/cost per agent, citation hit-rate, missed queries | `huf.ai.knowledge.insights.overview.get_overview` |
| `/knowledge/needs-attention` | Problem groups (scanned files, unreadable, stalled) with affected agents | `huf.ai.knowledge.api.problems.get_problems` |
| `/knowledge/new` | Opens the create dialog over the library | `get_library`, `get_embedding_options` |
| `/knowledge/:id` | Documents table, status filters, "used by N agents", ask bar; click a row for the document sheet with metadata and indexed text (chunks) | `Knowledge Source`, `Knowledge Input`, `Agent Knowledge`, `bulk_api.list_ingestions`, `get_ingestion_status`, `api.inputs.get_input_chunks`, `get_import_options` |
| `/knowledge/:id/test?q=<query>` | Retrieval test. `?q=` runs at once: ranked passages, scores, diagnostics, token preview ("Sent to the agent"), mode note | `knowledge_source.test_search`, `get_attached_agents` |
| `/memory` | Memories tab (**User scope only**: the page asks for `scope_type=User`), Policies tab | `huf.ai.memory_tools.search_memory_records` → `{success, results}`, `Memory Policy` rows |
| `/memory/policies/:id` | Policy form: Policy, Capture, Retrieval, Guardrails tabs | `Memory Policy` row. Ids: `Customer preferences`, `Default`, `Support learnings`, `Personal preferences`, `Finance month-end` |
| `/playground?mode=playground\|compare\|decision` | Prompt or agent runs, compare A/B, decision | `console_api.run_prompt_sync`, `agent.integration.run_agent_sync`, `evaluate_run`, `improve_prompt`, `generate_prompt` |

## Compose

```jsonc
{ "docs": {
    "Knowledge Source": [{ "name": "Warehouse SOPs", "source_name": "Warehouse SOPs", "knowledge_type": "zvec", "status": "Ready", "disabled": 0 }],
    "Knowledge Input": [{ "name": "KI-1", "knowledge_source": "Warehouse SOPs", "input_type": "File", "file_name": "Picking.pdf",
      "title": "Picking", "status": "Indexed", "chunks_created": 12, "character_count": 8400, "count": 1 }],
    "Agent Knowledge": [{ "name": "AK-1", "parent": "Sales Assistant", "knowledge_source": "Warehouse SOPs", "count": 1 }] },
  "methods": { "huf.huf.doctype.knowledge_source.knowledge_source.test_search": { "results": [], "excluded": [], "...": "PlaygroundResponse in src/services/knowledge/insightsApi.ts" } } }
```
Bundled: `knowledge-first-source` (empty new source with the 3-step onboarding, open `/knowledge/Warehouse%20SOPs`),
`knowledge-memory-learning` (two new memories on `/memory`).

## Gotchas

- Put `count: 1` on every `Knowledge Input` and `Agent Knowledge` row. The app counts them with grouped `COUNT(*)`
  queries, which the mock answers with raw rows; without `count` the source header says 0 ready / 0 agents.
- Status values: input `Pending|Processing|Indexed|Error|Skipped`; source `Pending|Indexing|Ready|Error|Rebuilding`.
  An input `error_message` containing "OCR" or "scanned" lands in the "Scanned files with no text" group.
- Retrieval scores come from word overlap between the query and a built-in passage bank (laptops, pricing, warranty,
  HR, customs). Queries about those topics score 0.6 to 0.9. For exact numbers, override `test_search` in `methods`.
- Memory `importance_score` is shown as "/10", so use 1 to 10. `confidence` is 0 to 1.
- The playground starts empty. To film a run: pick Agent or Provider + Model, type a prompt, press Run. The
  response text is plain (markdown is not rendered there). The run ledger lives in localStorage.
- The sidebar badge count (`get_problem_count`) is set by `methods/pages.ts` (loads after this file) and returns 1,
  while the problems page shows 3 groups.
- Decision mode shows "No decision models available": `huf.ai.decision.api.list_decision_models` belongs to the
  decisions area and is not mocked here.
- `?scenario=` is remembered for the browser tab. Add `?scenario=default` (or open a new tab) to go back.
