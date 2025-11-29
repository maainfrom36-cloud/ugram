
import React from 'react';
import { Job } from '../types';

interface JobDetailsViewProps {
  job: Job;
  onBack: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
  onShare: (job: Job) => void;
}

export const JobDetailsView: React.FC<JobDetailsViewProps> = ({ job, onBack, isSaved, onToggleSave, onShare }) => {
  return (
    <div className="relative flex h-full w-full flex-col bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Top App Bar - Sticky at top */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-background-light/80 p-4 pb-2 backdrop-blur-sm dark:bg-background-dark/80 border-b border-transparent dark:border-zinc-800 shrink-0">
        <div className="w-full max-w-3xl mx-auto flex items-center justify-between">
          <button 
              onClick={onBack}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-stone-800 dark:text-white transition-colors hover:bg-stone-200 dark:hover:bg-zinc-800 active:scale-95"
          >
            <span className="material-symbols-outlined text-3xl">arrow_back</span>
          </button>
          <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-stone-900 dark:text-white">Details</h1>
          <button 
            onClick={() => onShare(job)}
            className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-stone-800 dark:text-white transition-colors hover:bg-stone-200 dark:hover:bg-zinc-800 active:scale-95"
          >
            <span className="material-symbols-outlined text-2xl">share</span>
          </button>
        </div>
      </header>

      {/* Main Content - Scrollable area */}
      <main className="flex-1 overflow-y-auto w-full">
        <div className="max-w-3xl mx-auto pb-32">
          
          {/* Profile Header */}
          <div className="p-4 @container">
            <div className="flex w-full flex-col gap-4">
              <div className="flex items-center gap-4">
                <div 
                  className="aspect-square w-20 shrink-0 rounded-lg bg-cover bg-center bg-no-repeat border border-zinc-200 dark:border-zinc-700"
                  style={{ backgroundImage: `url("${job.companyLogo}")` }}
                />
                <div className="flex flex-col">
                  <p className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-stone-900 dark:text-white">{job.title}</p>
                  <p className="text-base font-normal leading-normal text-stone-600 dark:text-gray-400">{job.company}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chips */}
          <div className="flex flex-wrap gap-3 p-4 pt-0">
            <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4">
              <p className="text-sm font-medium leading-normal text-primary">{job.type}</p>
            </div>
            {job.isRemote && (
              <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4">
                <p className="text-sm font-medium leading-normal text-primary">Remote</p>
              </div>
            )}
            <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4">
              <p className="text-sm font-medium leading-normal text-primary">{job.salary}</p>
            </div>
          </div>

          {/* Location with Map Snippet */}
          <div className="px-4 pb-2">
            <div className="flex items-center gap-4 rounded-lg bg-white p-4 dark:bg-zinc-800 shadow-sm">
              <div className="flex shrink-0 items-center justify-center rounded-lg bg-primary/20 size-10 text-primary">
                <span className="material-symbols-outlined text-2xl">location_on</span>
              </div>
              <div className="flex-1">
                <p className="text-base font-normal leading-normal text-stone-900 dark:text-white">{job.location}</p>
                <p className="text-sm font-normal leading-normal text-stone-600 dark:text-gray-400">Remote eligible</p>
              </div>
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-200 dark:bg-zinc-700">
                <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9mMOfDnW1s-cKBXc_GwCzpJyo89d_R56yZ0gFMxJ58J7yc0SArMURYKkza8xolH5nJfGvoFGkO7Qqt802-drJMRcQZWyElheNDsnZNJMwyK3ai-Idx8IuRHE1uzCrGv0am6dON3dA77zn5q6RpunMYPG-2PvXWqeNtWROcUbUj5H0TTQutsiTDPp4n5489M8v6kmOekrpTMfNwyHE_gaaPJUfPSmnoqBC4c5nvaxJw_4cW0VK43lMDu2OI8XzQqMpYx9Iv4y_RHw" alt="Map" />
              </div>
            </div>
          </div>

          {/* Accordions */}
          <div className="flex flex-col p-4">
            <div className="flex flex-col rounded-lg bg-white dark:bg-zinc-800 shadow-sm">
              
              {/* Job Description */}
              <details className="group flex flex-col px-4 py-2" open>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                  <p className="font-medium leading-normal text-stone-900 dark:text-white">Job Description</p>
                  <span className="material-symbols-outlined text-stone-600 transition-transform group-open:rotate-180 dark:text-gray-400">expand_more</span>
                </summary>
                <p className="pb-2 text-sm font-normal leading-normal text-stone-600 dark:text-gray-400 whitespace-pre-line">
                  {job.description}
                </p>
              </details>
              <div className="mx-4 h-px bg-stone-200 dark:bg-zinc-700"></div>
              
              {/* Responsibilities */}
              <details className="group flex flex-col px-4 py-2">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                  <p className="font-medium leading-normal text-stone-900 dark:text-white">Responsibilities</p>
                  <span className="material-symbols-outlined text-stone-600 transition-transform group-open:rotate-180 dark:text-gray-400">expand_more</span>
                </summary>
                <div className="pb-2 pl-2 text-sm font-normal leading-normal text-stone-600 dark:text-gray-400 whitespace-pre-line">
                    {job.responsibilities ? (
                        <ul className="list-disc pl-4 space-y-1">
                            {job.responsibilities.split('\n').filter(Boolean).map((line, i) => (
                                <li key={i}>{line}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>No specific responsibilities listed.</p>
                    )}
                </div>
              </details>
              <div className="mx-4 h-px bg-stone-200 dark:bg-zinc-700"></div>
              
              {/* Qualifications */}
              <details className="group flex flex-col px-4 py-2">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                  <p className="font-medium leading-normal text-stone-900 dark:text-white">Qualifications</p>
                  <span className="material-symbols-outlined text-stone-600 transition-transform group-open:rotate-180 dark:text-gray-400">expand_more</span>
                </summary>
                <div className="pb-2 pl-2 text-sm font-normal leading-normal text-stone-600 dark:text-gray-400 whitespace-pre-line">
                    {job.qualifications ? (
                        <ul className="list-disc pl-4 space-y-1">
                            {job.qualifications.split('\n').filter(Boolean).map((line, i) => (
                                <li key={i}>{line}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>No specific qualifications listed.</p>
                    )}
                </div>
              </details>
              <div className="mx-4 h-px bg-stone-200 dark:bg-zinc-700"></div>
              
              {/* About the Company */}
              <details className="group flex flex-col px-4 py-2">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-2 list-none">
                  <p className="font-medium leading-normal text-stone-900 dark:text-white">About the Company</p>
                  <span className="material-symbols-outlined text-stone-600 transition-transform group-open:rotate-180 dark:text-gray-400">expand_more</span>
                </summary>
                <p className="pb-2 text-sm font-normal leading-normal text-stone-600 dark:text-gray-400 whitespace-pre-line">
                   {job.aboutCompany || `${job.company} is a leading company in the industry.`}
                </p>
              </details>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Action Footer */}
      <footer className="absolute bottom-0 z-20 w-full border-t border-stone-200 bg-background-light/80 p-4 backdrop-blur-sm dark:border-zinc-700 dark:bg-background-dark/80">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <button 
            onClick={onToggleSave}
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary transition-transform active:scale-95 ${isSaved ? 'bg-primary text-white' : 'text-primary bg-transparent'}`}
          >
            <span className={`material-symbols-outlined text-2xl ${isSaved ? 'fill-1' : ''}`}>bookmark</span>
          </button>
          
          <div className="flex-1 flex gap-2 overflow-x-auto no-scrollbar">
            {job.isGovt ? (
                /* Govt Job - Apply Link Only */
                <a 
                    href={job.applyUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => {
                        if (!job.applyUrl) {
                            e.preventDefault();
                            alert("No application link provided.");
                        }
                    }}
                    className="flex-1 min-w-[120px] flex items-center justify-center gap-2 h-12 rounded-full bg-primary text-base font-bold text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                    <span className="material-symbols-outlined">open_in_new</span>
                    Apply Now
                </a>
            ) : (
                /* Standard Job - Contact Buttons */
                <>
                    <a 
                        href={job.callNumber ? `tel:${job.callNumber}` : '#'}
                        onClick={(e) => {
                            if (!job.callNumber) {
                                e.preventDefault();
                                alert("No contact number provided for this job.");
                            }
                        }}
                        className="flex-1 min-w-[120px] flex items-center justify-center gap-2 h-12 rounded-full bg-primary text-base font-bold text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
                    >
                        <span className="material-symbols-outlined">call</span>
                        Call Now
                    </a>
                    
                    <a 
                        href={job.whatsappNumber ? `https://wa.me/${job.whatsappNumber.replace(/[^0-9]/g, '')}` : '#'}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => {
                            if (!job.whatsappNumber) {
                                e.preventDefault();
                                alert("No WhatsApp number provided for this job.");
                            }
                        }}
                        className="flex-1 min-w-[120px] flex items-center justify-center gap-2 h-12 rounded-full bg-green-600 text-base font-bold text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
                    >
                            <span className="material-symbols-outlined">chat</span>
                            WhatsApp
                    </a>
                </>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
