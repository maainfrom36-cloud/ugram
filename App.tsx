
import React, { useState, useEffect } from 'react';
import { ViewState, Job, CompanyProfile, RegisteredUser, PageContent, Category, AppConfig } from './types';
import { MOCK_JOBS, MOCK_TIPS, MOCK_LOANS, DEFAULT_PAGES, MOCK_USERS, DEFAULT_CATEGORIES, MOCK_ADS, DEFAULT_APP_CONFIG } from './constants';
import { BottomNav } from './components/BottomNav';
import { ReelView } from './components/ReelView';
import { JobDetailsView } from './components/JobDetailsView';
import { DiscoverView } from './components/DiscoverView';
import { CreateJobView } from './components/CreateJobView';
import { CompanyRegistrationView } from './components/CompanyRegistrationView';
import { ProfileView } from './components/ProfileView';
import { InfoPageView } from './components/InfoPageView';
import { AdminLoginView } from './components/AdminLoginView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { WelcomeView } from './components/WelcomeView';
import { AdContainer } from './components/AdContainer';
import { supabase } from './supabaseClient';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.WELCOME);
  const [previousView, setPreviousView] = useState<ViewState>(ViewState.HOME);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set());
  const [likedTipIds, setLikedTipIds] = useState<Set<string>>(new Set());
  
  // App Config
  const [appConfig, setAppConfig] = useState<AppConfig>(DEFAULT_APP_CONFIG);

  // State for Jobs and Company
  const [allJobs, setAllJobs] = useState<Job[]>(MOCK_JOBS);
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
  const [postedJobs, setPostedJobs] = useState<Job[]>([]);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  
  // Admin & Content State
  const [pageContents, setPageContents] = useState<Record<string, PageContent>>(DEFAULT_PAGES);
  const [adminTips, setAdminTips] = useState<Job[]>(MOCK_TIPS);
  const [adminLoans, setAdminLoans] = useState<Job[]>(MOCK_LOANS);
  const [adminGovtJobs, setAdminGovtJobs] = useState<Job[]>([]);
  const [adminAds, setAdminAds] = useState<Job[]>(MOCK_ADS);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(MOCK_USERS);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);

  // Info Page State
  const [infoPageTitle, setInfoPageTitle] = useState<string>('');
  
  // Navigation State
  const [openDiscoverWithSaved, setOpenDiscoverWithSaved] = useState(false);
  const [navCount, setNavCount] = useState(0);
  const [showInterstitial, setShowInterstitial] = useState(false);

  // --- SUPABASE DATA FETCHING ---
  useEffect(() => {
    if (!supabase) return; // Fallback to mocks if no client

    const fetchSupabaseData = async () => {
        try {
            // 1. Fetch Config
            const { data: configData } = await supabase.from('app_config').select('config').eq('id', 1).single();
            if (configData && configData.config && Object.keys(configData.config).length > 0) {
                setAppConfig({ ...DEFAULT_APP_CONFIG, ...configData.config });
            }

            // 2. Fetch Categories
            const { data: catData } = await supabase.from('categories').select('*');
            if (catData && catData.length > 0) setCategories(catData);

            // 3. Fetch Users
            const { data: userData } = await supabase.from('users').select('*');
            if (userData && userData.length > 0) setRegisteredUsers(userData);

            // 4. Fetch All Items (Jobs, Tips, Loans, Ads)
            const { data: jobData } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
            
            if (jobData) {
                const mappedJobs: Job[] = jobData.map((j: any) => ({
                    id: j.id,
                    title: j.title,
                    company: j.company,
                    companyLogo: j.company_logo,
                    location: j.location,
                    salary: j.salary,
                    type: j.type,
                    tags: j.tags || [],
                    postedTime: j.posted_time,
                    description: j.description,
                    bgImage: j.bg_image,
                    videoUrl: j.video_url,
                    isRemote: j.is_remote,
                    likes: j.likes,
                    applyUrl: j.apply_url,
                    isGovt: j.is_govt,
                    isAd: j.is_ad,
                    adActionType: j.ad_action_type,
                    adTarget: j.ad_target,
                    isCodeAd: j.is_code_ad,
                    htmlCode: j.html_code,
                    category: j.category,
                    responsibilities: j.responsibilities,
                    qualifications: j.qualifications,
                    aboutCompany: j.about_company,
                    callNumber: j.call_number,
                    whatsappNumber: j.whatsapp_number
                }));

                setAllJobs(mappedJobs.filter(j => j.type === 'Full-time' || j.type === 'Part-time' || j.type === 'Contract'));
                setAdminTips(mappedJobs.filter(j => j.type === 'Tip'));
                setAdminLoans(mappedJobs.filter(j => j.type === 'Loan'));
                setAdminGovtJobs(mappedJobs.filter(j => j.isGovt));
                setAdminAds(mappedJobs.filter(j => j.isAd));
            }

        } catch (error) {
            console.error("Error loading data from Supabase:", error);
        }
    };

    fetchSupabaseData();
  }, []);

  // --- SUPABASE PERSISTENCE HELPER ---
  const saveJobToDb = async (job: Job) => {
    if (!supabase) return;
    const dbJob = {
        id: job.id,
        title: job.title,
        company: job.company,
        company_logo: job.companyLogo,
        location: job.location,
        salary: job.salary,
        type: job.type,
        tags: job.tags,
        posted_time: job.postedTime,
        description: job.description,
        bg_image: job.bgImage,
        video_url: job.videoUrl,
        is_remote: job.isRemote,
        likes: job.likes,
        apply_url: job.applyUrl,
        is_govt: job.isGovt,
        is_ad: job.isAd,
        ad_action_type: job.adActionType,
        ad_target: job.adTarget,
        is_code_ad: job.isCodeAd,
        html_code: job.htmlCode,
        category: job.category,
        responsibilities: job.responsibilities,
        qualifications: job.qualifications,
        about_company: job.aboutCompany,
        call_number: job.callNumber,
        whatsapp_number: job.whatsappNumber
    };
    await supabase.from('jobs').upsert(dbJob);
  };

  const deleteJobFromDb = async (jobId: string) => {
      if(!supabase) return;
      await supabase.from('jobs').delete().eq('id', jobId);
  };

  const saveConfigToDb = async (newConfig: AppConfig) => {
      if(!supabase) return;
      await supabase.from('app_config').upsert({ id: 1, config: newConfig });
  };

  // --- META TAG INJECTION (MONETAG) ---
  useEffect(() => {
    const metaName = 'monetag';
    let metaTag = document.querySelector(`meta[name="${metaName}"]`);
    const content = appConfig.metaVerificationCode;

    if (content) {
        if (!metaTag) {
            metaTag = document.createElement('meta');
            metaTag.setAttribute('name', metaName);
            document.head.appendChild(metaTag);
        }
        metaTag.setAttribute('content', content);
    } else if (metaTag) {
        document.head.removeChild(metaTag);
    }
  }, [appConfig.metaVerificationCode]);

  // --- INTERSTITIAL LOGIC ---
  useEffect(() => {
     if (appConfig.adManager && appConfig.adManager.interstitialCode) {
         if (navCount > 0 && navCount % 3 === 0) {
             setShowInterstitial(true);
         }
     }
  }, [navCount, appConfig]);

  // --- AD INJECTION HELPER ---
  const injectAds = (items: Job[], ads: Job[]) => {
      const result = [];
      let adIndex = 0;
      const nativeCode = appConfig.adManager?.nativeCode;
      const videoCode = appConfig.adManager?.videoCode;

      for (let i = 0; i < items.length; i++) {
        result.push(items[i]);
        if ((i + 1) % 4 === 0) {
            const rotation = adIndex % 3;
            if (rotation === 1 && nativeCode) {
                 result.push({
                     id: `native-ad-${i}`,
                     title: 'Sponsored',
                     company: 'Ad',
                     companyLogo: '',
                     location: '',
                     salary: '',
                     type: 'Ad',
                     tags: [],
                     postedTime: '',
                     description: '',
                     isCodeAd: true,
                     htmlCode: nativeCode
                 } as Job);
            } else if (rotation === 2 && videoCode) {
                 result.push({
                     id: `video-ad-${i}`,
                     title: 'Sponsored Video',
                     company: 'Ad',
                     companyLogo: '',
                     location: '',
                     salary: '',
                     type: 'Ad',
                     tags: [],
                     postedTime: '',
                     description: '',
                     isCodeAd: true,
                     htmlCode: videoCode
                 } as Job);
            } else if (ads.length > 0) {
                const ad = ads[Math.floor(adIndex / 3) % ads.length];
                result.push({ ...ad, id: `ad-injected-${ad.id}-${i}` }); 
            }
            adIndex++;
        }
      }
      return result;
  };

  const getDisplayJobs = () => {
      const content = [...adminGovtJobs, ...allJobs];
      return injectAds(content, adminAds);
  };
  
  const getDisplayTips = () => {
      return injectAds(adminTips, adminAds);
  };

  const handleNavigate = (view: ViewState) => {
    setNavCount(prev => prev + 1); 
    if (view === ViewState.DISCOVER) {
        setOpenDiscoverWithSaved(false);
    }
    setCurrentView(view);
  };

  const handleJobSelect = (job: Job) => {
    setNavCount(prev => prev + 1);
    setPreviousView(currentView);
    setSelectedJob(job);
    setCurrentView(ViewState.DETAILS);
  };

  const handleToggleSave = (jobId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedJobIds(prev => {
      const next = new Set(prev);
      if (next.has(jobId)) next.delete(jobId);
      else next.add(jobId);
      return next;
    });
  };

  const handleLikeTip = (jobId: string) => {
    const isLiked = likedTipIds.has(jobId);
    setLikedTipIds(prev => {
        const next = new Set(prev);
        if (isLiked) next.delete(jobId);
        else next.add(jobId);
        return next;
    });
    setAdminTips(prev => prev.map(tip => {
        if (tip.id === jobId) {
            const updatedTip = { ...tip, likes: (tip.likes || 0) + (isLiked ? -1 : 1) };
            saveJobToDb(updatedTip);
            return updatedTip;
        }
        return tip;
    }));
  };

  const handleBack = () => {
    setNavCount(prev => prev + 1);
    if (currentView === ViewState.DETAILS) {
        setCurrentView(previousView);
    } else {
        setCurrentView(ViewState.HOME);
    }
  };

  // Company & Job Management
  const handleRegisterCompany = async (profile: CompanyProfile) => {
    const newProfile: CompanyProfile = { ...profile, status: 'active' };
    setCompanyProfile(newProfile);
    // Use email as ID part to ensure consistency if no ID logic exists
    const newUser: RegisteredUser = { ...newProfile, id: `user_${profile.email.replace(/[^a-zA-Z0-9]/g, '')}`, joinedDate: new Date().toISOString().split('T')[0] };
    
    // DB Save using UPSERT to prevent errors on re-registration
    if (supabase) {
        await supabase.from('users').upsert(newUser);
    }
    
    setRegisteredUsers(prev => {
        const exists = prev.find(u => u.email === newUser.email);
        if (exists) return prev.map(u => u.email === newUser.email ? newUser : u);
        return [...prev, newUser];
    });

    if (currentView === ViewState.EDIT_COMPANY) setCurrentView(ViewState.PROFILE);
    else setCurrentView(ViewState.CREATE);
  };

  const handleUpdateCompany = async (profile: CompanyProfile) => {
    setCompanyProfile(profile);
    if (supabase && companyProfile) {
       // We assume the ID is consistent based on email/logic
       const userId = `user_${profile.email.replace(/[^a-zA-Z0-9]/g, '')}`;
       await supabase.from('users').update(profile).eq('id', userId);
    }
    
    setCurrentView(ViewState.PROFILE);
  };

  const handlePostJob = (jobData: Partial<Job>) => {
    if (!companyProfile) return;
    if (companyProfile.status === 'blocked') { alert("Your account is blocked."); return; }
    
    const newJob: Job = {
      id: Date.now().toString(),
      company: companyProfile.name,
      companyLogo: companyProfile.logo,
      title: jobData.title || 'Untitled',
      location: jobData.location || 'Remote',
      salary: jobData.salary || 'Competitive',
      type: jobData.type || 'Full-time',
      tags: jobData.tags || [],
      postedTime: 'Just now',
      description: jobData.description || '',
      bgImage: jobData.bgImage || '',
      videoUrl: jobData.videoUrl,
      isRemote: jobData.isRemote,
      responsibilities: jobData.responsibilities,
      qualifications: jobData.qualifications,
      aboutCompany: jobData.aboutCompany,
      callNumber: jobData.callNumber,
      whatsappNumber: jobData.whatsappNumber,
      category: jobData.category
    };
    
    saveJobToDb(newJob);
    
    setPostedJobs([newJob, ...postedJobs]);
    setAllJobs([newJob, ...allJobs]);
    setCurrentView(ViewState.PROFILE);
  };

  const handleUpdateJob = (jobData: Partial<Job>) => {
    if (!editingJob || !companyProfile) return;
    const updatedJob: Job = { ...editingJob, ...jobData, company: companyProfile.name, companyLogo: companyProfile.logo };
    
    saveJobToDb(updatedJob);
    
    setPostedJobs(postedJobs.map(job => job.id === updatedJob.id ? updatedJob : job));
    setAllJobs(allJobs.map(job => job.id === updatedJob.id ? updatedJob : job));
    setEditingJob(null);
    setCurrentView(ViewState.PROFILE);
  };

  const handleDeleteJob = (jobId: string) => {
    if (window.confirm("Are you sure?")) {
        deleteJobFromDb(jobId);
        setPostedJobs(postedJobs.filter(j => j.id !== jobId));
        setAllJobs(allJobs.filter(j => j.id !== jobId));
    }
  };

  const handleEditJobClick = (job: Job) => { setEditingJob(job); setCurrentView(ViewState.EDIT_JOB); };

  const handleShare = async (job: Job, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (navigator.share) {
      try { await navigator.share({ title: job.title, text: `Check out ${job.title}`, url: window.location.href }); } catch (error) { console.log('Error sharing:', error); }
    } else { alert(`Link copied for ${job.title}!`); }
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
        setCompanyProfile(null);
        setPostedJobs([]);
        setCurrentView(ViewState.HOME);
    }
  };

  const handleEditProfileClick = () => {
    if (companyProfile) setCurrentView(ViewState.EDIT_COMPANY);
    else setCurrentView(ViewState.CREATE);
  };

  const handleOpenInfoPage = (title: string) => { setInfoPageTitle(title); setCurrentView(ViewState.INFO_PAGE); };

  // --- ADMIN FUNCTIONS ---
  const handleAdminTrigger = () => { setCurrentView(ViewState.ADMIN_LOGIN); };
  const handleAdminLoginSuccess = () => { setCurrentView(ViewState.ADMIN_DASHBOARD); };
  
  const handleAdminBlockUser = async (userId: string) => {
    const user = registeredUsers.find(u => u.id === userId);
    if (!user) return;
    const newStatus = user.status === 'blocked' ? 'active' : 'blocked';
    
    if (supabase) {
        await supabase.from('users').update({ status: newStatus }).eq('id', userId);
    }
    
    setRegisteredUsers(prev => prev.map(u => {
        if (u.id === userId) {
            if (companyProfile && companyProfile.name === u.name) setCompanyProfile({ ...companyProfile, status: newStatus as 'active'|'blocked' });
            return { ...u, status: newStatus as 'active'|'blocked' };
        }
        return u;
    }));
  };

  const handleAdminDeleteUser = async (userId: string) => {
    if (window.confirm("Delete this user?")) {
        if (supabase) await supabase.from('users').delete().eq('id', userId);
        setRegisteredUsers(prev => prev.filter(u => u.id !== userId));
    }
  };

  // Generic DB handlers for admin
  const handleAdminPost = (item: Job, setList: React.Dispatch<React.SetStateAction<Job[]>>) => {
      saveJobToDb(item);
      setList(prev => [item, ...prev]);
  };
  const handleAdminUpdate = (item: Job, setList: React.Dispatch<React.SetStateAction<Job[]>>) => {
      saveJobToDb(item);
      setList(prev => prev.map(i => i.id === item.id ? item : i));
  };
  const handleAdminDelete = (itemId: string, setList: React.Dispatch<React.SetStateAction<Job[]>>) => {
      if (window.confirm("Delete item?")) {
          deleteJobFromDb(itemId);
          setList(prev => prev.filter(i => i.id !== itemId));
      }
  };

  // Tips
  const handleAdminPostTip = (tip: Job) => handleAdminPost(tip, setAdminTips);
  const handleAdminUpdateTip = (tip: Job) => handleAdminUpdate(tip, setAdminTips);
  const handleAdminDeleteTip = (tipId: string) => handleAdminDelete(tipId, setAdminTips);

  // Loans
  const handleAdminPostLoan = (loan: Job) => handleAdminPost(loan, setAdminLoans);
  const handleAdminUpdateLoan = (loan: Job) => handleAdminUpdate(loan, setAdminLoans);
  const handleAdminDeleteLoan = (loanId: string) => handleAdminDelete(loanId, setAdminLoans);

  // Govt Jobs
  const handleAdminPostGovtJob = (job: Job) => handleAdminPost(job, setAdminGovtJobs);
  const handleAdminUpdateGovtJob = (job: Job) => handleAdminUpdate(job, setAdminGovtJobs);
  const handleAdminDeleteGovtJob = (jobId: string) => handleAdminDelete(jobId, setAdminGovtJobs);

  // Ads
  const handleAdminPostAd = (ad: Job) => handleAdminPost(ad, setAdminAds);
  const handleAdminUpdateAd = (ad: Job) => handleAdminUpdate(ad, setAdminAds);
  const handleAdminDeleteAd = (adId: string) => handleAdminDelete(adId, setAdminAds);

  const handleAdminUpdatePage = (key: string, content: string) => {
    setPageContents(prev => ({ ...prev, [key]: { ...prev[key], content, lastUpdated: new Date().toISOString() } }));
  };

  const handleAdminAddCategory = async (name: string) => {
      const newCat = { id: `cat_${Date.now()}`, name };
      if (supabase) await supabase.from('categories').insert([newCat]);
      setCategories([...categories, newCat]);
  };
  
  const handleAdminDeleteCategory = async (id: string) => {
      if (supabase) await supabase.from('categories').delete().eq('id', id);
      setCategories(categories.filter(c => c.id !== id));
  };

  const handleUpdateAppConfig = (config: AppConfig) => {
      setAppConfig(config);
      saveConfigToDb(config);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.WELCOME:
        return <WelcomeView content={appConfig.welcomeContent} onStart={() => setCurrentView(ViewState.HOME)} />;
      case ViewState.HOME:
        return (
          <ReelView 
            jobs={getDisplayJobs()} 
            onDetailsClick={handleJobSelect} 
            savedJobIds={savedJobIds}
            onToggleSave={handleToggleSave}
            onShare={handleShare}
            onAdminTrigger={handleAdminTrigger}
            homeTitle={appConfig.homeTitle}
          />
        );
      case ViewState.DISCOVER:
        return <DiscoverView jobs={allJobs} onJobClick={handleJobSelect} savedJobIds={savedJobIds} onToggleSave={handleToggleSave} initialShowSaved={openDiscoverWithSaved} categories={categories} />;
      case ViewState.DETAILS:
        return selectedJob ? <JobDetailsView job={selectedJob} onBack={handleBack} isSaved={savedJobIds.has(selectedJob.id)} onToggleSave={() => handleToggleSave(selectedJob.id)} onShare={handleShare} /> : <div className="p-4 text-white">Job not found</div>;
      case ViewState.CREATE:
        if (!companyProfile) return <CompanyRegistrationView onRegister={handleRegisterCompany} onCancel={() => setCurrentView(ViewState.HOME)} />;
        return <CreateJobView onCancel={() => setCurrentView(ViewState.HOME)} onPost={handlePostJob} companyProfile={companyProfile} categories={categories} />;
      case ViewState.EDIT_COMPANY:
         return <CompanyRegistrationView onRegister={handleUpdateCompany} onCancel={() => setCurrentView(ViewState.PROFILE)} initialProfile={companyProfile} />;
      case ViewState.EDIT_JOB:
          if (!companyProfile) return null;
          return <CreateJobView onCancel={() => setCurrentView(ViewState.PROFILE)} onPost={handleUpdateJob} companyProfile={companyProfile} initialJob={editingJob} categories={categories} />;
      case ViewState.PROFILE:
        return <ProfileView companyProfile={companyProfile} postedJobs={postedJobs} onLogout={handleLogout} onEditProfile={handleEditProfileClick} onEditJob={handleEditJobClick} onDeleteJob={handleDeleteJob} onOpenInfoPage={handleOpenInfoPage} />;
      case ViewState.INFO_PAGE:
        return <InfoPageView title={infoPageTitle} onBack={() => setCurrentView(ViewState.PROFILE)} contentMap={pageContents} />;
      case ViewState.TIPS:
        return <ReelView jobs={getDisplayTips()} onDetailsClick={handleJobSelect} savedJobIds={savedJobIds} onToggleSave={handleToggleSave} onShare={handleShare} isTipsMode={true} onLikeToggle={handleLikeTip} likedJobIds={likedTipIds} />;
      case ViewState.LOANS:
        return <ReelView jobs={adminLoans} onDetailsClick={handleJobSelect} savedJobIds={savedJobIds} onToggleSave={handleToggleSave} onShare={handleShare} isLoanMode={true} />;
      case ViewState.ADMIN_LOGIN:
        return <AdminLoginView onLogin={handleAdminLoginSuccess} onCancel={() => setCurrentView(ViewState.HOME)} />;
      case ViewState.ADMIN_DASHBOARD:
        return (
            <AdminDashboardView 
                users={registeredUsers}
                tips={adminTips}
                loans={adminLoans}
                govtJobs={adminGovtJobs}
                ads={adminAds}
                pages={pageContents}
                categories={categories}
                appConfig={appConfig}
                onLogout={() => setCurrentView(ViewState.HOME)}
                onBlockUser={handleAdminBlockUser}
                onDeleteUser={handleAdminDeleteUser}
                onPostTip={handleAdminPostTip}
                onUpdateTip={handleAdminUpdateTip}
                onDeleteTip={handleAdminDeleteTip}
                onPostLoan={handleAdminPostLoan}
                onUpdateLoan={handleAdminUpdateLoan}
                onDeleteLoan={handleAdminDeleteLoan}
                onPostGovtJob={handleAdminPostGovtJob}
                onUpdateGovtJob={handleAdminUpdateGovtJob}
                onDeleteGovtJob={handleAdminDeleteGovtJob}
                onPostAd={handleAdminPostAd}
                onUpdateAd={handleAdminUpdateAd}
                onDeleteAd={handleAdminDeleteAd}
                onUpdatePage={handleAdminUpdatePage}
                onAddCategory={handleAdminAddCategory}
                onDeleteCategory={handleAdminDeleteCategory}
                onUpdateAppConfig={handleUpdateAppConfig}
            />
        );
      default:
        return null;
    }
  };

  const hideBottomNav = currentView === ViewState.DETAILS || 
                        currentView === ViewState.CREATE || 
                        currentView === ViewState.EDIT_COMPANY || 
                        currentView === ViewState.EDIT_JOB ||
                        currentView === ViewState.INFO_PAGE ||
                        currentView === ViewState.ADMIN_LOGIN ||
                        currentView === ViewState.ADMIN_DASHBOARD ||
                        currentView === ViewState.WELCOME;

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark relative">
      {appConfig.adManager?.bannerCode && (
          <div className="absolute top-0 left-0 right-0 z-[60] pointer-events-none">
             <div className="pointer-events-auto flex justify-center bg-black/50">
                <AdContainer code={appConfig.adManager.bannerCode} />
             </div>
          </div>
      )}
      {appConfig.adManager?.pushCode && (
          <div className="absolute top-20 right-4 z-[60]">
             <AdContainer code={appConfig.adManager.pushCode} />
          </div>
      )}
      {appConfig.adManager?.siteVideoCode && (
           <div className="absolute bottom-20 left-4 z-[60] w-48 h-32 bg-black shadow-2xl rounded-lg overflow-hidden border border-white/20">
               <button 
                  className="absolute top-0 right-0 bg-red-600 text-white text-[10px] px-2 z-10"
                  onClick={(e) => {
                      const parent = (e.target as HTMLElement).parentElement;
                      if(parent) parent.style.display = 'none';
                  }}
               >X</button>
               <AdContainer code={appConfig.adManager.siteVideoCode} className="w-full h-full" />
           </div>
      )}
      {showInterstitial && (
          <div className="absolute inset-0 z-[70] bg-black flex flex-col items-center justify-center p-4">
              <div className="w-full max-w-sm bg-white p-2 rounded relative">
                   <button 
                      onClick={() => setShowInterstitial(false)}
                      className="absolute -top-10 right-0 text-white font-bold p-2 bg-red-600 rounded-full"
                   >
                      CLOSE X
                   </button>
                   <AdContainer code={appConfig.adManager?.interstitialCode || ''} />
              </div>
          </div>
      )}

      <div className="flex-1 overflow-hidden relative">
        {renderContent()}
      </div>
      {!hideBottomNav && (
        <BottomNav currentView={currentView} onNavigate={handleNavigate} />
      )}
    </div>
  );
};

export default App;
