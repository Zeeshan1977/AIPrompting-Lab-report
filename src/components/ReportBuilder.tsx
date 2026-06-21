import React, { useState, useEffect } from "react";
import { DEFAULT_REPORT_SECTIONS } from "../data";
import { ReportSection, ExperimentLog } from "../types";
import { 
  FileText, 
  Download, 
  Copy, 
  Check, 
  RotateCcw, 
  Printer, 
  Edit3, 
  Eye, 
  User, 
  Calendar, 
  BookOpen, 
  Layers, 
  Sparkles, 
  ArrowRight,
  Info,
  FileDown,
  Loader2
} from "lucide-react";
import { motion } from "motion/react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

interface ReportBuilderProps {
  appendedLogs: ExperimentLog[];
  onRemoveLogFromReport: (logId: string) => void;
  userEmail?: string;
}

export default function ReportBuilder({ appendedLogs, onRemoveLogFromReport, userEmail }: ReportBuilderProps) {
  // Author States
  const [authorName, setAuthorName] = useState<string>("Z. Sean Abas");
  const [emailAddress, setEmailAddress] = useState<string>(userEmail || "zseanabas@gmail.com");
  const [classTitle, setClassTitle] = useState<string>("AI-101: Fundamentals of AI Prompting");
  const [submissionDate, setSubmissionDate] = useState<string>("June 21, 2026");

  // Editorial states
  const [sections, setSections] = useState<ReportSection[]>(DEFAULT_REPORT_SECTIONS);
  const [activeSectionId, setActiveSectionId] = useState<string>("sec-1");
  const [viewMode, setViewMode] = useState<"edit" | "preview" | "split">("split");

  // Notifications
  const [copySuccess, setCopySuccess] = useState<boolean>(false);
  const [resetSuccess, setResetSuccess] = useState<boolean>(false);

  // Automatically sync editable contents
  const handleSectionTextChange = (id: string, text: string) => {
    setSections(prev => prev.map(sec => sec.id === id ? { ...sec, userContent: text } : sec));
  };

  // Pre-load default template contents to userContent on first startup
  useEffect(() => {
    setSections(prev => prev.map(sec => {
      if (!sec.userContent) {
        return { ...sec, userContent: sec.defaultContent };
      }
      return sec;
    }));
  }, []);

  // Restore Default Text
  const handleResetSection = () => {
    setSections(prev => prev.map(sec => sec.id === activeSectionId ? { ...sec, userContent: sec.defaultContent } : sec));
    setResetSuccess(true);
    setTimeout(() => setResetSuccess(false), 2000);
  };

  const activeSection = sections.find(s => s.id === activeSectionId);

  // Generate full markdown text string
  const compileFullMarkdown = (): string => {
    let md = `# LAB COMPANION REPORT: AI PROMPTING PRACTICE & TECHNIQUES\n`;
    md += `**Course:** ${classTitle}\n`;
    md += `**Author:** ${authorName} (${emailAddress})\n`;
    md += `**Date:** ${submissionDate}\n\n`;
    md += `---\n\n`;

    sections.forEach(sec => {
      md += `## ${sec.title}\n\n`;
      md += `${sec.userContent}\n\n`;

      if (sec.id === "sec-4" && appendedLogs.length > 0) {
        md += `### Appended Sandbox Verification Trials\n\n`;
        md += `The following table displays live iterative test runs performed in the prompt testing playground during experimentation:\n\n`;
        md += `| Trial Title | Technique | Temperature | System Instruction / Constraints | Prompt Suffix & Data | Result Output |\n`;
        md += `| :--- | :--- | :--- | :--- | :--- | :--- |\n`;
        appendedLogs.forEach(log => {
          const sys = log.systemInstruction ? log.systemInstruction.replace(/\n/g, " ") : "None";
          const pr = log.promptText.replace(/\n/g, " ");
          const rs = log.resultText.replace(/\n/g, " ");
          md += `| **${log.name}** | ${log.technique} | ${log.temperature.toFixed(1)} | ${sys} | ${pr} | ${rs} |\n`;
        });
        md += `\n`;
      }
    });

    return md;
  };

  const handleCopyMarkdown = () => {
    const md = compileFullMarkdown();
    navigator.clipboard.writeText(md);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2005);
  };

  const handleDownloadMarkdown = () => {
    const md = compileFullMarkdown();
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `AI_Prompting_Lab_Report_${authorName.replace(/\s+/g, "_")}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleTriggerPrint = () => {
    window.print();
  };

  const [isExportingPDF, setIsExportingPDF] = useState<boolean>(false);

  const handleDownloadPDF = async () => {
    if (isExportingPDF) return;
    setIsExportingPDF(true);

    const originalViewMode = viewMode;
    const needSwitch = originalViewMode === "edit";

    if (needSwitch) {
      setViewMode("preview");
      // Provide a small delay for DOM to render the preview container
      await new Promise(resolve => setTimeout(resolve, 400));
    }

    try {
      const element = document.getElementById("academic-paper-capture");
      if (!element) {
        throw new Error("Report element not found");
      }

      const canvas = await html2canvas(element, {
        scale: 2.0, // High-DPI capture for pristine text scaling
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      const imgWidth = 210; // A4 standard width (mm)
      const pageHeight = 297; // A4 standard height (mm)
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
        heightLeft -= pageHeight;
      }

      pdf.save(`AI_Prompting_Lab_Report_${authorName.replace(/\s+/g, "_")}.pdf`);
    } catch (err) {
      console.error("Failed to generate PDF: ", err);
    } finally {
      if (needSwitch) {
        setViewMode(originalViewMode);
      }
      setIsExportingPDF(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Editorial Control Toolbar */}
      <div className="bg-white border-3 border-zinc-900 rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(9,9,11,1)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-650" />
          <h2 className="text-xs font-black font-mono tracking-widest uppercase text-zinc-900">
            Document Workspace // 2026
          </h2>
        </div>

        {/* View Mode selection - Bold Toggle Pills */}
        <div className="flex bg-zinc-100 p-1.5 rounded-xl border border-zinc-250">
          <button
            onClick={() => setViewMode("edit")}
            className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === "edit" ? "bg-zinc-90 w text-white bg-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Editor Panel
          </button>
          <button
            onClick={() => setViewMode("split")}
            className={`hidden md:flex px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === "split" ? "bg-zinc-900 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Split Screen
          </button>
          <button
            onClick={() => setViewMode("preview")}
            className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
              viewMode === "preview" ? "bg-zinc-900 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Live Preview
          </button>
        </div>

        {/* Export / Compile Action triggers - Flat Brutalist Style */}
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleCopyMarkdown}
            className="px-4 py-2.5 bg-white hover:bg-zinc-900 hover:text-white border-2 border-zinc-900 text-zinc-900 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(9,9,11,1)] active:translate-y-0.5 active:shadow-none"
          >
            {copySuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-indigo-600 animate-bounce" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Markdown
              </>
            )}
          </button>
          <button
            onClick={handleDownloadMarkdown}
            className="px-4 py-2.5 bg-white hover:bg-zinc-900 hover:text-white border-2 border-zinc-900 text-zinc-900 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(9,9,11,1)] active:translate-y-0.5 active:shadow-none"
          >
            <Download className="w-3.5 h-3.5" />
            Download .md
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={isExportingPDF}
            className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all cursor-pointer border-2 border-zinc-900 shadow-[2px_2px_0px_0px_rgba(9,9,11,1)] active:translate-y-0.5 active:shadow-none ${
              isExportingPDF 
                ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed" 
                : "bg-zinc-900 hover:bg-zinc-950 text-white"
            }`}
          >
            {isExportingPDF ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                Exporting...
              </>
            ) : (
              <>
                <FileDown className="w-3.5 h-3.5 text-indigo-400" />
                Download PDF
              </>
            )}
          </button>
          <button
            onClick={handleTriggerPrint}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-zinc-950 text-white text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(9,9,11,1)] active:translate-y-0.5 active:shadow-none border-2 border-zinc-900"
          >
            <Printer className="w-3.5 h-3.5" />
            Print to PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* EDIT PANEL (appears in EDIT or SPLIT views) */}
        {(viewMode === "edit" || viewMode === "split") && (
          <div className={`space-y-8 ${viewMode === "split" ? "lg:col-span-5" : "lg:col-span-12"}`}>
            
            {/* Student metadata fields */}
            <div className="bg-white border-3 border-zinc-900 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="text-xs font-black font-mono tracking-wider uppercase text-zinc-400">
                Academic Metadata Suffix
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-black text-zinc-500 mb-1.5 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-indigo-600" /> Student Name
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full text-xs p-3 bg-zinc-50 border-2 border-zinc-200 rounded-xl outline-none focus:border-zinc-900 text-zinc-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-black text-zinc-500 mb-1.5 flex items-center gap-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="w-full text-xs p-3 bg-zinc-50 border-2 border-zinc-200 rounded-xl outline-none focus:border-zinc-900 text-zinc-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-black text-zinc-500 mb-1.5 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> Class Title
                  </label>
                  <input
                    type="text"
                    value={classTitle}
                    onChange={(e) => setClassTitle(e.target.value)}
                    className="w-full text-xs p-3 bg-zinc-50 border-2 border-zinc-200 rounded-xl outline-none focus:border-zinc-900 text-zinc-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-black text-zinc-500 mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Date Submitted
                  </label>
                  <input
                    type="text"
                    value={submissionDate}
                    onChange={(e) => setSubmissionDate(e.target.value)}
                    className="w-full text-xs p-3 bg-zinc-50 border-2 border-zinc-200 rounded-xl outline-none focus:border-zinc-900 text-zinc-900 font-bold"
                  />
                </div>
              </div>
            </div>

            {/* Side-by-side Section switches and Editor */}
            <div className="bg-white border-3 border-zinc-900 rounded-3xl p-6 shadow-xs space-y-5">
              <h3 className="text-xs font-black font-mono tracking-wider uppercase text-zinc-400">
                Report Composition Slots
              </h3>

              {/* Pill list select with high-contrast active buttons */}
              <div className="flex flex-wrap gap-2">
                {sections.map(sec => (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSectionId(sec.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-tight border-2 transition-all cursor-pointer ${
                      activeSectionId === sec.id
                        ? "bg-zinc-950 border-zinc-950 text-white shadow-sm"
                        : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-zinc-900"
                    }`}
                  >
                    {sec.title.split(".")[0]}. {sec.category}
                  </button>
                ))}
              </div>

              {/* Editable zone for active division */}
              {activeSection && (
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-black text-zinc-900 uppercase tracking-tight">{activeSection.title}</span>
                    <button
                      onClick={handleResetSection}
                      className="text-zinc-500 hover:text-zinc-900 font-black uppercase text-[10px] tracking-wider inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-indigo-650" />
                      {resetSuccess ? "Reset done!" : "Use template defaults"}
                    </button>
                  </div>

                  <textarea
                    value={activeSection.userContent}
                    onChange={(e) => handleSectionTextChange(activeSection.id, e.target.value)}
                    placeholder={activeSection.placeholder}
                    rows={12}
                    className="w-full text-xs p-4 font-sans bg-zinc-50 border-2 border-zinc-200 rounded-2xl outline-none focus:border-zinc-900 text-zinc-800 leading-relaxed resize-y shadow-inner"
                  />

                  {activeSection.id === "sec-4" && (
                    <div className="p-4 bg-indigo-50 border-2 border-zinc-900 rounded-2xl space-y-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 text-xs font-black uppercase tracking-tight">
                        <Info className="w-4 h-4 text-indigo-600" />
                        Live Dynamic Sandbox Data Integration
                      </div>
                      <p className="text-[11px] text-zinc-600 leading-relaxed font-semibold">
                        Any experiments sent here using <span className="text-zinc-900 font-bold bg-white px-1 border border-zinc-200">"Add to Report"</span> inside the Sandbox will automatically compile into an elegant blocky academic table inside Section 4. Current items linked: <span className="font-mono bg-zinc-900 text-white px-2 py-0.5 rounded text-[9px] font-black">{appendedLogs.length} verified trials</span>.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PREVIEW JOURNAL (appears in PREVIEW or SPLIT views) */}
        {(viewMode === "preview" || viewMode === "split") && (
          <div className={`bg-white border-4 border-zinc-900 rounded-3xl p-6 md:p-12 shadow-[8px_8px_0px_0px_rgba(9,9,11,1)] ${
            viewMode === "split" ? "lg:col-span-7" : "lg:col-span-12"
          }`} id="academic-paper-capture">
            
            {/* Header Document Area - Extremely Bold Display Typography */}
            <div className="text-center space-y-6 pb-8 border-b-3 border-zinc-900">
              <div className="text-[10px] font-black tracking-widest text-indigo-600 uppercase">
                // Academic Laboratory Practicum &amp; Proceedings // 2026
              </div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-zinc-900 leading-[0.95] uppercase">
                AI Prompting<br/>
                <span className="text-indigo-650">Lab &amp; Tactical Report.</span>
              </h1>
              
              <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-xs text-zinc-500 font-semibold uppercase tracking-tight">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-indigo-600" />
                  <strong>Author:</strong> &nbsp;<span className="text-zinc-900 font-bold">{authorName}</span>
                </span>
                <span className="flex items-center gap-1 font-mono text-zinc-800 font-normal">
                  {emailAddress}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                  {classTitle}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                  {submissionDate}
                </span>
              </div>
            </div>

            {/* Abstract Section styled elegantly */}
            <div className="my-8 p-6 bg-zinc-50 rounded-2xl border-2 border-zinc-200 text-xs leading-relaxed text-zinc-650 font-medium">
              <span className="font-black text-zinc-905 uppercase tracking-widest block mb-2 text-xs">Abstract</span>
              "This academic review details systematic experiments conducted under the Task 1 Prompting Lab framework. We test model execution accuracy under varying constraints, validating the cognitive scaffolding model of Prompt Performance across Zero-Shot categorizations, few-shot contextual classifiers, and sequential Chain-of-Thought formula audits. Findings demonstrate consistent reliability gains and reduced logical drifts under well-guarded prompt suffix standards."
            </div>

            {/* Primary Document division items */}
            <div className="space-y-10 text-xs text-zinc-855 leading-relaxed font-sans">
              {sections.map(sec => (
                <div key={sec.id} className="space-y-4">
                  <h3 className="text-sm font-black text-zinc-900 border-b-2 border-zinc-200 pb-1.5 flex items-center justify-between uppercase tracking-tight">
                    <span>{sec.title}</span>
                    <span className="text-[9px] font-mono font-black text-white bg-zinc-900 rounded px-2 py-0.5 leading-none">
                      {sec.category}
                    </span>
                  </h3>
                  
                  {/* Clean text paragraphs split on double carriage */}
                  <div className="space-y-3.5 text-zinc-700 leading-relaxed font-sans whitespace-pre-wrap font-medium">
                    {sec.userContent || <span className="text-zinc-400 italic">No content written yet. Click 'Edit Section' to compose body content.</span>}
                  </div>

                  {/* If section is Section 4: Quantitative Experiments, inject comparative analysis logs table */}
                  {sec.id === "sec-4" && (
                    <div className="mt-8 space-y-4 pt-6 border-t border-zinc-200">
                      <h4 className="text-xs font-black text-zinc-950 uppercase tracking-widest font-mono flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                        Experimental Sandbox Trial Matrix
                      </h4>

                      {appendedLogs.length === 0 ? (
                        <div className="p-6 bg-zinc-50 border-2 border-dashed border-zinc-300 rounded-2xl text-center italic text-zinc-450">
                          No live experimental records connected. Switch to the "Prompt Sandbox" tab, click "Execute Prompt Test" on any setup, and click "Add to Report" to populate this live ledger block!
                        </div>
                      ) : (
                        <div className="border-3 border-zinc-900 rounded-2xl overflow-hidden shadow-sm">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-[10px]">
                              <thead>
                                <tr className="bg-zinc-100 text-zinc-900 uppercase font-black tracking-wider border-b-2 border-zinc-900 select-none">
                                  <th className="p-3.5 font-black border-r border-zinc-200">Trial Name / Type</th>
                                  <th className="p-3.5 font-black border-r border-zinc-200">System context</th>
                                  <th className="p-3.5 font-black border-r border-zinc-200">Input instructions</th>
                                  <th className="p-3.5 font-black border-r border-zinc-200">Resulting Output</th>
                                  <th className="p-3.5 font-black text-center">Action</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y-2 divide-zinc-200">
                                {appendedLogs.map((log) => (
                                  <tr key={log.id} className="hover:bg-zinc-50 transition-colors">
                                    <td className="p-3.5 font-black text-zinc-900 leading-normal border-r border-zinc-200">
                                      {log.name}
                                      <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                                        <span className="bg-indigo-600 text-white font-mono text-[8.5px] font-black tracking-wider uppercase px-1.5 py-0.5 rounded leading-none">
                                          {log.technique}
                                        </span>
                                        <span className="text-zinc-500 font-mono text-[9px] font-black">
                                          t={log.temperature.toFixed(1)}
                                        </span>
                                      </div>
                                    </td>
                                    <td className="p-3.5 font-mono text-zinc-600 max-w-[130px] truncate border-r border-zinc-200" title={log.systemInstruction}>
                                      {log.systemInstruction || "None"}
                                    </td>
                                    <td className="p-3.5 font-mono text-zinc-600 max-w-[160px] truncate border-r border-zinc-200" title={log.promptText}>
                                      {log.promptText}
                                    </td>
                                    <td className="p-3.5 font-mono text-zinc-800 whitespace-pre-wrap max-w-[280px] border-r border-zinc-200">
                                      {log.resultText}
                                    </td>
                                    <td className="p-3.5 text-center">
                                      <button
                                        onClick={() => onRemoveLogFromReport(log.id)}
                                        className="text-red-650 hover:text-red-700 font-black text-[10px] uppercase tracking-wider underline cursor-pointer"
                                      >
                                        Drop
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <div className="bg-zinc-50 px-4 py-2.5 text-[9px] text-zinc-500 border-t-2 border-zinc-200 flex justify-between font-mono font-bold uppercase select-none">
                            <span>Dynamic laboratory connection</span>
                            <span>{appendedLogs.length} matched trials in index</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              ))}
            </div>

            {/* Signature field block for submission */}
            <div className="mt-16 pt-8 border-t-3 border-zinc-900 grid grid-cols-2 gap-6 text-xs text-zinc-500 font-black uppercase tracking-wider">
              <div className="space-y-4">
                <span>Submitted of Authenticity:</span>
                <div className="h-10 border-b-2 border-zinc-900 w-48"></div>
                <span className="block font-mono text-[9px] text-zinc-400 font-bold">Z. Sean Abas - STUDENT SECURE KEY</span>
              </div>
              <div className="space-y-4 text-right">
                <span>Evaluation Board Grade:</span>
                <div className="h-10 border-b-2 border-zinc-900 w-24 ml-auto"></div>
                <span className="block font-mono text-[9px] text-zinc-400 font-bold font-mono">Academic trial grade stamp</span>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Print PDF Global Hack Styles to hide extra items */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #academic-paper-capture, #academic-paper-capture * {
            visibility: visible;
          }
          #academic-paper-capture {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
            background: white !important;
            color: black !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
