import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <div className="bg-[#0B0B14] text-gray-200 overflow-hidden">

      {/* ================= NAVBAR ================= */}
      

      {/* ================= HERO ================= */}
      <section className="relative">
        {/* background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-700/30 via-transparent to-indigo-700/30 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <div>
            <p className="text-purple-400 font-semibold mb-4">
              Stop Doing Repetitive Work
            </p>

            <h2 className="text-5xl font-extrabold leading-tight text-white">
              Automate Your Business <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
                With n8n Workflows
              </span>
            </h2>

            <p className="mt-6 text-lg text-gray-300">
              I help businesses eliminate manual work using powerful n8n automations
              that connect tools, trigger actions, and run 24/7 without errors.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 font-semibold">
                Start Automating
              </button>
              <button className="px-8 py-3 rounded-lg border border-white/20 hover:bg-white/10">
                View Workflows
              </button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-purple-600/30 blur-3xl" />
            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 space-y-4">
              <p className="text-sm text-gray-400">Live Automation Example</p>
              <ul className="space-y-3 text-sm">
                <li>➡️ Lead captured from website</li>
                <li>➡️ Stored in CRM automatically</li>
                <li>➡️ Email & WhatsApp sent</li>
                <li>➡️ Sales team notified instantly</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* ================= PAIN POINT ================= */}
      <section className="py-24 bg-black/40">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h3 className="text-4xl font-bold text-white">
            Manual Work Is Costing You More Than You Think
          </h3>
          <p className="mt-6 text-lg text-gray-300">
            Copy-pasting data, delayed follow-ups, missed alerts and human errors
            silently waste hours every week. Automation fixes this permanently.
          </p>
        </div>
      </section>

      {/* ================= SOCIAL PROOF ================= */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          {[
            { value: "40+", label: "Hours saved per month" },
            { value: "90%", label: "Manual work eliminated" },
            { value: "24/7", label: "Automation uptime" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-xl p-8"
            >
              <h4 className="text-4xl font-bold text-purple-400">
                {item.value}
              </h4>
              <p className="mt-2 text-gray-300">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FEATURES GRID ================= */}
      <section className="py-24 bg-black/40">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center text-white mb-16">
            What I Automate For You
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Lead Automation",
                desc: "Capture, qualify, notify & follow-up automatically."
              },
              {
                title: "Sales Operations",
                desc: "CRM sync, deal updates, reminders & reports."
              },
              {
                title: "Marketing Automation",
                desc: "Email campaigns, nurturing & analytics."
              },
              {
                title: "Customer Support",
                desc: "Auto tickets, updates & escalations."
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-purple-500/40 transition"
              >
                <h4 className="text-xl font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-3 text-sm text-gray-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold text-white mb-16">
            How It Works
          </h3>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Share Your Process",
                desc: "Tell me what you want to automate."
              },
              {
                step: "02",
                title: "Workflow Built",
                desc: "I design & test your n8n workflow."
              },
              {
                step: "03",
                title: "Deploy & Save Time",
                desc: "Automation runs 24/7 for you."
              },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-purple-400 text-4xl font-bold">
                  {item.step}
                </div>
                <h4 className="mt-4 text-xl font-semibold">
                  {item.title}
                </h4>
                <p className="mt-2 text-gray-400 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-28 bg-gradient-to-r from-purple-700 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h3 className="text-4xl font-extrabold text-white">
            Build Systems That Work For You
          </h3>
          <p className="mt-6 text-lg text-white/90">
            Stop wasting time on repetitive tasks.
            Automate once. Scale endlessly.
          </p>
          <button className="mt-10 px-10 py-4 bg-black text-white rounded-xl font-semibold">
            Book Free Automation Call
          </button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-10 text-center text-sm text-gray-500">
        © 2025 · n8n Automation Services · Built for Scale
      </footer>

    </div>
    </>
  )
}

export default App
