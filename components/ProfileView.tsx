
import React from 'react';
import { CompanyProfile, Job } from '../types';

interface ProfileViewProps {
  companyProfile: CompanyProfile | null;
  postedJobs: Job[];
  onLogout: () => void;
  onEditProfile: () => void;
  onEditJob: (job: Job) => void;
  onDeleteJob: (jobId: string) => void;
  onOpenInfoPage: (title: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ 
  companyProfile, 
  postedJobs,
  onLogout,
  onEditProfile,
  onEditJob,
  onDeleteJob,
  onOpenInfoPage
}) => {
  const accountLinks = [
    { label: 'About Us', icon: 'info' },
    { label: 'Privacy Policy', icon: 'privacy_tip' },
    { label: 'Disclaimer', icon: 'warning' },
    { label: 'Terms and Conditions', icon: 'gavel' },
    { label: 'Contact Us', icon: 'mail' },
  ];

  if (!companyProfile) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center h-full min-h-screen bg-background-light dark:bg-background-dark p-6">
             <div className="bg-primary/10 p-6 rounded-full mb-6">
                <span className="material-symbols-outlined text-6xl text-primary">domain</span>
             </div>
             <h2 className="text-2xl font-bold text-center text-zinc-900 dark:text-white mb-2">Create Company Profile</h2>
             <p className="text-center text-zinc-500 dark:text-zinc-400 mb-8 max-w-xs">
                Register your company to start posting video job reels and managing applications.
             </p>
             <button 
                onClick={onEditProfile} 
                className="w-full max-w-xs bg-primary text-white font-bold py-4 rounded-xl shadow-lg hover:bg-primary/90 transition-all active:scale-[0.98]"
            >
                Register Company
             </button>
        </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col h-full w-full bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-transparent dark:border-zinc-800">
        <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors opacity-0 pointer-events-none">
          <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-2xl">arrow_back</span>
        </button>
        <h1 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Company Profile</h1>
        <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors opacity-0 pointer-events-none">
          <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-2xl">more_horiz</span>
        </button>
      </header>

      <main className="flex-grow overflow-y-auto w-full max-w-2xl mx-auto pb-8">
        {/* Company Header */}
        <section className="flex p-4 flex-col items-center gap-4 mt-2">
            <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-28 w-28 border border-zinc-200 dark:border-zinc-700 shadow-sm"
            style={{ backgroundImage: `url("${companyProfile.logo}")` }}
            />
            <div className="flex flex-col items-center justify-center">
                <p className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">
                    {companyProfile.name}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal text-center mt-1">
                    {companyProfile.email} • {companyProfile.mobile}
                </p>
            </div>
            <button 
                onClick={onEditProfile}
                className="flex items-center justify-center gap-2 px-6 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-900 dark:text-white font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
                <span className="material-symbols-outlined text-lg">edit</span>
                Edit Profile
            </button>
        </section>

        {/* Posted Jobs Section */}
        <section className="px-4 mt-4">
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3 border-b border-zinc-200 dark:border-zinc-800">
            Posted Jobs ({postedJobs.length})
          </h2>
          <div className="flex flex-col gap-4 mt-4">
            {postedJobs.length > 0 ? (
                postedJobs.map((job) => (
                    <div key={job.id} className="bg-white dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex gap-4">
                            <div 
                                className="h-12 w-12 rounded-lg bg-cover bg-center shrink-0"
                                style={{ backgroundImage: `url("${job.companyLogo}")`}}
                            />
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-zinc-900 dark:text-white truncate">{job.title}</h3>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">{job.location}</p>
                            </div>
                            <div className="text-xs text-zinc-400 whitespace-nowrap">{job.postedTime}</div>
                        </div>
                        <div className="flex gap-2 mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-700/50">
                            <button 
                                onClick={() => onEditJob(job)}
                                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                            >
                                <span className="material-symbols-outlined text-lg">edit</span>
                                Edit
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); onDeleteJob(job.id); }}
                                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                            >
                                <span className="material-symbols-outlined text-lg">delete</span>
                                Delete
                            </button>
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center py-8 text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/30 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700">
                    <p>No jobs posted yet.</p>
                </div>
            )}
          </div>
        </section>

        {/* Account Section */}
        <section className="px-4 mt-8 pb-8">
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pt-4 pb-2">Account</h2>
          <div className="space-y-2">
            {accountLinks.map((item, idx) => (
                <button 
                    key={idx} 
                    onClick={() => onOpenInfoPage(item.label)}
                    className="w-full flex items-center gap-4 bg-gray-100 dark:bg-zinc-800/50 p-3 rounded-lg min-h-14 justify-between cursor-pointer hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors active:scale-[0.99] text-left"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="text-white flex items-center justify-center rounded-lg bg-primary/20 text-primary shrink-0 size-10">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    <p className="text-gray-900 dark:text-white text-base font-medium leading-normal truncate">{item.label}</p>
                  </div>
                  <div className="shrink-0">
                    <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">chevron_right</span>
                  </div>
                </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
