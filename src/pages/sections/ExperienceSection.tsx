import React from 'react';
import { Badge } from "@/components/ui/badge";

// Data untuk pengalaman kerja. Anda bisa menggantinya dengan data Anda sendiri.
const experiences = [
  {
    year: '2023',
    title: 'Senior Frontend Engineer',
    company: 'Vercel',
    description: 'Leading frontend architecture for developer tools and AI-powered features.',
    technologies: ['React', 'TypeScript', 'Next.js'],
  },
  {
    year: '2022',
    title: 'Frontend Engineer',
    company: 'Linear',
    description: 'Built performant interfaces for project management and team collaboration.',
    technologies: ['React', 'GraphQL', 'Framer Motion'],
  },
  {
    year: '2021',
    title: 'Full Stack Developer',
    company: 'Stripe',
    description: 'Developed payment infrastructure and merchant-facing dashboard features.',
    technologies: ['Ruby', 'React', 'PostgreSQL'],
  },
];


const ExperienceSection = () => (
  <section id="experience" className="py-24 sm:py-32 bg-white">
    <div className="container mx-auto px-4">
      
      {/* Header Section */}
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-4xl font-light text-slate-800">
          Selected Work
        </h2>
        <p className="text-sm text-slate-500">2019 — 2025</p>
      </div>
      
      {/* Daftar Pengalaman */}
      <div className="flex flex-col gap-8">
        {experiences.map((exp, index) => (
          <div 
            key={index} 
            className="grid md:grid-cols-4 gap-8 items-start py-8 border-b border-slate-200/80 transition-opacity duration-500 animate-fade-in-up"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            {/* Kolom Tahun */}
            <div className="md:col-span-1">
              <p className="text-lg text-slate-500">{exp.year}</p>
            </div>
            
            {/* Kolom Detail Pengalaman */}
            <div className="md:col-span-3 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h3 className="text-xl font-medium text-slate-900">{exp.title}</h3>
                  <p className="text-md text-slate-600">{exp.company}</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                  {exp.technologies.map((tech, i) => (
                    <Badge key={i}>{tech}</Badge>
                  ))}
                </div>
              </div>
              <p className="text-slate-600 max-w-lg">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
