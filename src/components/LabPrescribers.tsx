import React, { useState } from "react";
import { LAB_DOCUMENT_INFO } from "../data";
import { ExternalLink, BookOpen, CheckCircle, FileText, Share2, ClipboardList, Info } from "lucide-react";
import { motion } from "motion/react";

interface LabPrescribersProps {
  onAddPresetToPlayground: (promptText: string, sysInst: string, temp: number, name: string) => void;
}

export default function LabPrescribers({ onAddPresetToPlayground }: LabPrescribersProps) {
  const [checklist, setChecklist] = useState(LAB_DOCUMENT_INFO.checklists);

  const toggleCheck = (idx: number) => {
    const updated = [...checklist];
    updated[idx].checked = !updated[idx].checked;
    setChecklist(updated);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Hero Header in Brutalist Bold Style */}
      <div className="bg-zinc-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden border-4 border-zinc-900 shadow-[8px_8px_0px_0px_rgba(99,102,241,1)]">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-indigo-600 opacity-20 rounded-full blur-3xl -mr-20 -mb-20 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-zinc-900 text-indigo-400 text-xs font-black tracking-widest uppercase rounded">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></span>
              {LAB_DOCUMENT_INFO.code} // FOUNDATIONAL ACADEMIC TRIAL
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              AI Prompting<br/>
              <span className="text-indigo-400">Lab &amp; Guidelines.</span>
            </h1>
            <p className="text-zinc-300 text-xs md:text-sm max-w-2xl leading-relaxed font-medium">
              {LAB_DOCUMENT_INFO.description}
            </p>
          </div>
          
          <a
            href={LAB_DOCUMENT_INFO.pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black tracking-wider uppercase rounded-xl transition-all shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-0.5 hover:translate-y-0.5 active:translate-y-1 active:shadow-none cursor-pointer self-start md:self-auto"
          >
            <BookOpen className="w-4 h-4" />
            Launch Lab PDF Context
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lab Syllabus Guidelines */}
        <div className="col-span-1 lg:col-span-2 space-y-8">
          
          {/* Deliverables Section with Large numbers */}
          <div className="bg-white border-3 border-zinc-900 rounded-3xl p-6 md:p-8 shadow-xs">
            <h2 className="text-md font-black tracking-tight text-zinc-900 uppercase flex items-center gap-2.5 mb-6 pb-4 border-b-2 border-zinc-100">
              <FileText className="w-5 h-5 text-indigo-600" />
              Syllabus Deliverables &amp; Requirements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LAB_DOCUMENT_INFO.requirements.map((req, i) => (
                <div key={i} className="flex gap-4 p-5 bg-zinc-50 rounded-2xl border-2 border-zinc-200 hover:border-zinc-900 transition-colors group">
                  <div className="text-3xl font-black text-zinc-300 group-hover:text-indigo-600 transition-colors font-mono leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="space-y-1">
                    <p className="text-zinc-800 text-xs font-medium leading-relaxed font-sans">{req}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Checklist */}
          <div className="bg-white border-3 border-zinc-900 rounded-3xl p-6 md:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6 pb-4 border-b-2 border-zinc-100">
              <h2 className="text-md font-black tracking-tight text-zinc-900 uppercase flex items-center gap-2.5">
                <ClipboardList className="w-5 h-5 text-indigo-600" />
                Lab Performance Checklist
              </h2>
              <span className="text-xs font-mono text-white bg-indigo-600 px-3 py-1 rounded font-black tracking-wider uppercase">
                {checklist.filter(c => c.checked).length} / {checklist.length} Complete
              </span>
            </div>
            
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wide mb-6">
              Check off the following requirements as you experiment with the code examples and complete testing modules to dynamically prepare your report content:
            </p>

            <div className="space-y-3">
              {checklist.map((item, idx) => (
                <div 
                  key={idx}
                  onClick={() => toggleCheck(idx)}
                  className={`flex items-start gap-4 p-4.5 rounded-2xl border-2 transition-all cursor-pointer select-none ${
                    item.checked 
                      ? "bg-indigo-50/50 border-indigo-600 text-zinc-900 shadow-sm" 
                      : "bg-white border-zinc-200 hover:border-zinc-900 text-zinc-500"
                  }`}
                >
                  <button className="mt-0.5" aria-label="Toggle Complete">
                    <CheckCircle 
                      className={`w-6 h-6 transition-colors ${
                        item.checked ? "text-indigo-600 fill-indigo-600 text-white" : "text-zinc-300"
                      }`} 
                    />
                  </button>
                  <span className={`text-xs font-semibold leading-relaxed ${
                    item.checked ? "text-zinc-900 font-bold" : "text-zinc-600"
                  }`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Help Context */}
        <div className="space-y-8">
          <div className="bg-zinc-905 border-3 border-zinc-900 bg-white rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-zinc-900 font-black text-xs uppercase tracking-wider">
              <Info className="w-4 h-4 text-indigo-600" />
              Instructor Advisory Note
            </div>
            <p className="text-zinc-600 text-xs leading-relaxed font-medium italic">
              "For <span className="text-zinc-900 font-bold font-sans">Task 1</span>, you must carefully evaluate the difference between unstructured prompting and engineered strategies. Ensure you highlight output comparative tables in your final deliverable. Use the sandbox tab to execute live tests and include your findings in Section 4."
            </p>
            <div className="pt-4 border-t border-zinc-200 text-[10px] font-mono text-zinc-400 flex justify-between uppercase font-bold">
              <span>Department of AI</span>
              <span>Updated: 2026</span>
            </div>
          </div>

          <div className="bg-indigo-50 border-3 border-zinc-900 rounded-3xl p-6 space-y-5">
            <div className="-space-y-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-indigo-800 font-mono">
                🚀 Fast Action Presets
              </h3>
              <p className="text-[11px] text-zinc-600 font-medium">
                Instantly seed the Prompting Sandbox with pre-structured lab paradigms to test prompt responses live:
              </p>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => onAddPresetToPlayground(
                  "Solve inventory logic thinking step-by-step.",
                  "You are a mathematical auditor step-by-step.",
                  0.1,
                  "Chain-of-Thought Experiment"
                )}
                className="w-full text-left p-3.5 bg-white hover:bg-zinc-900 border-2 border-zinc-900 hover:text-white rounded-xl text-xs font-black uppercase tracking-tight transition-all flex justify-between items-center cursor-pointer shadow-[2px_2px_0px_0px_rgba(9,9,11,1)] active:translate-y-0.5 active:shadow-none"
              >
                <span>Seed CoT Math Solver</span>
                <span className="text-[9px] bg-zinc-900 text-white px-2 py-0.5 rounded font-mono font-bold">CoT</span>
              </button>
              <button
                onClick={() => onAddPresetToPlayground(
                  "Analyze: \"I need to cancel subscription.\" Output Entities and Urgency.",
                  "Output strictly parsed JSON object and no conversational text.",
                  0.1,
                  "Few-Shot Experiment"
                )}
                className="w-full text-left p-3.5 bg-white hover:bg-zinc-900 border-2 border-zinc-900 hover:text-white rounded-xl text-xs font-black uppercase tracking-tight transition-all flex justify-between items-center cursor-pointer shadow-[2px_2px_0px_0px_rgba(9,9,11,1)] active:translate-y-0.5 active:shadow-none"
              >
                <span>Seed Few-Shot Parser</span>
                <span className="text-[9px] bg-zinc-900 text-white px-2 py-0.5 rounded font-mono font-bold">F-Shot</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
