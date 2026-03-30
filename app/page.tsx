"use client";
import { useState } from "react";

export default function VolunteerProgramPage() {
  const [orgName, setOrgName] = useState("");
  const [cause, setCause] = useState("");
  const [scale, setScale] = useState("");
  const [duration, setDuration] = useState("");
  const [goals, setGoals] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a volunteer program design and management expert. Generate a comprehensive volunteer program design and impact tracker for:

- Organization: ${orgName}
- Cause Area: ${cause}
- Program Scale: ${scale}
- Program Duration: ${duration}
- Program Goals: ${goals}

Provide:
1. Program overview and theory of change
2. Volunteer recruitment strategy and outreach plan
3. Volunteer roles, responsibilities, and onboarding process
4. Training and support framework
5. Impact measurement framework (inputs, outputs, outcomes)
6. KPIs and tracking metrics
7. Reporting template and cadence
8. Budget estimate
9. Risk management and volunteer safety protocols

Format in clean markdown.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response.");
    } catch {
      setOutput("Error generating content. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 mb-4">
            <span className="text-teal-400 text-sm font-medium">🤝 AI-Powered</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">Volunteer Program Generator</h1>
          <p className="text-gray-400">Design impactful volunteer programs with tracking frameworks</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 backdrop-blur rounded-2xl border border-gray-700/50 p-6">
            <h2 className="text-xl font-semibold text-teal-400 mb-6">Program Details</h2>
            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Organization Name</label>
                <input type="text" value={orgName} onChange={e => setOrgName(e.target.value)} placeholder="e.g. City Hope Foundation" required
                  className="w-full bg-gray-800/70 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Cause Area</label>
                <select value={cause} onChange={e => setCause(e.target.value)} required
                  className="w-full bg-gray-800/70 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition">
                  <option value="">Select cause...</option>
                  <option value="Environment & Conservation">Environment & Conservation</option>
                  <option value="Education & Youth">Education & Youth</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Hunger & Food Security">Hunger & Food Security</option>
                  <option value="Housing & Homelessness">Housing & Homelessness</option>
                  <option value="Animal Welfare">Animal Welfare</option>
                  <option value="Disaster Relief">Disaster Relief</option>
                  <option value="Elderly & Senior Care">Elderly & Senior Care</option>
                  <option value="Refugees & Migration">Refugees & Migration</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Program Scale</label>
                <select value={scale} onChange={e => setScale(e.target.value)} required
                  className="w-full bg-gray-800/70 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition">
                  <option value="">Select scale...</option>
                  <option value="Small (1-20 volunteers)">Small (1-20 volunteers)</option>
                  <option value="Medium (21-100 volunteers)">Medium (21-100 volunteers)</option>
                  <option value="Large (101-500 volunteers)">Large (101-500 volunteers)</option>
                  <option value="Massive (500+ volunteers)">Massive (500+ volunteers)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Program Duration</label>
                <select value={duration} onChange={e => setDuration(e.target.value)} required
                  className="w-full bg-gray-800/70 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition">
                  <option value="">Select duration...</option>
                  <option value="One-time event">One-time event</option>
                  <option value="Short-term (1-3 months)">Short-term (1-3 months)</option>
                  <option value="Medium-term (3-12 months)">Medium-term (3-12 months)</option>
                  <option value="Ongoing (1+ year)">Ongoing (1+ year)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Program Goals</label>
                <textarea value={goals} onChange={e => setGoals(e.target.value)} placeholder="What do you want to achieve? (e.g. serve 500 meals, plant 1000 trees...)" rows={3} required
                  className="w-full bg-gray-800/70 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all ${loading ? "bg-gray-600 cursor-not-allowed" : "bg-teal-600 hover:bg-teal-500 shadow-lg shadow-teal-500/20"}`}>
                {loading ? "Generating Program..." : "Generate Volunteer Program"}
              </button>
            </form>
          </div>

          <div className="bg-gray-900/60 backdrop-blur rounded-2xl border border-gray-700/50 p-6 flex flex-col">
            <h2 className="text-xl font-semibold text-teal-400 mb-6">Generated Program</h2>
            <div className="flex-1 bg-gray-800/40 rounded-xl p-5 overflow-auto max-h-[600px]">
              {output ? (
                <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">{output}</div>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-gray-500">
                  <span className="text-4xl mb-3">🤝</span>
                  <p className="text-center">Your volunteer program will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
