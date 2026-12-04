import type { Route } from "./+types/work.knowledge-engine"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { Container } from "~/components/site/container"
import { SectionHeading } from "~/components/site/section-heading"
import { MetricTable } from "~/components/site/metric-table"
import { Callout } from "~/components/site/callout"
import { Pipeline } from "~/components/site/pipeline"
import { ProjectNav } from "~/components/site/project-nav"
import { projectBySlug } from "~/data/projects"
import { profile } from "~/data/profile"

const project = projectBySlug("knowledge-engine")

export function meta(_: Route.MetaArgs) {
  return [
    { title: `${project.title} — ${profile.name}` },
    { name: "description", content: project.summary },
  ]
}

const ragas = [
  { metric: "Faithfulness", score: "0.90", meaning: "Answers are grounded in the retrieved sources" },
  { metric: "Context recall", score: "0.87", meaning: "Retrieval surfaces the ground-truth passage it needs" },
  { metric: "Answer relevancy", score: "0.80", meaning: "Answers address the question actually asked" },
  { metric: "Context precision", score: "0.75", meaning: "Retrieved context is on topic rather than noise" },
  { metric: "Adversarial refusal", score: "5 / 5", meaning: "Out-of-scope questions declined rather than bluffed" },
]

export default function KnowledgeEngine() {
  return (
    <>
      <PageHeader
        back={{ to: "/#work", label: "Work" }}
        title={project.title}
        summary={project.summary}
        meta={[
          { label: "Context", value: "HackXplore hackathon, 2026, team project" },
          { label: "Domain", value: "Two-stroke engine manuals, theses, spec sheets" },
          { label: "Languages", value: "German and English, one stack, no translation step" },
          { label: "Eval set", value: "35 questions · 20 EN / 15 DE · 5 adversarial", mono: true },
          { label: "Corpus", value: "122 chunks · graph 1,313 nodes / 1,124 edges", mono: true },
          { label: "Stack", value: project.stack.join(" · ") },
        ]}
      />

      <Prose>
        <h2>The problem</h2>
        <p>
          Two-stroke engines are still what you find in motorsport, small appliances and classic
          vehicles, and the knowledge needed to maintain and tune them has never been written down
          in one place. It sits in scanned manuals, a diploma thesis, spreadsheets of fuel data,
          forum threads and the heads of a few experts, in German and in English. The hackathon
          brief asked for an AI system that could collect that material, structure it, and answer
          questions from it reliably.
        </p>
        <p>
          The hard requirement was the word <em>reliably</em>. A chatbot that answers everything
          confidently is worse than no chatbot on a technical subject, because the wrong jet size
          or the wrong fuel ratio costs an engine. So the system had to be measured, and it had to
          know when to refuse.
        </p>

        <h2>Ingestion</h2>
        <p>
          Documents arrive as PDF, XLSX, DOCX or a URL. Digital PDFs are parsed directly; scanned
          pages fall back to Gemini 2.5 Flash as an OCR layer that understands tables and
          multi-column layouts. Each document is chunked at 1,024 tokens, embedded, and written to
          a shared ChromaDB collection so a single query spans every source rather than one file at
          a time.
        </p>
        <p>
          Alongside the vector store, an extraction pass builds a knowledge graph in networkx:
          1,313 nodes and 1,124 edges linking parts, specifications and procedures across
          documents. That is what lets the system answer questions whose evidence is spread across
          three files, which chunk retrieval alone cannot do.
        </p>
      </Prose>

      <Container className="mt-14">
        <SectionHeading title="Retrieval" aside="One query, five stages" className="mb-6" />
        <Pipeline
          stages={[
            { label: "Dense", detail: "BGE-M3 embeddings, multilingual, run locally", figure: "1,024-token chunks" },
            { label: "Sparse", detail: "BM25 over the same chunks, for exact part numbers and German compound nouns" },
            { label: "Fuse", detail: "Reciprocal Rank Fusion, pure rank arithmetic, no LLM in the loop", figure: "15 candidates" },
            { label: "Rerank", detail: "bge-reranker-v2-m3 cross-encoder orders the pool", figure: "top 8 to context" },
            { label: "Generate", detail: "Mistral Small 3.2 (24B) answers in the question's language, citing sources" },
          ]}
        />
        <p className="mt-5 measure text-[15.5px] leading-[1.7] text-foreground/90">
          Dense retrieval handles paraphrase. BM25 handles the things embeddings blur, like a jet
          size, a part number, or <em>Schallgeschwindigkeit</em>. Fusing the two by rank rather than
          by score means neither retriever's scale dominates, and the reranker fixes the ordering
          before anything reaches the model. When the corpus has no answer, a Tavily web search is
          allowed in, and anything it contributes is flagged separately in the interface.
        </p>
      </Container>

      <Prose className="mt-14">
        <h2>Measuring it</h2>
        <p>
          Every change to retrieval ran against the same 35-question evaluation set with RAGAS,
          judged by Gemini 3.1 Flash Lite. Thirty questions have ground-truth answers with source
          document and page. Five are adversarial: four-stroke or off-topic questions the system
          must decline. Each run writes a timestamped JSON and CSV, so the numbers below are
          reproducible rather than remembered.
        </p>

        <MetricTable
          columns={[
            { key: "metric", label: "Metric" },
            { key: "score", label: "Score", align: "right" },
            { key: "meaning", label: "What it measures" },
          ]}
          rows={ragas}
          highlight={(r) => r.metric === "Faithfulness"}
          caption="RAGAS 0.3.2, run 2026-06-27. RAG-quality metrics are averaged over the 30 answerable questions; the 5 adversarial questions are scored by refusal rate, since a correct refusal grounds no claims."
        />

        <Callout label="The tuning that mattered">
          <p>
            Narrowing the rerank candidate pool from 30 to 15 both cut latency and lifted
            faithfulness from 0.81 to 0.90, confirmed by re-running the identical evaluation set.
            Fewer, better-ordered passages gave the model less to get wrong. That is the kind of
            change you only make with confidence when the eval harness calls the same retrieve and
            generate functions as production.
          </p>
        </Callout>

        <h2>Engineering</h2>
        <p>
          The service is a FastAPI application behind uvicorn, with a Redis answer cache, retry
          logic around the model calls, a per-request cost tracker, structured logging and Sentry.
          CI runs ruff, mypy, 68 unit tests and a Docker build on every push; a separate workflow
          runs the RAGAS evaluation. The front end is React with Vite, streaming answers, with
          web-sourced content visually separated from corpus-sourced content so a reader always
          knows which is which.
        </p>

        <h2>My part</h2>
        <p>
          Two things. First, the <strong>data preprocessing</strong> that feeds the engine: getting
          the mixed corpus of PDFs, a diploma thesis, spreadsheets and Word documents, in German and
          English, into clean, consistently chunked text that the embedder and the BM25 index could
          both work from. Garbage at this stage shows up directly as hallucination at the end, which
          is why the faithfulness number above depends on it.
        </p>
        <p>
          Second, the <strong>evaluation set</strong>: the 35 questions with ground-truth answers,
          source document and page number, tagged by language, difficulty and category, including
          the five adversarial questions designed to be refused. Every retrieval change the team
          made was judged against this set, so it is the thing that turned "seems better" into
          0.81 → 0.90.
        </p>

        <Callout label="Credit">
          <p>
            A hackathon team project. The repository is under{" "}
            <strong>Avishkar Sanjay Potale</strong>'s name, who led the retrieval and serving
            layers.
          </p>
        </Callout>

      </Prose>

      <ProjectNav slug={project.slug} />
    </>
  )
}
