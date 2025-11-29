
import React, { useRef } from 'react';
import { Job } from '../types';
import { AdContainer } from './AdContainer';

interface ReelViewProps {
  jobs: Job[];
  onDetailsClick: (job: Job) => void;
  savedJobIds: Set<string>;
  onToggleSave: (jobId: string, e?: React.MouseEvent) => void;
  onShare: (job: Job, e?: React.MouseEvent) => void;
  onAdminTrigger?: () => void;
  isTipsMode?: boolean;
  isLoanMode?: boolean;
  onLikeToggle?: (jobId: string) => void;
  likedJobIds?: Set<string>;
  homeTitle?: string; // New Prop
}

export const ReelView: React.FC<ReelViewProps> = ({ 
  jobs, 
  onDetailsClick, 
  savedJobIds, 
  onToggleSave, 
  onShare,
  onAdminTrigger,
  isTipsMode = false,
  isLoanMode = false,
  onLikeToggle,
  likedJobIds = new Set(),
  homeTitle = 'For You'
}) => {
  const clickCountRef = useRef(0);
  // Using any to avoid TS environment conflicts (NodeJS.Timeout vs number)
  const clickTimeoutRef = useRef<any>(null);

  const handleTitleClick = () => {
    clickCountRef.current += 1;
    
    if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
    }

    if (clickCountRef.current === 3) {
        if (onAdminTrigger) onAdminTrigger();
        clickCountRef.current = 0;
    } else {
        clickTimeoutRef.current = setTimeout(() => {
            clickCountRef.current = 0;
        }, 1000); // Reset count if not clicked 3 times within 1 second
    }
  };

  const handleApplyClick = (url?: string) => {
    if (url) {
        window.open(url, '_blank');
    } else {
        alert("Link not available.");
    }
  };
  
  const handleWhatsAppClick = (number?: string) => {
      if (number) {
          window.open(`https://wa.me/${number.replace(/[^0-9]/g, '')}`, '_blank');
      } else {
          alert("Number not available.");
      }
  };

  const getPageTitle = () => {
    if (isTipsMode) return 'Career Tips';
    if (isLoanMode) return 'Loans';
    return homeTitle;
  };

  return (
    <div className="relative h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-black">
      {jobs.map((job) => {
        const isSaved = savedJobIds.has(job.id);
        // Robust check for likedJobIds in case it's undefined
        const isLiked = likedJobIds ? likedJobIds.has(job.id) : false;
        const isAd = job.isAd;

        if (job.isCodeAd && job.htmlCode) {
           return (
             <div key={job.id} className="relative h-full w-full snap-start flex-shrink-0 bg-black flex items-center justify-center">
                <div className="w-full h-full max-w-md mx-auto pointer-events-auto flex flex-col items-center justify-center">
                   <AdContainer code={job.htmlCode} className="w-full h-full overflow-hidden" />
                   <div className="absolute top-2 right-2 bg-white/20 px-2 py-1 rounded text-[10px] text-white">Ad</div>
                </div>
             </div>
           );
        }

        return (
          <div key={job.id} className="relative h-full w-full snap-start flex-shrink-0">
            
            {/* Background Media - Full width/height */}
            {job.videoUrl ? (
                <div className="absolute inset-0 bg-black">
                    <video 
                        src={job.videoUrl}
                        className="absolute top-0 left-0 w-full h-full object-cover"
                        loop
                        autoPlay
                        muted
                        playsInline
                        webkit-playsinline="true"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                </div>
            ) : (
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url("${job.bgImage}")` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />
                </div>
            )}

            {/* Content Container - Centered and constrained */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              <div className="w-full h-full max-w-md mx-auto relative pointer-events-auto">
                
                {/* Top App Bar (Overlaid) */}
                <div className="absolute top-0 left-0 right-0 z-10 p-4 pt-10">
                  <div className="flex items-center justify-between">
                    <h2 
                        onClick={handleTitleClick}
                        className="text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1 select-none cursor-default active:opacity-80 pointer-events-auto"
                    >
                        {getPageTitle()}
                    </h2>
                    <div className="flex items-center gap-2">
                      <button className="flex cursor-pointer items-center justify-center rounded-full h-10 w-10 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 transition-colors">
                        <span className="material-symbols-outlined text-2xl">search</span>
                      </button>
                      <button className="flex cursor-pointer items-center justify-center rounded-full h-10 w-10 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 transition-colors">
                        <span className="material-symbols-outlined text-2xl">notifications</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Vertical Actions */}
                <div className="absolute bottom-24 right-3 z-20 flex flex-col items-center gap-4">
                  
                  {/* Standard Save - Hide for Ads */}
                  {!isAd && (
                      <div className="flex flex-col items-center gap-2 text-center">
                        <button 
                        onClick={(e) => onToggleSave(job.id, e)}
                        className={`flex size-12 items-center justify-center rounded-full backdrop-blur-sm transition-transform active:scale-95 ${isSaved ? 'bg-primary text-white' : 'bg-white/10 text-white'}`}
                        >
                        <span className={`material-symbols-outlined text-2xl ${isSaved ? 'fill-1' : ''}`}>bookmark</span>
                        </button>
                        <p className="text-white text-xs font-medium leading-normal">{isSaved ? 'Saved' : 'Save'}</p>
                    </div>
                  )}

                  {isTipsMode && !isAd && (
                      <div className="flex flex-col items-center gap-2 text-center">
                        <button 
                          onClick={(e) => {
                             e.stopPropagation();
                             if(onLikeToggle) onLikeToggle(job.id);
                          }}
                          className={`flex size-12 items-center justify-center rounded-full backdrop-blur-sm transition-transform active:scale-95 ${isLiked ? 'text-red-500 bg-white/10' : 'bg-white/10 text-white'}`}
                        >
                          <span className={`material-symbols-outlined text-2xl ${isLiked ? 'fill-1' : ''}`}>favorite</span>
                        </button>
                        <p className="text-white text-xs font-medium leading-normal">{job.likes}</p>
                      </div>
                  )}
                  
                  {!isTipsMode && !isLoanMode && !isAd && (
                      <>
                        <div className="flex flex-col items-center gap-2 text-center">
                            <button 
                            onClick={(e) => onShare(job, e)}
                            className="flex size-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-transform active:scale-95 hover:bg-white/20"
                            >
                            <span className="material-symbols-outlined text-2xl">share</span>
                            </button>
                            <p className="text-white text-xs font-medium leading-normal">Share</p>
                        </div>
                        <div className="flex flex-col items-center gap-2 text-center mt-2">
                            <button 
                            onClick={() => onDetailsClick(job)}
                            className="flex size-14 items-center justify-center rounded-full bg-primary text-white backdrop-blur-sm shadow-lg transition-transform active:scale-95 hover:bg-primary/90"
                            >
                            <span className="material-symbols-outlined text-3xl">arrow_forward</span>
                            </button>
                        </div>
                      </>
                  )}

                  {/* Apply Buttons for Loans / Ads */}
                  {(isLoanMode || isAd) && (
                      <div className="flex flex-col items-center gap-2 text-center mt-2">
                        {(!isAd || job.adActionType === 'link') && (
                            <>
                                <button 
                                onClick={() => handleApplyClick(isAd ? job.adTarget : job.applyUrl)}
                                className="flex size-14 items-center justify-center rounded-full bg-green-600 text-white backdrop-blur-sm shadow-lg transition-transform active:scale-95 hover:bg-green-500"
                                >
                                <span className="material-symbols-outlined text-3xl">open_in_new</span>
                                </button>
                                <p className="text-white text-xs font-bold leading-normal">Apply</p>
                            </>
                        )}
                        {isAd && job.adActionType === 'whatsapp' && (
                             <>
                                <button 
                                onClick={() => handleWhatsAppClick(job.adTarget)}
                                className="flex size-14 items-center justify-center rounded-full bg-green-500 text-white backdrop-blur-sm shadow-lg transition-transform active:scale-95 hover:bg-green-400"
                                >
                                <span className="material-symbols-outlined text-3xl">chat</span>
                                </button>
                                <p className="text-white text-xs font-bold leading-normal">WhatsApp</p>
                            </>
                        )}
                      </div>
                  )}

                </div>

                {/* Bottom Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-4 pb-20 text-white pointer-events-none">
                  {isAd && <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded mb-2 inline-block">SPONSORED</span>}
                  
                  <div className="flex items-center gap-3 mb-3 pointer-events-auto">
                    <div 
                      className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-white/20"
                      style={{ backgroundImage: `url("${job.companyLogo}")` }}
                    />
                    <p className="text-white text-base font-bold leading-tight tracking-[-0.015em]">{job.company}</p>
                  </div>
                  <h3 className="text-2xl font-bold leading-tight tracking-tight mb-2 pointer-events-auto">{job.title}</h3>
                  <p className="text-gray-300 text-sm font-normal leading-normal mb-4 pointer-events-auto">{job.location} • {job.salary}</p>
                  <div className="flex gap-2 flex-wrap pointer-events-auto">
                    {job.tags.map((tag, idx) => (
                      <div key={idx} className="flex h-7 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white/20 px-3 backdrop-blur-sm">
                        <p className="text-white text-xs font-medium leading-normal">{tag}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        );
      })}
    </div>
  );
};
