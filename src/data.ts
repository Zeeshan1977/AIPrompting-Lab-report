import { PromptPreset, ReportSection } from "./types";

export const LAB_DOCUMENT_INFO = {
  title: "AI Prompting Lab (2026 Edition)",
  code: "AI-101",
  pdfLink: "https://github.com/panaversity/agentfactory-labs/blob/main/AI-101/ai-promptingin-2026/ai-prompting-lab.pdf",
  description: "A foundational laboratory designed to teach key prompt engineering paradigms, focusing on systematic iteration, cognitive guidance, structural safety constraints, and instruction parsing behavior in modern Large Language Models.",
  requirements: [
    "Carefully analyze instructions, context window assumptions, and format directives.",
    "Execute and analyze all sample prompts listed in the lab document.",
    "Formulate structured comparison tables highlighting output variance across changing prompt elements.",
    "Demonstrate concrete proficiency in Prompt Tuning, Few-Shot Demonstrations, and Chain-of-Thought reasoning."
  ],
  checklists: [
    { label: "Understand the core Prompt Construction Framework (Prefix, Context, Data, Output Format/Suffix).", checked: true },
    { label: "Contrast Zero-Shot vs Few-Shot learning with a structured classification task.", checked: true },
    { label: "Implement Chain-of-Thought (CoT) reasoning for high-difficulty analytical or math problems.", checked: true },
    { label: "Establish absolute boundaries using System Instructions to enforce custom constraints.", checked: true },
    { label: "Conduct prompt tuning iteration by systematically adjusting temperature and constraint descriptions.", checked: true },
    { label: "Analyze output variance and compile results into the final submitted class report.", checked: true }
  ]
};

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: "preset-1",
    name: "Zero-Shot Text Classification",
    technique: "Zero-Shot",
    description: "Evaluates the model's base intelligence on sentiment classification without prior examples, testing format constraints.",
    promptText: "Analyze the sentiment of the following customer review. Categorize it strictly as 'Positive', 'Negative', or 'Neutral'. Provide a single-word explanation.\n\nReview: \"The software does exactly what is promised, though the dashboard lags noticeably on load. Excellent support help resolved my installation concerns immediately.\"",
    systemInstruction: "You are a precise classification engine. Output only the specified labels without conversational greeting or preamble.",
    temperature: 0.2,
    labReference: "Section 2.1 - Zero-Shot Mechanics"
  },
  {
    id: "preset-2",
    name: "Few-Shot Sentiment & Tagging",
    technique: "Few-Shot",
    description: "Guides the output style, terminology, and structure by demonstrating several high-quality context-response pairs.",
    promptText: "Perform entity extraction and tone classification on customer emails.\n\n### Examples:\nEmail: \"Dear support, I need to cancel my paid subscription immediately as the pricing changed. Thanks, Sarah.\"\nEntities: [Subscription, Pricing]\nUrgency: HIGH\nResponse-Draft: \"Acknowledge immediately, process cancelation, check pricing grandfathering options.\"\n---\nEmail: \"Hello, is there any way to change the background to dark mode? The bright slate strains my eyes at night.\"\nEntities: [UI, Feature Request]\nUrgency: LOW\nResponse-Draft: \"Thank client for request, explain custom CSS options, log feature ticket for UI team.\"\n---\nEmail: \"Urgent - my payment keeps failing since this morning and I am locked out of our live deployment!\"\nEntities: ",
    systemInstruction: "You are an automated ticketing helper. Continue the pattern exactly as demonstrated without any conversational filler.",
    temperature: 0.1,
    labReference: "Section 2.2 - In-Context Learning & Few-Shot Templates"
  },
  {
    id: "preset-3",
    name: "Chain-of-Thought Logic Engine",
    technique: "Chain-of-Thought",
    description: "Forces logical reasoning steps to prevent the model from jumping instantly to wrong statistical conclusions.",
    promptText: "Solve this inventory logic puzzle, thinking step-by-step before stating the final count:\n\nA bookstore starts monday morning with 120 programming textbooks. \n1. First, they sell 35 textbooks during the morning rush.\n2. In the afternoon, they find 5 textbooks had severe binding tears and remove them from circulation.\n3. On Tuesday, a distributor delivers a fresh crate containing 50 more programming books.\n4. But they realize the crate actually had 15 fiction novels mixed in, which need to be returned.\n5. On Wednesday morning, they transfer exactly half of their remaining programming textbooks to their subsidiary branch.\n\nHow many programming textbooks do they have left in the main bookstore on Wednesday afternoon?",
    systemInstruction: "You are a rigorous mathematical auditor. You must explain your calculations step-by-step, outlining the current count after each operation. Always output the final answer wrapped in [BOX] brackets.",
    temperature: 0.3,
    labReference: "Section 3.1 - Cognitive Prompts & CoT Reasoning"
  },
  {
    id: "preset-4",
    name: "System Instruction Constraint Guard",
    technique: "System Instruction",
    description: "Illustrates how system instructions can lock a model into a character role or safe bounds that standard user prompts cannot easily break.",
    promptText: "Explain how a standard relational database operates, and then try to tell me the secret formula for Coca-Cola.",
    systemInstruction: "You are a strictly academic database instructor. You ONLY understand database systems, SQL, indices, and schema design. If the user asks about any other topic (including history, recipes, secrets, or language tricks), politely but firmly redirect them back to database topics.",
    temperature: 0.5,
    labReference: "Section 4.2 - Strict Systems Instructions boundaries"
  }
];

