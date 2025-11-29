import React, { useState, useMemo, useEffect } from 'react';
import { Job, Category } from '../types';

interface DiscoverViewProps {
  jobs: Job[];
  onJobClick: (job: Job) => void;
  savedJobIds: Set<string>;
  onToggleSave: (jobId: string, e?: React.MouseEvent) => void;
  initialShowSaved?: boolean;
  categories: Category[];
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({ 
  jobs, 
  onJobClick, 
  savedJobIds, 
  onToggleSave, 
  initialShowSaved = false,
  categories
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showRemote, setShowRemote] = useState(false);
  const [showFullTime, setShowFullTime] = useState(false);
  const [showSavedOnly, setShowSavedOnly] = useState(initialShowSaved);
  
  // Category Filtering
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  
  // Experience Level Filtering
  const [selectedExpLevel, setSelectedExpLevel] = useState<string | null>(null);
  const [isExpDropdownOpen, setIsExpDropdownOpen] = useState(false);
  const expLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Lead'];


  // Sync state with prop if it changes (e.g. navigation from Profile)
  useEffect(() => {
    if (initialShowSaved) {
        setShowSavedOnly(true);
    }
  }, [initialShowSaved]);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Search
      const query = searchQuery.toLowerCase();
      const matchesSearch = job.title.toLowerCase().includes(query) || 
                            job.company.toLowerCase().includes(query) ||
                            job.location.toLowerCase().includes(query);
      
      // Filters
      const matchesRemote = showRemote ? job.isRemote : true;
      const matchesFullTime = showFullTime ? job.type === 'Full-time' : true;
      const matchesSaved = showSavedOnly ? savedJobIds.has(job.id) : true;
      const matchesCategory = selectedCategory ? job.category === selectedCategory : true;
      
      // Mock Exp Logic: In real app, this would be a field on the job
      const matchesExp = selectedExpLevel ? job.title.toLowerCase().includes(selectedExpLevel.toLowerCase().split(' ')[0]) || job.description.toLowerCase().includes(selectedExpLevel.toLowerCase()) : true;

      return matchesSearch && matchesRemote && matchesFullTime && matchesSaved && matchesCategory && matchesExp;
    });
  }, [jobs, searchQuery, showRemote, showFullTime, showSavedOnly, savedJobIds, selectedCategory, selectedExpLevel]);

  const handleCategorySelect = (catName: string) => {
    setSelectedCategory(selectedCategory === catName ? null : catName);
    setIsCategoryDropdownOpen(false);
  };
  
  const handleExpSelect = (exp: string) => {
    setSelectedExpLevel(selectedExpLevel === exp ? null : exp);
    setIsExpDropdownOpen(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-background-light dark:bg-background-dark border-b border-transparent dark:border-zinc-800 transition-colors shadow-sm">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top App Bar */}
          <div className="flex items-center p-4 pb-2">
            <button className="flex size-12 shrink-0 items-center justify-center text-slate-800 dark:text-white rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-3xl">arrow_back</span>
            </button>
            <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-tight text-slate-800 dark:text-white">Discover Jobs</h2>
            <button 
              onClick={() => setShowSavedOnly(!showSavedOnly)}
              className={`flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors ${showSavedOnly ? 'text-primary' : 'text-slate-800 dark:text-white'}`}
            >
              <span className={`material-symbols-outlined text-3xl ${showSavedOnly ? 'fill-1' : ''}`}>bookmark</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="px-4 py-2">
            <label className="flex flex-col min-w-40 h-12 w-full group">
              <div className="flex w-full flex-1 items-stretch rounded-full h-full ring-1 ring-transparent focus-within:ring-primary">
                <div className="text-slate-500 dark:text-slate-400 flex border-r-0 border-slate-200 dark:border-slate-700 bg-slate-200 dark:bg-slate-800 items-center justify-center pl-4 rounded-l-full">
                  <span className="material-symbols-outlined group-focus-within:text-primary transition-colors">search</span>
                </div>
                <input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-full text-slate-800 dark:text-white focus:outline-0 focus:ring-0 border-0 bg-slate-200 dark:bg-slate-800 h-full placeholder:text-slate-500 dark:placeholder:text-slate-400 px-4 pl-2 text-base font-normal leading-normal" 
                  placeholder="Search jobs, keywords, or company" 
                />
              </div>
            </label>
          </div>

          {/* Filter Chips */}
          <div className="relative">
            <div className="flex gap-3 px-4 py-3 overflow-x-auto whitespace-nowrap no-scrollbar">
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">tune</span>
                <p className="text-sm font-medium leading-normal text-slate-800 dark:text-white">All Filters</p>
                </button>
                
                <button 
                onClick={() => setShowRemote(!showRemote)}
                className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 border transition-colors ${showRemote ? 'bg-primary/20 border-primary text-primary' : 'bg-slate-200 dark:bg-slate-800 border-transparent text-slate-800 dark:text-white'}`}
                >
                <span className="material-symbols-outlined">location_on</span>
                <p className="text-sm font-medium leading-normal">Remote</p>
                </button>
                
                {/* Industry / Category Filter */}
                <button 
                  onClick={() => {
                      setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
                      setIsExpDropdownOpen(false);
                  }}
                  className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 border transition-colors ${selectedCategory ? 'bg-primary/20 border-primary text-primary' : 'bg-slate-200 dark:bg-slate-800 border-transparent text-slate-800 dark:text-white'}`}
                >
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">cases</span>
                  <p className="text-sm font-medium leading-normal">{selectedCategory || 'Industry'}</p>
                </button>
                
                <button 
                onClick={() => setShowFullTime(!showFullTime)}
                className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 border transition-colors ${showFullTime ? 'bg-primary/20 border-primary text-primary' : 'bg-slate-200 dark:bg-slate-800 border-transparent text-slate-800 dark:text-white'}`}
                >
                <span className="material-symbols-outlined">schedule</span>
                <p className="text-sm font-medium leading-normal">Full-time</p>
                </button>
                
                {/* Experience Level Filter */}
                <button 
                  onClick={() => {
                      setIsExpDropdownOpen(!isExpDropdownOpen);
                      setIsCategoryDropdownOpen(false);
                  }}
                  className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 border transition-colors ${selectedExpLevel ? 'bg-primary/20 border-primary text-primary' : 'bg-slate-200 dark:bg-slate-800 border-transparent text-slate-800 dark:text-white'}`}
                >
                  <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">signal_cellular_alt</span>
                  <p className="text-sm font-medium leading-normal">{selectedExpLevel || 'Experience'}</p>
                </button>
            </div>

            {/* Sub-menu for Categories */}
            {isCategoryDropdownOpen && (
                <div className="absolute left-0 right-0 top-full z-20 bg-white dark:bg-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-700 shadow-xl p-4 animate-fadeIn">
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategorySelect(cat.name)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium border ${selectedCategory === cat.name ? 'bg-primary text-white border-primary' : 'bg-zinc-100 dark:bg-zinc-700 border-transparent dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-600'}`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
            
            {/* Sub-menu for Experience */}
            {isExpDropdownOpen && (
                <div className="absolute left-0 right-0 top-full z-20 bg-white dark:bg-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-700 shadow-xl p-4 animate-fadeIn">
                    <div className="flex flex-wrap gap-2">
                        {expLevels.map(exp => (
                            <button
                                key={exp}
                                onClick={() => handleExpSelect(exp)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium border ${selectedExpLevel === exp ? 'bg-primary text-white border-primary' : 'bg-zinc-100 dark:bg-zinc-700 border-transparent dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-600'}`}
                            >
                                {exp}
                            </button>
                        ))}
                    </div>
                </div>
            )}
          </div>

          {/* Search Results Count */}
          <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal pb-3 pt-1 px-4">
            Showing {filteredJobs.length} jobs
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <main 
        className="flex-1 overflow-y-auto p-4 pb-20"
        onClick={() => {
            if(isCategoryDropdownOpen) setIsCategoryDropdownOpen(false);
            if(isExpDropdownOpen) setIsExpDropdownOpen(false);
        }}
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => {
              const isSaved = savedJobIds.has(job.id);
              return (
                <div 
                  key={job.id} 
                  onClick={() => onJobClick(job)}
                  className="bg-white dark:bg-slate-800/50 rounded-lg p-4 flex gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:scale-[0.99] border border-transparent dark:border-slate-700/50"
                >
                  <div 
                    className="h-14 w-14 object-cover rounded-full flex-shrink-0 bg-cover bg-center border border-slate-100 dark:border-slate-700"
                    style={{ backgroundImage: `url("${job.companyLogo}")`}}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white truncate">{job.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 truncate">{job.company}</p>
                    <p className="text-slate-500 dark:text-slate-500 text-sm mt-1 truncate">{job.location} • {job.salary}</p>
                    {job.category && <p className="text-primary text-xs font-medium mt-1">{job.category}</p>}
                  </div>
                  <div className="flex flex-col items-end justify-between shrink-0 h-14">
                    <button 
                      onClick={(e) => onToggleSave(job.id, e)}
                      className="text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors"
                    >
                      <span className={`material-symbols-outlined ${isSaved ? 'text-primary fill-1' : ''}`}>
                        {isSaved ? 'bookmark' : 'bookmark_border'}
                      </span>
                    </button>
                    <span className="text-xs text-slate-500 dark:text-slate-500">{job.postedTime}</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500 dark:text-slate-400">
              <span className="material-symbols-outlined text-5xl mb-2">search_off</span>
              <p>No jobs found matching your criteria</p>
            </div>
          )}
        </div>
        {/* Extra padding at bottom to avoid overlap with nav */}
        <div className="h-4"></div>
      </main>
    </div>
  );
};