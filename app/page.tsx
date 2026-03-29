'use client';

import React, { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div className="space-y-12">
      {/* Header section explaining the problem */}
      <section className="space-y-4 pt-4">
        <h2 className="text-3xl font-black italic uppercase text-zinc-900 tracking-tighter">
          The Problem Solver
        </h2>
        <div className="h-2 w-24 bg-blue-500 rounded-full" />
        <p className="text-zinc-500 font-medium leading-relaxed">
          Standard <span className="p-1 bg-zinc-100 rounded text-red-500">100vh</span> layouts break on iOS because Safari's toolbars and the virtual keyboard push the UI around. 
          This <span className="font-bold underline text-blue-500">Mobile Shell</span> uses <span className="font-bold">dvh</span> (Dynamic Viewport Height) to ensure your Header and Footer stay fixed while ONLY the content scrolls.
        </p>
      </section>

      {/* Form section to demonstrate keyboard handling */}
      <section className="bg-zinc-50 border border-zinc-100 p-6 rounded-[2rem] shadow-sm space-y-6">
        <div className="space-y-1">
           <h3 className="font-black uppercase text-xs text-zinc-400 tracking-widest">Interactive Test</h3>
           <p className="font-bold text-zinc-800">Tap below to open the keyboard:</p>
        </div>
        
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Your Name" 
            className="w-full bg-white border border-zinc-200 p-4 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-300"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <textarea 
            placeholder="Your Message..." 
            rows={4}
            className="w-full bg-white border border-zinc-200 p-4 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-zinc-300"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
          <button className="w-full bg-blue-500 text-white font-black uppercase p-4 rounded-xl shadow-[0_10px_30px_rgba(0,85,255,0.3)] active:scale-95 transition-all">
            Send Message
          </button>
        </div>

        <p className="text-[10px] text-zinc-400 font-medium italic">
          💡 Notice how the Header and Footer don't move when the keyboard opens!
        </p>
      </section>

      {/* Extra content to demonstrate internal scrolling */}
      <section className="space-y-6 pb-12 overflow-hidden">
        <h3 className="font-black uppercase text-xl text-zinc-900 italic tracking-tighter">Internal Scroll Box</h3>
        <div className="space-y-4 text-zinc-500">
           {Array.from({ length: 6 }).map((_, i) => (
             <div key={i} className="p-8 border-2 border-dashed border-zinc-100 rounded-[2rem] flex flex-col items-center justify-center text-center space-y-4">
               <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center font-black text-blue-300 text-2xl">
                 {i + 1}
               </div>
               <p className="text-sm">This is long content to demonstrate that the <span className="font-bold underline">Flex-1 Scroll Box</span> handle large amounts of data without leaking out of the viewport.</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}