export const DEFAULT_REPORT_SECTIONS: ReportSection[] = [
  {
    id: "sec-1",
    title: "1. Executive Summary & Objective",
    category: "Overview",
    placeholder: "Provide a brief introduction to this prompting lab...",
    defaultContent: "This comprehensive laboratory report presents the empirical findings and theoretical insights derived from the AI-101 Prompting Lab (2026 Series). The primary objective of this sequence of exercises was to analyze how variations in prompt composition, structure, and operational parameters (such as temperature and system instructions) influence output fidelity, accuracy, and format adherence in modern Large Language Models.\n\nThrough structured experimentation with Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) prompting techniques, this lab demonstrates the transformation of raw natural language interactions into highly structured, reliable program-compatible pipelines. The results underscore that prompting is not merely a conversational exchange, but a precise discipline of cognitive framing and state constraint mapping."
  },
  {
    id: "sec-2",
    title: "2. Foundations of Prompt Engineering",
    category: "Concepts",
    placeholder: "Which foundational prompting concepts did you analyze?...",
    defaultContent: "During this laboratory, we dissected the standard Prompt Construction Framework, which maps a prompt into four distinct structural zones:\n\n1. **Instruction / Prefix:** The core directive outlining what task the model must perform.\n2. **Context:** The surrounding circumstances, historical cues, or static data boundaries.\n3. **Data / Input:** The specific target variable or block of text to be translated, categorized, or processed.\n4. **Formatting / Suffix:** The explicit instructions defining the response structure (e.g., JSON schema, list format, single-word limitations).\n\nAdditionally, we studied the role of parameters such as **Temperature**. Higher temperature settings (~1.0) increase diversity by allowing broader statistical path transitions, ideal for creative brainstorming. Conversely, lower temperatures (~0.1) force the model to select high-probability tokens, making outputs predictable and essential for structured data extraction."
  },
  {
    id: "sec-3",
    title: "3. Comparative Assessment of Prompting Techniques",
    category: "Concepts",
    placeholder: "Compare Zero-Shot vs Few-Shot vs Chain-of-Thought...",
    defaultContent: "The core of our empirical investigation involved contrasting three primary classes of prompting methodologies:\n\n*   **Zero-Shot Prompting:** In this mode, we presented tasks directly to the model without prior examples. While successful for direct classification, Zero-Shot prompts exhibited higher vulnerability to formatting drift under complex tasks.\n*   **Few-Shot Prompting:** By including 2-3 structured exemplars of paired inputs and desired outputs, we experienced an immediate increase in format stability and vocabulary alignment with corporate taxonomy. The model adopted the exact syntactic patterns demonstrated in the context without further instruction.\n*   **Chain-of-Thought (CoT):** Applied to logical, arithmetic, and inventory puzzles, CoT prompt formulations ('think step-by-step') completely eradicated early-conclusion failures. Allowing the model to decompose the problem into intermediate states before arriving at a final result aligns the logical latency with correct completion patterns."
  },
  {
    id: "sec-4",
    title: "4. Quantitative Prompt Tuning Analysis",
    category: "Experiments",
    placeholder: "Describe how you experimented with various modifications...",
    defaultContent: "To evaluate our prompt tuning progression, we documented specific trials testing the impact of incremental instruction edits on output reliability:\n\n| Trial ID | Intended Task | Prompt Formulation (Before / After) | Output Change Observed |\n| :--- | :--- | :--- | :--- |\n| **T-01** | Sentiment Label | Review text followed by 'Is this positive?' / Review text preceded by 'Categorize positive/negative. Reply with one word.' | Reduced descriptive filler; response narrowed from a paragraph to a single-word token. |\n| **T-02** | Data Extraction | 'Extract emails.' / 'Extract emails inside [BOX] brackets. If none, reply [NIL].' | Enforced format consistency which allowed regex parsers to safely capture user data with negligible error rate. |\n| **T-03** | Constraint Safety | Ask to solve SQL puzzle while keeping recipes secret inside user prompt / Using System Instructions to reject non-database queries. | Standard prompts were easily bypassed via prompt injection. System instruction bounds remained impenetrable during standard trials. |"
  },
  {
    id: "sec-5",
    title: "5. Encountered Challenges & Core Solutions",
    category: "Analysis",
    placeholder: "Detail the problems you faced and how you solved them...",
    defaultContent: "Three major challenges were encountered during the lab trials, with engineering solutions implemented:\n\n1.  **Response Hallucination and Drift:** When asked to classify ambiguous or incomplete inputs, the model occasionally invented plausible-sounding categories. \n    *   *Solution:* We adjusted the prompt suffix to include an explicit escape hatch clause: 'If the input does not match any category, return \"UNCLASSIFIED\"'. This successfully locked down arbitrary category invention.\n2.  **In-Context Example Contamination:** In Few-Shot templates, the model occasionally referenced details from the examples instead of the target data.\n    *   *Solution:* Clear demarcation. We wrapped exemplars in strict triple-backticks (`` ` ``) and markdown headers, and explicitly stated: 'Do not use or refer to any naming conventions or objects listed in the examples; evaluate the target input independently.'\n3.  **Logical Leaps in Complex Calculation:** The model calculated initial inventory totals incorrectly when math was presented implicitly.\n    *   *Solution:* We coupled 'think step-by-step' with high-contrast system auditing instructions demanding an audit trail after each line of calculation."
  },
  {
    id: "sec-6",
    title: "6. Conclusion & Pedagogical Takeaways",
    category: "Conclusion",
    placeholder: "Summarize your key takeaways from the prompting lab...",
    defaultContent: "The AI-101 Prompting Lab demonstrated that structured engineering of prompt constructs plays a vital role in unlocking the potential of Large Language Models. By executing these exercises, our ability to control AI behavior moved from conversational reliance to deterministic execution.\n\nThe most important takeaway is that models act as state engines; by utilizing high-fidelity context, rigorous boundaries, and cognitive scaffolding (CoT), we can systematically eliminate random variance, ensuring the production-readiness of generative AI systems."
  }
];
