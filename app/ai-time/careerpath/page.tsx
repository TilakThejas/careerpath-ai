"use client";

import { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface RoadmapData {
  weeklyRoadmap: { week: string; title: string; topics: string[] }[];
  keyConcepts: string[];
  recommendedBooks: { title: string; author: string; url: string }[];
  youtubeResources: { channelOrVideo: string; description: string; url: string }[];
  practiceProjects: { name: string; description: string }[];
  interviewPrep: string[];
  dailyTasks: string[];
  certifications: string[];
  commonMistakes: string[];
  finalOutcome: string;
}

export default function CareerPathPage() {
  const [topic, setTopic] = useState("");
  const [goal, setGoal] = useState("Get a Job");
  const [level, setLevel] = useState("Beginner");
  const [duration, setDuration] = useState("90 Days");
  const [experience, setExperience] = useState("Working Professional");
  const [targetRole, setTargetRole] = useState("AI Engineer");
  const [model, setModel] = useState("gemini-2.0-flash");
  const roadmapRef = useRef<HTMLDivElement>(null);

  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setRoadmap(null);
    try {
      const sanitizedModel = model.replace("models/", "");
      const res = await fetch("/api/generate-roadmap", {
        method: "POST",
        body: JSON.stringify({ topic, goal, level, duration, targetRole, experience, model: sanitizedModel }),
      });

      // 1. Check if the response body is actually readable/not empty
      const text = await res.text();
      if (!text) {
        throw new Error("Server returned an empty response.");
      }

      // 2. Only parse if we have text
      const data = JSON.parse(text);
      console.log("Full API Response:", data);
      console.log("Roadmap Source:", data.source);
      setRoadmap(data.roadmap);

      await fetch("/api/save-roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          goal,
          level,
          duration,
          targetRole,
          experience,
          roadmap: data.roadmap,
        }),
      });
    } catch (e) { 
      console.error("Frontend Error:", e); 
      alert("Generation failed. The API might be rate-limited. Check your terminal logs.");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = async () => {
    const input = roadmapRef.current;

    if (!input) return;

    const canvas = await html2canvas(input, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
      onclone: (clonedDoc) => {
        // Fix for "lab()" or "oklch()" color parsing error in html2canvas
        const elements = clonedDoc.querySelectorAll("*");
        elements.forEach((el) => {
          const node = el as HTMLElement;
          const computedStyle = window.getComputedStyle(node);
          // If the computed color uses unsupported functions, force a safe fallback
          if (computedStyle.color.includes("lab") || computedStyle.color.includes("oklch")) {
            node.style.color = "inherit";
          }
          if (computedStyle.backgroundColor.includes("lab") || computedStyle.backgroundColor.includes("oklch")) {
            node.style.backgroundColor = "transparent";
          }
          if (computedStyle.borderColor.includes("lab") || computedStyle.borderColor.includes("oklch")) {
            node.style.borderColor = "inherit";
          }
        });
      },
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${topic}-roadmap.pdf`);
  };

  return (
    <main className="min-h-screen bg-[#FDFDFC] text-slate-900 font-sans selection:bg-black selection:text-white">
      <style jsx global>{` @media print { .no-print { display: none; } } `}</style>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="no-print space-y-12 mb-24 max-w-4xl mx-auto pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Topic</label>
            <input 
              className="w-full bg-transparent border-b border-slate-200 py-2 focus:border-black outline-none transition-all placeholder:text-slate-300" 
              placeholder="Enter your field of study" 
              onChange={(e) => setTopic(e.target.value)} 
              required 
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Primary Goal</label>
            <select className="w-full bg-transparent border-b border-slate-200 py-2 focus:border-black outline-none transition-all cursor-pointer appearance-none" onChange={(e) => setGoal(e.target.value)} value={goal}>
              <option>Get a Job</option><option>Learn a Skill</option><option>Explore a Topic</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Level</label>
            <select className="w-full bg-transparent border-b border-slate-200 py-2 focus:border-black outline-none transition-all cursor-pointer appearance-none" onChange={(e) => setLevel(e.target.value)} value={level}>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Duration</label>
            <select className="w-full bg-transparent border-b border-slate-200 py-2 focus:border-black outline-none transition-all cursor-pointer appearance-none" onChange={(e) => setDuration(e.target.value)} value={duration}>
              <option>30 Days</option><option>60 Days</option><option>90 Days</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Target Role</label>
            <select className="w-full bg-transparent border-b border-slate-200 py-2 focus:border-black outline-none transition-all cursor-pointer appearance-none" onChange={(e) => setTargetRole(e.target.value)} value={targetRole}>
              <option>AI Engineer</option><option>Embedded Systems Eng</option><option>Software Developer</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Experience</label>
            <select className="w-full bg-transparent border-b border-slate-200 py-2 focus:border-black outline-none transition-all cursor-pointer appearance-none" onChange={(e) => setExperience(e.target.value)} value={experience}>
              <option>Student</option><option>Working Professional</option><option>Career Switcher</option>
            </select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400">AI Intelligence</label>
            <select className="w-full bg-transparent border-b border-slate-200 py-2 focus:border-black outline-none transition-all cursor-pointer appearance-none" onChange={(e) => setModel(e.target.value)} value={model}>
              <option value="gemini-2.0-flash">Gemini 2.0 Flash (Experimental & Fast)</option>
              <option value="gemini-1.5-flash">Gemini 1.5 Flash (Fastest)</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Deep Thinker)</option>
            </select>
          </div>
        </div>
        <button className="w-full border border-black text-black hover:bg-black hover:text-white p-4 transition-all font-bold uppercase tracking-[0.2em] text-[10px]" disabled={loading}>
          {loading ? "Generating Roadmap..." : "Generate Professional Roadmap"}
        </button>
      </form>

      {loading && (
        <div className="text-center py-20 text-slate-400 animate-pulse font-serif italic">
          Architecting your professional roadmap...
        </div>
      )}

      {/* Book Output Section */}
      {roadmap && !loading && (
  <div
    ref={roadmapRef}
    className="space-y-24 max-w-4xl mx-auto leading-relaxed pb-40"
  >
          <div className="flex justify-between items-end no-print border-b border-slate-100 pb-8 mb-16">
            <h1 className="text-3xl font-bold italic">{topic} Study Guide</h1>
            <button
              onClick={downloadPDF}
              className="text-[10px] uppercase tracking-widest font-bold border border-slate-200 px-6 py-2 hover:border-black transition-all"
            >
              Download PDF
            </button>
</div>

          <section>
            <h2 className="text-[12px] uppercase tracking-[0.2em] font-semibold text-slate-500 mb-10 italic">
              Chapter 01 — Weekly Breakdown
            </h2>
            {roadmap.weeklyRoadmap?.map((w, i) => (
              <div key={i} className="mb-12">
                <h3 className="font-bold text-xl mb-6">{w.week}: {w.title}</h3>
                <ul className="space-y-3 ml-4">
                  {w.topics?.map((t, j) => (
                    <li key={j} className="flex items-start">
                      <span className="mr-4 text-slate-300">—</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2 className="text-[12px] uppercase tracking-[0.2em] font-semibold text-slate-500 mb-10 italic">
              Chapter 02 — Key Concepts
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {roadmap.keyConcepts?.map((c, i) => (
                <div key={i} className="text-sm font-medium border-l border-slate-100 pl-6 py-2">
                  {c}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-[12px] uppercase tracking-[0.2em] font-semibold text-slate-500 mb-10 italic">
              Chapter 03 — Recommended Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-6">Essential Reading</h4>
                <div className="space-y-8">
                  {roadmap.recommendedBooks?.map((b, i) => (
                    <a key={i} href={b.url} className="group block" target="_blank" rel="noopener noreferrer">
                      <span className="block font-bold group-hover:underline group-hover:text-blue-600 transition-all">{b.title}</span>
                      <span className="text-sm text-slate-500">{b.author}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-6">Video Learning</h4>
                <div className="space-y-8">
                  {roadmap.youtubeResources?.map((y, i) => (
                    <a key={i} href={y.url} className="group block" target="_blank" rel="noopener noreferrer">
                      <span className="block font-bold group-hover:underline group-hover:text-red-600 transition-all">{y.channelOrVideo}</span>
                      <span className="text-sm text-slate-500">{y.description}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-[12px] uppercase tracking-[0.2em] font-semibold text-slate-500 mb-10 italic">
              Chapter 04 — Practice Projects
            </h2>
            <div className="space-y-16">
              {roadmap.practiceProjects?.map((p, i) => (
                <div key={i}>
                  <h3 className="font-bold text-lg mb-3">{p.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-[12px] uppercase tracking-[0.2em] font-semibold text-slate-500 mb-10 italic">
              Chapter 05 — Interview Strategy
            </h2>
            <ul className="space-y-8">
              {roadmap.interviewPrep?.map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-6 text-slate-300 font-serif italic text-xl">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pt-1">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* New sections based on updated prompt */}
          <section>
            <h2 className="text-[12px] uppercase tracking-[0.2em] font-semibold text-slate-500 mb-10 italic">
              Chapter 06 — Daily Tasks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roadmap.dailyTasks?.map((task, i) => (
                <div key={i} className="p-4 border border-slate-100 rounded-sm text-sm italic">
                  {task}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-[12px] uppercase tracking-[0.2em] font-semibold text-slate-500 mb-10 italic">
              Chapter 07 — Certifications & Mistakes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-4">Recommended Certs</h4>
                <ul className="text-sm space-y-2">
                  {roadmap.certifications?.map((c, i) => <li key={i}>• {c}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-4">Common Pitfalls</h4>
                <ul className="text-sm space-y-2">
                  {roadmap.commonMistakes?.map((m, i) => <li key={i} className="text-red-800">× {m}</li>)}
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-slate-900 text-white p-12 rounded-sm text-center">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-6">
              Final Career Outcome
            </h2>
            <p className="text-2xl font-serif italic">
              "{roadmap.finalOutcome}"
            </p>
          </section>
        </div>
      )}
    </main>
  );
}