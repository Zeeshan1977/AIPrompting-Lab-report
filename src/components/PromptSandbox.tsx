import React, { useState, useEffect } from "react";
import { PROMPT_PRESETS } from "../data";
import { PromptPreset, ExperimentLog } from "../types";
import { 
  Play, 
  Settings, 
  Terminal, 
  Layers, 
  Sparkles, 
  Trash2, 
  Plus, 
  Copy, 
  Check, 
  ChevronRight,
  Sliders,
  FileCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PromptSandboxProps {
  onAddLogToReport: (log: ExperimentLog) => void;
  overrideConfig?: { promptText: string; systemInstruction: string; temperature: number; name: string } | null;
  onClearOverride?: () => void;
}

export default function PromptSandbox({ onAddLogToReport, overrideConfig, onClearOverride }: PromptSandboxProps) {
  // Config States
  const [selectedPresetId, setSelectedPresetId] = useState<string>("preset-1");
  const [promptText, setPromptText] = useState<string>("");
  const [systemInstruction, setSystemInstruction] = useState<string>("");
  const [temperature, setTemperature] = useState<number>(0.2);
  const [experimentName, setExperimentName] = useState<string>("");
  const [chosenTechnique, setChosenTechnique] = useState<string>("Zero-Shot");

  // Output States
  const [llmOutput, setLlmOutput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [errorText, setErrorText] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Local Session Logs
  const [logs, setLogs] = useState<ExperimentLog[]>([]);

  // Apply default Preset on mount or selection
  useEffect(() => {
    if (selectedPresetId && !overrideConfig) {
      const p = PROMPT_PRESETS.find(item => item.id === selectedPresetId);
      if (p) {
        setPromptText(p.promptText);
        setSystemInstruction(p.systemInstruction || "");
        setTemperature(p.temperature);
        setExperimentName(p.name);
        setChosenTechnique(p.technique);
      }
    }
  }, [selectedPresetId, overrideConfig]);

  // Handle outside overrides (triggers from Guidelines shortcuts)
  useEffect(() => {
    if (overrideConfig) {
      setPromptText(overrideConfig.promptText);
      setSystemInstruction(overrideConfig.systemInstruction);
      setTemperature(overrideConfig.temperature);
      setExperimentName(overrideConfig.name);
      setChosenTechnique(overrideConfig.name.includes("CoT") ? "Chain-of-Thought" : "Few-Shot");
      setSelectedPresetId(""); // Clear active selection Highlight
      if (onClearOverride) onClearOverride();
    }
  }, [overrideConfig]);

  // Copy helper
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Run Prompt Execution API Call
  const handleRunTest = async () => {
    if (!promptText.trim()) return;
    
    setIsLoading(true);
    setLlmOutput("");
    setErrorText("");

    const loadingPhrases = [
      "Inverting system weights...",
      "Cognizing system constraints...",
      "Evaluating prompting grammar...",
      "Negotiating Gemini-3.5-flash pipeline...",
      "Analyzing formatted constraints..."
    ];

    let phraseIdx = 0;
    setLoadingStep(loadingPhrases[phraseIdx]);
    const phraseInterval = setInterval(() => {
      phraseIdx = (phraseIdx + 1) % loadingPhrases.length;
      setLoadingStep(loadingPhrases[phraseIdx]);
    }, 1500);

    try {
      const response = await fetch("/api/prompt/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptText,
          systemInstruction,
          temperature,
        }),
      });

      const resData = await response.json();
      clearInterval(phraseInterval);

      if (!response.ok || !resData.success) {
        throw new Error(resData.error || "Network error. Make sure the backend server runs on Port 3000.");
      }

      const generatedText = resData.text || "(Model returned empty output)";
      setLlmOutput(generatedText);

      // Save to Session Logs
      const newLog: ExperimentLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        name: experimentName || "Custom Run",
        technique: chosenTechnique,
        systemInstruction: systemInstruction.trim() || undefined,
        promptText,
        resultText: generatedText,
        temperature,
      };

      setLogs((prev) => [newLog, ...prev]);
    } catch (err: any) {
      clearInterval(phraseInterval);
      setErrorText(err.message || "An unexpected error occurred during execution.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteLog = (logId: string) => {
    setLogs((prev) => prev.filter((l) => l.id !== logId));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 xl:grid-cols-12 gap-8"
    >
      {/* LEFT: Preset Explorer & Sandbox Panel */}
      <div className="xl:col-span-8 space-y-8">
        
        {/* Presets Row */}
        <div className="bg-white border-3 border-zinc-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(9,9,11,1)]">
          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600" />
            Lab Core Prompts Preset Selection
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            {PROMPT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => setSelectedPresetId(preset.id)}
                className={`p-4 text-left rounded-2xl border-2 transition-all cursor-pointer ${
                  selectedPresetId === preset.id
                    ? "bg-zinc-950 border-zinc-950 text-white shadow-sm"
                    : "bg-zinc-50 border-zinc-200 text-zinc-650 hover:bg-zinc-100 hover:border-zinc-900"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[9px] uppercase font-mono font-black tracking-wider px-2 py-0.5 rounded-full ${
                    selectedPresetId === preset.id ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-700"
                  }`}>
                    {preset.technique}
                  </span>
                </div>
                <h3 className="text-xs font-black uppercase tracking-tight truncate pr-1">
                  {preset.name}
                </h3>
              </button>
            ))}
          </div>
        </div>

        {/* Input parameters panel */}
        <div className="bg-white border-3 border-zinc-900 rounded-3xl p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(99,102,241,1)] space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-4 border-b-2 border-zinc-150">
            <h2 className="text-md font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-600" />
              Experiment Configurator
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-xs text-zinc-500 font-bold uppercase tracking-wider">
                <span>Model:</span>
                <span className="font-mono bg-zinc-900 text-indigo-400 px-2 py-0.5 rounded font-black text-[10px]">gemini-3.5-flash</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Experiment Title */}
            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">
                Experiment Label
              </label>
              <input
                type="text"
                value={experimentName}
                onChange={(e) => setExperimentName(e.target.value)}
                placeholder="Name your experiment..."
                className="w-full text-xs p-3.5 bg-zinc-50 border-2 border-zinc-200 focus:border-zinc-900 rounded-xl outline-none font-semibold text-zinc-900 transition-colors animate-none"
              />
            </div>

            {/* Technique label */}
            <div>
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">
                Dynamic Method Class
              </label>
              <select
                value={chosenTechnique}
                onChange={(e) => setChosenTechnique(e.target.value)}
                className="w-full text-xs p-3.5 bg-zinc-50 border-2 border-zinc-200 focus:border-zinc-900 rounded-xl outline-none font-bold text-zinc-950 transition-colors cursor-pointer"
              >
                <option value="Zero-Shot">Zero-Shot Technique</option>
                <option value="Few-Shot">Few-Shot In-Context Learning</option>
                <option value="Chain-of-Thought">Chain-of-Thought (CoT)</option>
                <option value="System Instruction">System Instruction Roleplay</option>
                <option value="Interactive Conversation">Interactive Multi-turn</option>
              </select>
            </div>

            {/* Temperature slide */}
            <div>
              <div className="flex justify-between text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">
                <span>Temperature</span>
                <span className="font-mono text-indigo-600 font-black bg-indigo-50 px-2 py-0.5 rounded">{temperature.toFixed(1)}</span>
              </div>
              <div className="flex gap-2 items-center h-10">
                <span className="text-[9px] text-zinc-400 font-mono font-bold uppercase">Precise (0.0)</span>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="grow accent-indigo-600 cursor-pointer h-1.5 bg-zinc-200 rounded-lg appearance-none"
                />
                <span className="text-[9px] text-zinc-400 font-mono font-bold uppercase">Creative (1.0)</span>
              </div>
            </div>
          </div>

          {/* System Instructions / System Role */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest">
              <label>System Instructions (System Role / Context Guard)</label>
              <span className="text-zinc-450">Locked boundaries</span>
            </div>
            <textarea
              value={systemInstruction}
              onChange={(e) => setSystemInstruction(e.target.value)}
              placeholder="Inject core constraints, style guide, or strict behavior models here..."
              rows={2}
              className="w-full text-xs p-4 font-mono bg-zinc-50 border-2 border-zinc-200 focus:border-zinc-900 rounded-xl outline-none text-zinc-800 leading-relaxed resize-y transition-colors"
            />
          </div>

          {/* Main User Prompt */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px] font-black text-zinc-500 uppercase tracking-widest">
              <label>User Input / Context Data Suffix</label>
              <span className="text-zinc-450 font-mono">Main Prompt</span>
            </div>
            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="State the core directive and inputs to evaluate..."
              rows={5}
              className="w-full text-xs p-4 font-mono bg-zinc-50 border-2 border-zinc-200 focus:border-zinc-900 rounded-xl outline-none text-zinc-800 leading-relaxed resize-y transition-colors"
            />
          </div>

          {/* Core Trigger button */}
          <div className="flex justify-end pt-2">
            <button
              onClick={handleRunTest}
              disabled={isLoading || !promptText.trim()}
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all cursor-pointer shadow-[3px_3px_0px_0px_rgba(9,9,11,1)] ${
                isLoading 
                  ? "bg-zinc-100 text-zinc-400 cursor-not-allowed border-2 border-zinc-200" 
                  : "bg-indigo-600 text-white hover:bg-zinc-950 hover:text-white border-2 border-zinc-900 active:translate-y-0.5 active:shadow-none"
              }`}
            >
              <Play className={`w-4 h-4 ${isLoading ? "animate-spin" : "fill-current"}`} />
              {isLoading ? "Querying Engine..." : "Execute Prompt Test"}
            </button>
          </div>
        </div>

        {/* Output Console / View Screen */}
        <div className="bg-zinc-950 text-zinc-100 rounded-3xl border-3 border-zinc-900 shadow-[8px_8px_0px_0px_rgba(9,9,11,1)] overflow-hidden font-mono">
          <div className="flex items-center justify-between px-6 py-4 bg-zinc-900 border-b-2 border-zinc-950">
            <div className="flex items-center gap-2.5">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span className="text-xs text-zinc-200 font-black tracking-wider uppercase">Standard_Log_Console</span>
            </div>
            {llmOutput && !isLoading && (
              <button
                onClick={() => handleCopyText(llmOutput, "latest")}
                className="p-1 px-3 text-[10px] font-black uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 rounded transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === "latest" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-indigo-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Response
                  </>
                )}
              </button>
            )}
          </div>

          <div className="p-6 md:p-8 min-h-[200px] flex flex-col justify-between">
            {isLoading ? (
              <div className="grow flex flex-col items-center justify-center py-10 space-y-4">
                <div className="w-10 h-10 rounded-full border-4 border-zinc-800 border-t-indigo-500 animate-spin"></div>
                <div className="text-center font-mono text-xs text-zinc-400">
                  <span className="text-indigo-400 font-bold">λ</span> {loadingStep}
                </div>
              </div>
            ) : errorText ? (
              <div className="text-red-400 text-xs py-4 leading-relaxed whitespace-pre-wrap">
                [SYSTEM_FATAL_ERROR] Execution failed:
                <br />
                {errorText}
              </div>
            ) : llmOutput ? (
              <div className="text-xs text-zinc-205 leading-relaxed whitespace-pre-wrap font-mono">
                {llmOutput}
              </div>
            ) : (
              <div className="text-zinc-500 text-xs py-10 text-center italic leading-loose">
                // Setup configurations above and click "Execute Prompt Test" to stream real-time output.
                <br />
                // Ensure GEMINI_API_KEY is configured in your secrets.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: Session Log history / Quick Export to Report Panel */}
      <div className="xl:col-span-4 space-y-6">
        <div className="bg-white border-3 border-zinc-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(9,9,11,1)] h-full flex flex-col justify-between min-h-[500px]">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b-2 border-zinc-100 mb-5">
              <h2 className="text-xs font-black font-mono tracking-wider uppercase text-zinc-500">
                Session Sandbox Runs
              </h2>
              <span className="text-xs bg-zinc-905 font-mono text-white font-black px-2.5 py-0.5 rounded uppercase bg-indigo-600">
                {logs.length} Runs
              </span>
            </div>

            {logs.length === 0 ? (
              <div className="text-center py-16 text-zinc-405 space-y-4">
                <Sparkles className="w-10 h-10 mx-auto stroke-1 text-indigo-500" />
                <p className="text-xs font-black uppercase tracking-tight text-zinc-805">No sandbox logs indexed</p>
                <p className="text-[10px] font-mono text-zinc-500 italic leading-snug">// Run prompts above to collect logs.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[550px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {logs.map((log) => (
                    <div
                      key={log.id}
                      className="border-2 border-zinc-200 hover:border-zinc-900 rounded-2xl p-4 bg-zinc-50 hover:bg-white transition-all space-y-3"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[9px] uppercase font-mono font-black bg-zinc-900 text-white px-2 py-0.5 rounded leading-none">
                              {log.technique}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-mono font-bold">
                              t={log.temperature.toFixed(1)}
                            </span>
                          </div>
                          <h4 className="text-xs font-black uppercase text-zinc-900 mt-1">
                            {log.name}
                          </h4>
                        </div>
                        <button
                          onClick={() => handleDeleteLog(log.id)}
                          className="p-1 px-1.5 text-zinc-400 hover:text-red-500 rounded hover:bg-zinc-100 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[10px] font-mono text-zinc-500 bg-white p-2.5 rounded-xl border border-zinc-200 line-clamp-3">
                        <span className="font-black text-zinc-900">Input:</span> {log.promptText}
                      </div>

                      <div className="text-[10px] font-mono text-zinc-650 bg-white p-2.5 rounded-xl border border-zinc-200 line-clamp-3 font-mono text-zinc-600">
                        <span className="font-black text-zinc-900 font-sans">Output:</span> {log.resultText}
                      </div>

                      <div className="flex items-center justify-between pt-1 font-sans">
                        <span className="text-[10px] text-zinc-400 font-mono font-bold">{log.timestamp}</span>
                        <button
                          onClick={() => {
                            onAddLogToReport(log);
                            // Highlight the copy
                            handleCopyText("", log.id);
                          }}
                          className={`inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider px-3 py-2 rounded-lg transition-all cursor-pointer ${
                            copiedId === log.id 
                              ? "bg-indigo-50 text-indigo-700 border border-indigo-200" 
                              : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                          }`}
                        >
                          {copiedId === log.id ? (
                            <>
                              <FileCheck className="w-3 h-3" />
                              Added!
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" />
                              Add to Report
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {logs.length > 0 && (
            <div className="pt-4 mt-4 border-t-2 border-zinc-100 flex items-center justify-between text-[10px] text-zinc-400 font-mono uppercase font-black">
              <span>Session storage cache</span>
              <button 
                onClick={() => setLogs([])}
                className="text-zinc-500 hover:text-red-600 cursor-pointer transition-colors"
               >
                Clear Cache
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );;
}
