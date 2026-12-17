import { z } from "zod";

const shortText = z.string().min(1).max(180);

// Optional brief fields: the form always submits every key, so an empty or
// whitespace-only string — not just a missing key — must fall back to the
// placeholder. `.default()` alone only fires on `undefined`.
const defaulted = (max: number, fallback = "TBD") =>
  z
    .string()
    .max(max)
    .default(fallback)
    .transform((value) => (value.trim() ? value : fallback));

export const briefSchema = z.object({
  projectTitle: z.string().min(2).max(80),
  problemId: defaulted(40),
  problemTitle: z.string().min(10).max(500),
  organization: defaulted(120),
  theme: defaulted(100),
  category: z.enum(["Software", "Hardware"]),
  teamName: defaulted(80),
  teamId: defaulted(40),
  audience: z.string().min(3).max(500),
  solution: z.string().min(20).max(3000),
  technicalApproach: z.string().min(10).max(3000),
  feasibility: defaulted(2000),
  impact: defaulted(2000),
  sources: z.string().max(5000).default(""),
  templateSummary: defaulted(1000, "No template supplied"),
});

const sourceSchema = z.object({
  label: z.string().min(1).max(120),
  url: z.string().max(500),
  supports: z.string().min(1).max(180),
});

export const deckSchema = z.object({
  deckTitle: z.string().min(2).max(90),
  visualDirection: z.object({
    primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    background: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    rationale: z.string().min(1).max(180),
  }),
  slides: z.tuple([
    z.object({
      kind: z.literal("cover"),
      claim: shortText,
      subtitle: shortText,
    }),
    z.object({
      kind: z.literal("solution"),
      claim: shortText,
      thesis: z.string().min(10).max(320),
      painPoints: z.array(shortText).min(2).max(4),
      differentiators: z.array(shortText).min(2).max(4),
    }),
    z.object({
      kind: z.literal("technical"),
      claim: shortText,
      components: z.array(z.object({
        id: z.string().min(1).max(24),
        label: z.string().min(1).max(60),
        detail: z.string().min(1).max(120),
        role: z.enum(["user", "client", "service", "model", "data", "external"]),
      })).min(4).max(7),
      flows: z.array(z.object({
        from: z.string().min(1).max(24),
        to: z.string().min(1).max(24),
        label: z.string().min(1).max(40),
      })).min(3).max(8),
      prototypeSteps: z.array(shortText).min(3).max(5),
    }),
    z.object({
      kind: z.literal("feasibility"),
      claim: shortText,
      milestones: z.array(z.object({
        name: z.string().min(1).max(60),
        exitEvidence: z.string().min(1).max(120),
      })).min(3).max(5),
      risks: z.array(z.object({
        risk: z.string().min(1).max(100),
        mitigation: z.string().min(1).max(140),
      })).min(2).max(4),
      viabilityNote: z.string().min(1).max(240),
    }),
    z.object({
      kind: z.literal("impact"),
      claim: shortText,
      metrics: z.array(z.object({
        value: z.string().min(1).max(28),
        label: z.string().min(1).max(70),
        basis: z.string().min(1).max(120),
      })).min(2).max(4),
      benefits: z.array(shortText).min(2).max(4),
      measurementPlan: z.string().min(1).max(260),
    }),
    z.object({
      kind: z.literal("research"),
      claim: shortText,
      sources: z.array(sourceSchema).min(1).max(10),
      knownGaps: z.array(shortText).min(1).max(5),
      closingNote: z.string().min(1).max(220),
    }),
  ]),
  qa: z.object({
    supportedClaims: z.array(shortText).min(1).max(8),
    assumptions: z.array(shortText).min(1).max(8),
    missingEvidence: z.array(shortText).max(8),
  }),
});

export const generationRequestSchema = z.object({
  apiKey: z.string().min(12).max(300),
  model: z.enum(["gpt-5.6-terra", "gpt-5.6-sol", "gpt-5.6-luna"]),
  brief: briefSchema,
});

export type DeckBrief = z.infer<typeof briefSchema>;
export type DeckPlan = z.infer<typeof deckSchema>;
