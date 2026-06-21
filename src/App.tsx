/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import LabPrescribers from "./components/LabPrescribers";
import PromptSandbox from "./components/PromptSandbox";
import ReportBuilder from "./components/ReportBuilder";
import { ExperimentLog } from "./types";
import { 
  GraduationCap, 
  Terminal, 
  FileText, 
  BookOpen, 
  Sparkles 
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"syllabus" | "sandbox" | "report">("syllabus");
  
  // Appended logs linked from prompt sandbox to final table
  const [appendedLogs, setAppendedLogs] = useState<ExperimentLog[]>([]);

  // Config override trigger to seed the playground from guidelines tab shortcuts
  const [overrideConfig, setOverrideConfig] = useState<{
    promptText: string;
    systemInstruction: string;
    temperature: number;
    name: string;
  } | null>(null);

  // Link shortcut seeds from Tab 1 guidelines straight into Sandbox Tab 2
  const handleAddPresetToSandbox = (promptText: string, systemInstruction: string, temperature: number, name: string) => {
    setOverrideConfig({
      promptText,
      systemInstruction,
      temperature,
      name
    });
    setActiveTab("sandbox");
  };

  const handleAddLogToReport = (log: ExperimentLog) => {
    // Avoid double logging the exact same run
    if (!appendedLogs.find(l => l.id === log.id)) {
      setAppendedLogs(prev => [...prev, log]);
    }
  };

  const handleRemoveLogFromReport = (logId: string) => {
    setAppendedLogs(prev => prev.filter(l => l.id !== logId));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-zinc-900 font-sans selection:bg-indigo-600 selection:text-white pb-16">
      
      {/* Top Navigation - Bold Typography Theme */}
      <header className="bg-white border-b-2 border-zinc-900 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 sm:h-20 items-center justify-between py-4 sm:py-0">
            <div className="flex items-center gap-3">
              <div className="w-3.5 h-3.5 bg-indigo-600 rounded-full animate-pulse"></div>
              <div>
                <div className="text-[10px] font-black tracking-widest uppercase text-zinc-400">Lab Submission // 2026</div>
                <h1 className="font-black text-lg tracking-tighter uppercase text-zinc-900 -mt-1 flex items-center gap-1.5">
                  AI Prompting <span className="text-indigo-600">Lab Report.</span>
                </h1>
              </div>
            </div>

            {/* Navigation Tabs - Bold Contrast Pill */}
            <nav className="flex items-center gap-1 bg-zinc-100 p-1.5 rounded-xl border border-zinc-200">
              <button
                onClick={() => setActiveTab("syllabus")}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === "syllabus"
                    ? "bg-zinc-900 text-white shadow-md"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Guidelines
              </button>

              <button
                onClick={() => setActiveTab("sandbox")}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === "sandbox"
                    ? "bg-zinc-900 text-white shadow-md"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Sandbox
              </button>

              <button
                onClick={() => setActiveTab("report")}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg flex items-center gap-1.5 transition-all cursor-pointer relative ${
                  activeTab === "report"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
                aria-label="Write Academic Report tab"
              >
                <FileText className="w-3.5 h-3.5" />
                Final Report
                {appendedLogs.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-900 text-white text-[9px] font-black">
                    {appendedLogs.length}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Render Active View tab */}
        {activeTab === "syllabus" && (
          <LabPrescribers onAddPresetToPlayground={handleAddPresetToSandbox} />
        )}

        {activeTab === "sandbox" && (
          <PromptSandbox 
            onAddLogToReport={handleAddLogToReport}
            overrideConfig={overrideConfig}
            onClearOverride={() => setOverrideConfig(null)}
          />
        )}

        {activeTab === "report" && (
          <ReportBuilder 
            appendedLogs={appendedLogs}
            onRemoveLogFromReport={handleRemoveLogFromReport}
            userEmail="zseanabas@gmail.com"
          />
        )}

      </main>
    </div>
  );
}
