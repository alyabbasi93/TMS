import React from 'react';
import { Video, Code, Globe, TrendingUp, Target, Users } from 'lucide-react';

export function MarketingPlaybook() {
  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Marketing Playbook</h2>
        <p className="text-lg text-zinc-500 mt-2">Actionable strategies to grow your IT, App Dev, and AI Video business.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* AI Video Marketing Section */}
        <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Video size={120} />
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Video size={16} />
              Marketing with AI Videos
            </div>
            <h3 className="text-2xl font-bold mb-4">How to Market Using AI Video</h3>
            <p className="text-indigo-100 mb-6 leading-relaxed">
              AI video is the highest-converting medium right now. As a developer, you can leverage AI to create content at scale without needing a camera setup.
            </p>
            
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="mt-1 bg-white/20 p-1.5 rounded-full h-fit"><Target size={14} /></div>
                <div>
                  <strong className="block text-white">Create "Faceless" Dev Tutorials</strong>
                  <span className="text-indigo-200 text-sm">Use tools like HeyGen or Synthesia to create an AI avatar that explains your app development process or showcases your portfolio. Post these as YouTube Shorts or TikToks.</span>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="mt-1 bg-white/20 p-1.5 rounded-full h-fit"><TrendingUp size={14} /></div>
                <div>
                  <strong className="block text-white">Offer AI Video as a Service (Upsell)</strong>
                  <span className="text-indigo-200 text-sm">When building a website or app for a client, offer to generate a 30-second AI promotional video for their new product. It costs you pennies to generate but adds massive perceived value.</span>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="mt-1 bg-white/20 p-1.5 rounded-full h-fit"><Users size={14} /></div>
                <div>
                  <strong className="block text-white">Personalized Cold Outreach</strong>
                  <span className="text-indigo-200 text-sm">Generate personalized AI videos addressing potential clients by name. Send these via LinkedIn DMs or cold email to drastically increase your response rate.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* App & Web Dev Marketing Section */}
        <div className="bg-white rounded-3xl p-8 border border-zinc-200 shadow-sm">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Code size={16} />
            Selling IT & Dev Services
          </div>
          <h3 className="text-2xl font-bold text-zinc-900 mb-4">Getting App & Web Clients</h3>
          <p className="text-zinc-600 mb-6 leading-relaxed">
            Development is a high-ticket service. Trust and proof of competence are your most important marketing assets.
          </p>
          
          <ul className="space-y-5">
            <li className="flex gap-4">
              <div className="bg-zinc-100 p-3 rounded-xl h-fit text-zinc-700"><Globe size={20} /></div>
              <div>
                <strong className="block text-zinc-900 mb-1">The "Free Audit" Strategy</strong>
                <p className="text-zinc-600 text-sm">Find local businesses with outdated websites or no mobile app. Record a 3-minute Loom video (or AI video) showing exactly what's wrong with their current setup and how you would fix it. Send it for free.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="bg-zinc-100 p-3 rounded-xl h-fit text-zinc-700"><Code size={20} /></div>
              <div>
                <strong className="block text-zinc-900 mb-1">Build in Public</strong>
                <p className="text-zinc-600 text-sm">Document your app development journey on X (Twitter) and LinkedIn. Share code snippets, UI designs, and challenges you overcome. Clients hire developers who demonstrate expertise publicly.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="bg-zinc-100 p-3 rounded-xl h-fit text-zinc-700"><Target size={20} /></div>
              <div>
                <strong className="block text-zinc-900 mb-1">Niche Down</strong>
                <p className="text-zinc-600 text-sm">Don't be a "general developer." Be the "App Developer for Real Estate Agents" or "Web Developer for E-commerce." Specializing allows you to charge more and makes marketing much easier.</p>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Action Plan */}
      <div className="mt-8 bg-zinc-900 rounded-3xl p-8 text-white">
        <h3 className="text-xl font-bold mb-6">Your 30-Day Action Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-800 p-6 rounded-2xl border border-zinc-700">
            <div className="text-indigo-400 font-bold text-xl mb-2">Week 1</div>
            <h4 className="font-semibold mb-2">Portfolio & Setup</h4>
            <p className="text-sm text-zinc-400">Ensure your own website is flawless. Set up your Task Tracker in this app. Define your exact service offerings and pricing.</p>
          </div>
          <div className="bg-zinc-800 p-6 rounded-2xl border border-zinc-700">
            <div className="text-indigo-400 font-bold text-xl mb-2">Week 2-3</div>
            <h4 className="font-semibold mb-2">Content Creation</h4>
            <p className="text-sm text-zinc-400">Use AI to generate 5 short videos explaining common IT problems your clients face. Post them across social media.</p>
          </div>
          <div className="bg-zinc-800 p-6 rounded-2xl border border-zinc-700">
            <div className="text-indigo-400 font-bold text-xl mb-2">Week 4</div>
            <h4 className="font-semibold mb-2">Outreach</h4>
            <p className="text-sm text-zinc-400">Send 20 personalized video messages to ideal clients offering a free technical audit of their current website or app.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
