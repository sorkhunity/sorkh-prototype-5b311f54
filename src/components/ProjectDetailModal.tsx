import React from 'react';
import { ProjectItem } from '../types';
import { X, Calendar, MapPin, Tag, CheckCircle2, Sparkles } from 'lucide-react';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="absolute inset-0" 
        onClick={onClose}
      />
      <div 
        role="dialog" 
        aria-modal="true" 
        aria-label={project.title}
        className="relative bg-[#E6D5C3] border border-[#8C6D53]/30 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          aria-label="بستن پنجره"
          className="absolute top-5 left-5 p-2 rounded-full bg-white/80 hover:bg-white text-[#2C221E] transition-colors shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden mb-6 shadow-md">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#8C6D53] text-[#E6D5C3]">
              <Tag className="w-3.5 h-3.5" />
              {project.category}
            </span>
            <div className="flex items-center gap-4 text-xs text-[#2C221E]/75">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#8C6D53]" />
                {project.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#8C6D53]" />
                {project.year}
              </span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#2C221E]">
            {project.title}
          </h2>

          <p className="text-sm sm:text-base text-[#2C221E]/80 leading-relaxed">
            {project.description}
          </p>

          <div className="pt-4 border-t border-[#8C6D53]/20">
            <h4 className="text-sm font-semibold text-[#2C221E] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8C6D53]" />
              ویژگی‌های شاخص پروژه:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#2C221E]/80 bg-white/50 px-3 py-2 rounded-xl border border-[#8C6D53]/10">
                  <CheckCircle2 className="w-4 h-4 text-[#8C6D53] flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
