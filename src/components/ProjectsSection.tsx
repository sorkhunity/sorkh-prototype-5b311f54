import React, { useState } from 'react';
import { Project, ROOM_LABELS } from '../types';
import { Eye, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, onSelectProject }) => {
  const [filter, setFilter] = useState<string>('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.style === filter || p.rooms.includes(filter as any));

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
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === 'all' 
                ? 'shadow-md' 
                : 'hover:bg-[#8C6D53]/10'
            }`}
            style={{
              backgroundColor: filter === 'all' ? '#8C6D53' : 'transparent',
              color: filter === 'all' ? '#E6D5C3' : '#2C221E',
              borderColor: '#8C6D53',
              borderWidth: filter === 'all' ? '0' : '1px'
            }}
          >
            همه پروژه‌ها
          </button>
          <button
            onClick={() => setFilter('современный')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === 'современный' ? 'shadow-md' : 'hover:bg-[#8C6D53]/10'
            }`}
            style={{
              backgroundColor: filter === 'современный' ? '#8C6D53' : 'transparent',
              color: filter === 'современный' ? '#E6D5C3' : '#2C221E',
              borderColor: '#8C6D53',
              borderWidth: filter === 'современный' ? '0' : '1px'
            }}
          >
            مدرن گرم
          </button>
          <button
            onClick={() => setFilter('сканди')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === 'сканди' ? 'shadow-md' : 'hover:bg-[#8C6D53]/10'
            }`}
            style={{
              backgroundColor: filter === 'сканди' ? '#8C6D53' : 'transparent',
              color: filter === 'сканди' ? '#E6D5C3' : '#2C221E',
              borderColor: '#8C6D53',
              borderWidth: filter === 'сканди' ? '0' : '1px'
            }}
          >
            اسکاندیناوی
          </button>
          <button
            onClick={() => setFilter('living')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === 'living' ? 'shadow-md' : 'hover:bg-[#8C6D53]/10'
            }`}
            style={{
              backgroundColor: filter === 'living' ? '#8C6D53' : 'transparent',
              color: filter === 'living' ? '#E6D5C3' : '#2C221E',
              borderColor: '#8C6D53',
              borderWidth: filter === 'living' ? '0' : '1px'
            }}
          >
            نشیمن و پذیرایی
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col bg-white border border-[#8C6D53]/20"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
              
              <div className="absolute top-4 right-4 bg-[#8C6D53] text-[#E6D5C3] px-3 py-1 rounded-full text-xs font-semibold shadow">
                {project.style === 'современный' ? 'مدرن گرم' : project.style === 'сканди' ? 'اسکاندیناوی طبیعی' : 'کلاسیک ملایم'}
              </div>

              <div className="absolute bottom-4 right-4 left-4 text-white">
                <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                <div className="flex items-center gap-3 text-xs opacity-90">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {project.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {project.year}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <p className="text-sm line-clamp-2" style={{ color: '#2C221E', opacity: 0.8 }}>
                {project.description}
              </p>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.rooms.map(room => (
                    <span
                      key={room}
                      className="text-xs px-2.5 py-1 rounded-md"
                      style={{ backgroundColor: '#E6D5C3', color: '#2C221E' }}
                    >
                      {ROOM_LABELS[room] || room}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t flex items-center justify-between" style={{ borderColor: 'rgba(140, 109, 83, 0.2)' }}>
                  <span className="text-xs font-semibold" style={{ color: '#8C6D53' }}>
                    {project.area} متر مربع
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-sm font-bold group-hover:translate-x-1 transition-transform"
                    style={{ color: '#2C221E' }}
                  >
                    <span>جزئیات پروژه</span>
                    <Eye className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
