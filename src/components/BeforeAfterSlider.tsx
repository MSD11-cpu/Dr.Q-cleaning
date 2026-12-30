import React, { useState, useRef } from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../data/siteContent.ts';

export const BeforeAfterSlider: React.FC = () => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const currentCase = BEFORE_AFTER_CASES[activeCaseIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.min(Math.max((x / rect.width) * 100, 5), 95);
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl overflow-hidden">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Proven Visual Evidence</span>
            <span aria-hidden="true">·</span>
            <span>Real Lagos Projects</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Real Cleaning. Real Results.
          </h3>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
            A professional cleaning service should be able to show you what it can do. Drag the slider to witness our actual restoration work.
          </p>
        </div>

        {/* Case Toggle Buttons */}
        <div className="flex items-center gap-2 p-1 bg-slate-800 rounded-lg shrink-0">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveCaseIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap ${
                activeCaseIndex === idx
                  ? 'bg-[#0056D2] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {idx === 0 ? 'Toilet Mineral Stain Removal' : 'Luxury Kitchen Post-Construction'}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Comparison Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <div
            ref={containerRef}
            className="relative w-full aspect-4/3 sm:aspect-16/10 rounded-xl overflow-hidden select-none cursor-ew-resize bg-black border border-slate-700"
            onMouseDown={() => (isDragging.current = true)}
            onMouseUp={() => (isDragging.current = false)}
            onMouseLeave={() => (isDragging.current = false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Background) */}
            <img
              src={currentCase.afterImg}
              alt={`${currentCase.title} - After Cleaning by Dr. Q`}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-emerald-600/90 backdrop-blur-xs text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm shadow-md">
              AFTER DR. Q CLEANING
            </div>

            {/* Before Image (Foreground with Clip Path) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentCase.beforeImg}
                alt={`${currentCase.title} - Before Cleaning`}
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
                  height: '100%',
                }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-xs text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm shadow-md">
                BEFORE
              </div>
            </div>

            {/* Divider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg border-2 border-[#0056D2] font-bold text-xs">
                ↔
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400 mt-2 px-1">
            <span>← Slide left to reveal AFTER</span>
            <span>Slide right to see BEFORE →</span>
          </div>
        </div>

        {/* Project Case Details */}
        <div className="lg:col-span-4 space-y-4">
          <div className="inline-block px-2.5 py-1 text-xs font-semibold bg-blue-900/60 text-blue-300 rounded border border-blue-700/50">
            {currentCase.category}
          </div>
          <h4 className="text-xl font-bold text-white">
            {currentCase.title}
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {currentCase.desc}
          </p>

          <div className="pt-2 border-t border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Location: {currentCase.location}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% genuine Dr. Q project photography</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Rotary floor extraction and hospital-grade disinfection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
