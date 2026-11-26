import React, { useState } from 'react';
import { Project, ROOM_LABELS } from '../types';
import { X, CheckCircle, Clock, MapPin, Layers, Sparkles } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onBookConsultation: (projectTitle: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onBookConsultation
}) => {
  if (!project) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [booked, setBooked] = useState(false);

  const images = [project.image, ...project.gallery];

  const handleConsultClick = () => {
    onBookConsultation(project.title);
    setBooked(true);
    setTimeout(() => setBooked(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-3xl bg-[#E6D5C3] shadow-2xl border border-[#8C6D53]/30 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-4 sm:p-6 bg-[#E6D5C3]/95 backdrop-blur border-b border-[#8C6D53]/20">
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#8C6D53] text-[#E6D5C3]">
              {ROOM_LABELS[project.roomType] || project.roomType}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold mt-1" style={{ color: '#2C221E' }}>
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#8C6D53]/10 hover:bg-[#8C6D53]/20 transition-colors text-[#2C221E]"
            aria-label="بستن"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Gallery showcase */}
          <div className="space-y-3">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-md bg-white">
              <img
                src={images[activeImageIndex]}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    activeImageIndex === idx ? 'border-[#8C6D53] scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`تصویر ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h3 className="text-lg font-bold" style={{ color: '#2C221E' }}>درباره این پروژه</h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#2C221E' }}>
                {project.fullDescription}
              </p>

              <div className="pt-4 border-t border-[#8C6D53]/20 space-y-3">
                <h4 className="font-bold text-sm" style={{ color: '#2C221E' }}>مصالح و متریال‌های مصرفی:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.materialsUsed.map((mat, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white text-[#2C221E] shadow-sm border border-[#8C6D53]/20 flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-[#8C6D53]" />
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar info box */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#8C6D53]/20 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="font-bold text-base border-b pb-2" style={{ color: '#2C221E', borderColor: 'rgba(140, 109, 83, 0.2)' }}>
                  مشخصات پروژه
                </h4>

                <div className="space-y-3 text-sm" style={{ color: '#2C221E' }}>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#8C6D53]" />
                    <span>موقعیت: {project.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#8C6D53]" />
                    <span>مدت اجرا: {project.duration}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Layers className="w-4 h-4 text-[#8C6D53]" />
                    <span>سبک طراحی: {project.style}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-xs text-[#8C6D53] block mb-1">هزینه تخمینی اجرا</span>
                  <span className="text-xl font-bold" style={{ color: '#2C221E' }}>
                    {project.budgetRange}
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleConsultClick}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow ${
                    booked ? 'bg-green-700 text-white' : 'bg-[#8C6D53] text-[#E6D5C3] hover:bg-[#8C6D53]/90'
                  }`}
                >
                  {booked ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>درخواست مشاوره ثبت شد!</span>
                    </>
                  ) : (
                    <span>درخواست مشاوره این سبک</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
