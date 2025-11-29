import React from 'react';
import { WelcomeContent } from '../types';

interface WelcomeViewProps {
  content: WelcomeContent;
  onStart: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({ content, onStart }) => {
  return (
    <div 
        className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden p-6 text-center"
        style={{ backgroundColor: content.backgroundColor }}
    >
      {/* Floating Circles decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         {content.floatingImages.map((img, idx) => {
             // Calculate positions for a circular layout or random float
             const style: React.CSSProperties = {};
             if(idx === 0) { style.top = '10%'; style.left = '10%'; }
             if(idx === 1) { style.top = '15%'; style.right = '5%'; }
             if(idx === 2) { style.bottom = '30%'; style.left = '5%'; }
             if(idx === 3) { style.bottom = '35%'; style.right = '10%'; }
             
             return (
                 <div 
                    key={idx} 
                    className="absolute rounded-full p-1 bg-white/50 shadow-sm animate-[bounce_3s_infinite]" 
                    style={{ ...style, animationDelay: `${idx * 0.5}s` }}
                 >
                     <img src={img} className="w-14 h-14 rounded-full object-cover" alt="user" />
                 </div>
             )
         })}
         
         {/* Dashed Circle Lines (Simulated) */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] border-2 border-dashed border-orange-300/50 rounded-full animate-[spin_20s_linear_infinite]" style={{ marginTop: '-80px' }}></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border-2 border-dashed border-orange-200/40 rounded-full animate-[spin_30s_linear_infinite_reverse]" style={{ marginTop: '-80px' }}></div>
      </div>

      {/* Main Center Image */}
      <div className="relative z-10 mb-12 mt-4 animate-[fade-in-up_1s_ease-out]">
        <div className="w-72 h-72 rounded-full bg-orange-500/10 p-4 flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full border-4 border-orange-500/20 animate-pulse"></div>
            <div className="w-full h-full rounded-full bg-white overflow-hidden flex items-end justify-center relative shadow-2xl border-4 border-white">
                <img src={content.mainImage} className="w-full h-full object-cover" alt="Main" />
            </div>
        </div>
      </div>

      {/* Text Content */}
      <div className="relative z-20 max-w-lg flex flex-col items-center gap-4 animate-[fade-in-up_1.2s_ease-out]">
        <h1 className="text-4xl font-black text-slate-900 mb-2 leading-tight drop-shadow-sm">
            {content.title}
        </h1>
        <p className="text-slate-700/80 mb-8 text-lg font-medium leading-relaxed px-4 max-w-sm">
            {content.subtitle}
        </p>

        {/* Action Button */}
        <button 
            onClick={onStart}
            className="bg-slate-900 hover:bg-black text-white rounded-full w-20 h-20 flex items-center justify-center shadow-2xl transition-all hover:scale-105 active:scale-95 hover:shadow-orange-500/20"
        >
            <span className="material-symbols-outlined text-4xl">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};