import React, { useState } from 'react';
import { Project, PROJECT_STYLE_LABELS } from '../types';
import { Eye, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

interface ProjectsSectionProps {
  projects?: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects = [], onSelectProject }) => {
  const [filter, setFilter] = useState<string>('all');

  const safeProjects = Array.isArray(projects) ? projects : [];

  const filteredProjects = filter === 'all' 
    ? safeProjects 
    : safeProjects.filter(p => p.style === filter || p.roomType === filter || (p.rooms && p.rooms.includes(filter)));

  const styleFilterOptions = [
    { key: 'all', label: 'همه پروژه‌ها' },
    { key: 'modern_organic', label: 'مدرن ارگانیک' },
    { key: 'warm_minimal', label: 'مینیمال گرم' },
    { key: 'classic_nature', label: 'کلاسیک طبیعی' },
    { key: 'nordic_wood', label: 'اسکاندیناوی چوبی' },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="projects">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: '#2C221E' }}>
          پروژه‌های طراحی و اجرا شده
        </h2>
        <p className="text-base sm:text-lg" style={{ color: '#8C6D53' }}>
          نگاهی به آخرین آثار معماری داخلی ما که با عشق به جزئیات و آرامش فضا شکل گرفته‌اند.
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {styleFilterOptions.map(opt => {
            const isActive = filter === opt.key;
            return (
              <button
                key={opt.key}
                onClick={() => setFilter(opt.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive ? 'shadow-md' : 'hover:bg-[#8C6D53]/10'
                }`}
                style={{
                  backgroundColor: isActive ? '#8C6D53' : 'transparent',
                  color: isActive ? '#E6D5C3' : '#2C221E',
                  borderColor: '#8C6D53',
                  borderWidth: isActive ? '0' : '1px'
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            className="group bg-white rounded-3xl overflow-hidden border border-[#8C6D53]/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer text-start focus:outline-none focus:ring-2 focus:ring-[#8C6D53]"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg';
                }}
              />
              <div className="absolute top-4 start-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-[#2C221E] shadow-sm">
                {PROJECT_STYLE_LABELS[project.style] || project.style}
              </div>
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white/90 text-[#2C221E] px-4 py-2 rounded-xl text-sm font-semibold shadow-lg flex items-center gap-2">
                  <Eye className="w-4 h-4" /> مشاهده جزئیات پروژه
                </span>
              </div>
            </div>

            <div className="p-6 flex flex-col flex-grow space-y-3">
              <div className="flex items-center justify-between text-xs text-[#8C6D53]">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {project.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {project.year} | {project.area}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#2C221E] group-hover:text-[#8C6D53] transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-[#8C6D53] line-clamp-2 leading-relaxed">
                {project.description}
              </p>

              <div className="pt-3 border-t border-[#8C6D53]/10 mt-auto flex items-center justify-between text-xs font-medium text-[#2C221E]">
                <span className="flex items-center gap-1.5 text-[#8C6D53]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> اجرا شده برای {project.client}
                </span>
                <span className="text-[#8C6D53] group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1 inline-flex items-center">
                  جزئیات ←
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#8C6D53]/20 shadow-sm max-w-md mx-auto">
          <p className="text-[#8C6D53] text-base mb-4">پروژه‌ای با این ویژگی یافت نشد.</p>
          <button
            onClick={() => setFilter('all')}
            className="px-5 py-2.5 rounded-xl bg-[#8C6D53] text-[#E6D5C3] font-medium text-sm hover:bg-[#2C221E] transition-colors"
          >
            مشاهده همه پروژه‌ها
          </button>
        </div>
      )}
    </section>
  );
};
