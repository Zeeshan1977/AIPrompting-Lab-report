/**
 * Shared Type Definitions for the AI Prompting Lab & Report Generator
 */

export interface PromptPreset {
  id: string;
  name: string;
  technique: "Zero-Shot" | "Few-Shot" | "Chain-of-Thought" | "System Instruction" | "Interactive Conversation";
  description: string;
  promptText: string;
  systemInstruction?: string;
  temperature: number;
  labReference: string;
}

export interface ExperimentLog {
  id: string;
  timestamp: string;
  name: string;
  technique: string;
  systemInstruction?: string;
  promptText: string;
  resultText: string;
  temperature: number;
}

export interface ReportSection {
  id: string;
  title: string;
  category: "Overview" | "Concepts" | "Experiments" | "Analysis" | "Conclusion";
  defaultContent: string;
  userContent?: string;
  placeholder: string;
}
