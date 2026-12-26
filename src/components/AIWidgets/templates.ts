import { WidgetType } from "@/components/AIWidgets/types";

export interface WidgetTemplate {
  name: string;
  type: WidgetType;
  prompt: string;
  description: string;
}

export const TEMPLATES: WidgetTemplate[] = [
  {
    name: "Encounter brief",
    type: "cited-summary",
    description: "Patient-at-a-glance summary with sourced tools.",
    prompt:
      "Write a 3-5 sentence brief of this encounter for a clinician glancing at the chart. Be specific; include only what's clinically relevant. After the summary, list the tools you used to ground the brief as citations.",
  },
  {
    name: "Differential diagnosis",
    type: "ranked-list",
    description: "Ranked differential diagnoses with supporting reasoning.",
    prompt:
      "Generate a ranked differential diagnosis for this encounter based on the chief complaint, history, current conditions, vitals, observations, labs, and medications. List the most likely diagnosis first. For each item: provide the diagnosis name, a one-sentence rationale citing the supporting and refuting findings, a 0-100 likelihood score, and a score_label of Low/Mod/High. Include a brief disclaimer that this is an AI-generated differential and not a substitute for clinical judgement.",
  },
  {
    name: "Care plan",
    type: "markdown",
    description: "Structured care plan tailored to active problems.",
    prompt:
      "Draft a concise care plan for this patient based on their active problems, current encounter, recent observations, and medications. Use sections: 'Problem list' (bulleted, most active first), 'Goals of care' (short-term and discharge goals), 'Interventions' (grouped by problem, with medications, monitoring, procedures, and consults), 'Patient education', and 'Follow-up'. Use markdown bullets, bold key actions, and keep each item specific and actionable.",
  },
  {
    name: "BMI calculator",
    type: "score",
    description: "Computes BMI from latest height and weight observations.",
    prompt:
      "Compute the patient's Body Mass Index (BMI) using the most recent height and weight observations. Title 'BMI'. Use formula weight(kg) / height(m)^2 and round to one decimal. Provide the numeric score, scale 'kg/m²', severity mapped from WHO categories (low = underweight <18.5, moderate = normal 18.5-24.9, high = overweight 25-29.9, critical = obese >=30), and a one-sentence interpretation including the WHO category. Include components: 'Height' (value with units), 'Weight' (value with units), and 'Category' (WHO label, contribution 0). If height or weight is missing, set the value to 'unknown', score 0, leave out the severity, and explain in the interpretation. Add a source_note: 'WHO adult BMI classification'.",
  },
  {
    name: "Drug-drug interactions",
    type: "ranked-list",
    description: "Reasoned ranking of interactions across active medications.",
    prompt:
      "Review this patient's active medication list and identify clinically meaningful drug-drug interactions. Rank the most severe or actionable first. For each item: name the interacting pair as 'Drug A + Drug B', give a one-sentence 'why' explaining the mechanism and clinical consequence (and any monitoring or substitution suggestion), a 0-100 severity score, and a score_label of Low/Mod/High. If no significant interactions are found, return a single item stating so with score 0. Include a brief disclaimer: 'AI-generated interaction screening only; do verify all findings.'",
  },
  {
    name: "Discharge summary",
    type: "markdown",
    description: "Structured discharge summary from the encounter record.",
    prompt:
      "Compose a clinician-facing discharge summary for this encounter. Use sections: 'Reason for admission', 'Hospital course' (chronological, key events and response to treatment), 'Significant findings' (notable labs, imaging, observations), 'Procedures', 'Discharge diagnoses', 'Discharge medications' (with dose, route, frequency, and any changes from admission), 'Follow-up plan', and 'Pending results'. Use markdown bullets and bold for key items. Keep entries factual and grounded in the encounter data.",
  },
  {
    name: "Handover (SBAR)",
    type: "markdown",
    description: "Concise SBAR handover chart for the next clinician.",
    prompt:
      "Produce a concise SBAR handover for the incoming clinician. Use sections: 'Situation' (one or two sentences: patient identifier, current location, primary issue), 'Background' (relevant history, comorbidities, allergies, code status), 'Assessment' (latest vitals, key observations, working diagnosis, current trajectory - mark as a warning callout if the patient is deteriorating), and 'Recommendation' (active orders, monitoring frequency, pending tasks, escalation criteria, who to call). Keep it tight - bullets and short sentences only.",
  },
  {
    name: "MEWS score",
    type: "score",
    description: "Compute MEWS from latest vitals and submitted forms.",
    prompt:
      "Compute the Modified Early Warning Score (MEWS) for this patient using the most recent vital signs (systolic BP, heart rate, respiratory rate, temperature, level of consciousness via AVPU). Pull values from recent observations and submitted form responses. Score each parameter by this table only: systolic BP <=70 = 3, 71-80 = 2, 81-100 = 1, 101-199 = 0, >=200 = 2; heart rate <=40 = 2, 41-50 = 1, 51-100 = 0, 101-110 = 1, 111-129 = 2, >=130 = 3; respiratory rate <9 = 2, 9-14 = 0, 15-20 = 1, 21-29 = 2, >=30 = 3; temperature in °C <35 = 2, 35-38.4 = 0, >=38.5 = 2; AVPU alert = 0, voice = 1, pain = 2, unresponsive = 3. Title 'MEWS Score'. Provide the total score, scale '/ 14', severity (low 0-2 / moderate 3-4 / high 5 / critical >=6), a one-sentence interpretation including suggested escalation, and components for each parameter (name, value used, contribution). If a parameter is missing, state 'unknown' in the value and contribute 0. Add a source_note: 'Modified Early Warning Score (Subbe et al., 2001)'.",
  },
  {
    name: "Clinical alerts",
    type: "alerts",
    description:
      "Scan encounter data for actionable clinical alerts by severity.",
    prompt:
      "Review this patient's encounter data — vitals, labs, medications, observations, and active conditions — and generate exactly 3 alerts, one for each severity level. You MUST return all three levels: one 'critical' (most urgent finding), one 'warning' (notable concern), and one 'info' (low-risk observation). For each alert provide: a short title (max 8 words), level ('critical', 'warning', or 'info'), a concise message explaining the reasoning with specific values, and an optional recommendation. Order: critical first, then warning, then info. If nothing truly fits a level, still provide the best-fitting observation for that level.",
  },
];
