import React from 'react';

import { Badge } from "@/components/ui/badge";

const IntroSection = () => (
  <section className="min-h-screen flex items-center justify-center py-24 sm:py-32">
    <div className="container mx-auto px-4">
      {/* Grid container untuk layout dua kolom di layar medium ke atas */}
      <div className="grid md:grid-cols-2 gap-16 items-center">
        
        {/* Kolom Kiri: Teks Perkenalan */}
        <div className="flex flex-col gap-6 animate-fade-in-up">
          <p className="text-sm font-light text-slate-500 tracking-widest uppercase">
            Portfolio / 2025
          </p>
          <h1 className="text-5xl md:text-6xl font-light text-slate-900 leading-tight">
            Felix <br />
            Macaspac
          </h1>
          <p className="text-lg text-slate-600 max-w-md">
            Frontend Developer yang membuat pengalaman digital di persimpangan antara{' '}
            <strong className="font-medium text-slate-900">desain</strong>,{' '}
            <strong className="font-medium text-slate-900">teknologi</strong>, dan{' '}
            <strong className="font-medium text-slate-900">pengalaman pengguna</strong>.
          </p>
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <p className="text-sm text-slate-600">Available for work · Philippines</p>
          </div>
        </div>

        {/* Kolom Kanan: Info Saat Ini & Fokus */}
        <div className="flex flex-col gap-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          
          {/* Bagian "Currently" */}
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-light text-slate-500 tracking-widest uppercase">
              Currently
            </h2>
            <div>
              <p className="text-lg font-medium text-slate-800">Frontend Developer</p>
              <p className="text-md text-slate-600">@ Hububble</p>
              <p className="text-sm text-slate-500 mt-1">2021 — Present</p>
            </div>
          </div>
          
          {/* Bagian "Focus" */}
          <div className="flex flex-col gap-4">
             <h2 className="text-sm font-light text-slate-500 tracking-widest uppercase">
              Focus
            </h2>
            <div className="flex flex-wrap gap-2">
                {/* Gunakan komponen Badge dari shadcn/ui di sini */}
                <Badge>HubL</Badge>
                <Badge>React</Badge>
                <Badge>TypeScript</Badge>
                <Badge>HubSpot CMS</Badge>
                <Badge>Node.js</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default IntroSection;
