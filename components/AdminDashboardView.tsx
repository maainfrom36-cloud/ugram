
import React, { useState, useRef } from 'react';
import { RegisteredUser, Job, PageContent, Category, AppConfig } from '../types';

interface AdminDashboardViewProps {
  users: RegisteredUser[];
  tips: Job[];
  loans?: Job[]; 
  govtJobs?: Job[];
  ads?: Job[]; // Ads
  pages: Record<string, PageContent>;
  categories: Category[]; 
  appConfig?: AppConfig; // New Prop
  onLogout: () => void;
  onBlockUser: (userId: string) => void;
  onDeleteUser: (userId: string) => void;
  onPostTip: (tip: Job) => void;
  onUpdateTip: (tip: Job) => void;
  onDeleteTip: (tipId: string) => void;
  onPostLoan?: (loan: Job) => void; 
  onUpdateLoan?: (loan: Job) => void;
  onDeleteLoan?: (loanId: string) => void;
  onPostGovtJob?: (job: Job) => void; 
  onUpdateGovtJob?: (job: Job) => void; 
  onDeleteGovtJob?: (jobId: string) => void; 
  onPostAd?: (ad: Job) => void;
  onUpdateAd?: (ad: Job) => void;
  onDeleteAd?: (adId: string) => void;
  onUpdatePage: (pageKey: string, content: string) => void;
  onAddCategory: (name: string) => void; 
  onDeleteCategory: (id: string) => void; 
  onUpdateAppConfig?: (config: AppConfig) => void; // New Handler
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  users,
  tips,
  loans = [],
  govtJobs = [],
  ads = [],
  pages,
  categories,
  appConfig,
  onLogout,
  onBlockUser,
  onDeleteUser,
  onPostTip,
  onUpdateTip,
  onDeleteTip,
  onPostLoan,
  onUpdateLoan,
  onDeleteLoan,
  onPostGovtJob,
  onUpdateGovtJob,
  onDeleteGovtJob,
  onPostAd,
  onUpdateAd,
  onDeleteAd,
  onUpdatePage,
  onAddCategory,
  onDeleteCategory,
  onUpdateAppConfig
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'tips' | 'loans' | 'govt' | 'ads' | 'pages' | 'categories' | 'config'>('users');
  
  // Shared Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [itemTitle, setItemTitle] = useState('');
  const [itemDesc, setItemDesc] = useState('');
  const [itemVideo, setItemVideo] = useState<string | null>(null);
  const [itemLogo, setItemLogo] = useState<string | null>(null);
  const [itemCategory, setItemCategory] = useState('');
  const [itemSubtitle, setItemSubtitle] = useState('');
  const [itemTags, setItemTags] = useState('');
  const [itemApplyUrl, setItemApplyUrl] = useState(''); 
  
  // Ad Specific State
  const [adActionType, setAdActionType] = useState<'link' | 'whatsapp'>('link');
  const [adTarget, setAdTarget] = useState('');

  // Ad Network Codes State
  const [adNativeCode, setAdNativeCode] = useState(appConfig?.adManager?.nativeCode || '');
  const [adInterstitialCode, setAdInterstitialCode] = useState(appConfig?.adManager?.interstitialCode || '');
  const [adBannerCode, setAdBannerCode] = useState(appConfig?.adManager?.bannerCode || '');
  const [adPushCode, setAdPushCode] = useState(appConfig?.adManager?.pushCode || '');
  const [adVideoCode, setAdVideoCode] = useState(appConfig?.adManager?.videoCode || '');
  const [adSiteVideoCode, setAdSiteVideoCode] = useState(appConfig?.adManager?.siteVideoCode || '');

  // New Fields for Govt Jobs / Details
  const [itemResponsibilities, setItemResponsibilities] = useState('');
  const [itemQualifications, setItemQualifications] = useState('');
  const [itemAboutCompany, setItemAboutCompany] = useState('');

  // Config State
  const [homeTitle, setHomeTitle] = useState(appConfig?.homeTitle || '');
  const [welcomeTitle, setWelcomeTitle] = useState(appConfig?.welcomeContent?.title || '');
  const [welcomeSubtitle, setWelcomeSubtitle] = useState(appConfig?.welcomeContent?.subtitle || '');
  const [welcomeMainImage, setWelcomeMainImage] = useState(appConfig?.welcomeContent?.mainImage || '');
  const [welcomeFloatingImages, setWelcomeFloatingImages] = useState<string[]>(appConfig?.welcomeContent?.floatingImages || []);
  const [welcomeBgColor, setWelcomeBgColor] = useState(appConfig?.welcomeContent?.backgroundColor || '');
  const [metaCode, setMetaCode] = useState(appConfig?.metaVerificationCode || ''); // Monetag Meta

  const videoInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const welcomeImageInputRef = useRef<HTMLInputElement>(null);
  const floatingImageInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Pages State
  const [selectedPage, setSelectedPage] = useState<string>(Object.keys(pages)[0]);
  const [pageContent, setPageContent] = useState(pages[Object.keys(pages)[0]].content);

  // Category State
  const [newCategory, setNewCategory] = useState('');

  const handlePageSelect = (key: string) => {
    setSelectedPage(key);
    setPageContent(pages[key].content);
  };

  const handleSavePage = () => {
    onUpdatePage(selectedPage, pageContent);
    alert(`${selectedPage} updated successfully!`);
  };

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        setItemVideo(URL.createObjectURL(file));
    }
  };

  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        setItemLogo(URL.createObjectURL(file));
    }
  };

  const handleWelcomeImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        setWelcomeMainImage(URL.createObjectURL(file));
    }
  };

  const handleFloatingImageSelect = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
      const file = e.target.files?.[0];
      if (file) {
          const url = URL.createObjectURL(file);
          const newImages = [...welcomeFloatingImages];
          newImages[index] = url;
          setWelcomeFloatingImages(newImages);
      }
  };

  const handleSaveConfig = () => {
      if (onUpdateAppConfig && appConfig) {
          onUpdateAppConfig({
              ...appConfig,
              homeTitle,
              metaVerificationCode: metaCode, // Save Meta Code
              welcomeContent: {
                  ...appConfig.welcomeContent,
                  title: welcomeTitle,
                  subtitle: welcomeSubtitle,
                  mainImage: welcomeMainImage,
                  floatingImages: welcomeFloatingImages,
                  backgroundColor: welcomeBgColor
              }
          });
          alert('App Configuration updated!');
      }
  };

  const handleSaveAdCodes = () => {
      if (onUpdateAppConfig && appConfig) {
          onUpdateAppConfig({
              ...appConfig,
              adManager: {
                  nativeCode: adNativeCode,
                  interstitialCode: adInterstitialCode,
                  bannerCode: adBannerCode,
                  pushCode: adPushCode,
                  videoCode: adVideoCode,
                  siteVideoCode: adSiteVideoCode
              }
          });
          alert('Ad Scripts Updated! Restart app or navigate to see changes.');
      }
  };

  const handleEditClick = (item: Job) => {
    setEditingId(item.id);
    setItemTitle(item.title);
    setItemDesc(item.description);
    setItemVideo(item.videoUrl || null);
    setItemLogo(item.companyLogo);
    setItemCategory(item.location);
    setItemSubtitle(item.salary);
    setItemTags(item.tags.join(', '));
    setItemApplyUrl(item.applyUrl || '');
    
    // Ad Specific
    if (item.isAd) {
        setAdActionType(item.adActionType || 'link');
        setAdTarget(item.adTarget || '');
    }

    // Set detail fields
    setItemResponsibilities(item.responsibilities || '');
    setItemQualifications(item.qualifications || '');
    setItemAboutCompany(item.aboutCompany || '');
    
    videoInputRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setItemTitle('');
    setItemDesc('');
    setItemVideo(null);
    setItemLogo(null);
    setItemCategory('');
    setItemSubtitle('');
    setItemTags('');
    setItemApplyUrl('');
    setItemResponsibilities('');
    setItemQualifications('');
    setItemAboutCompany('');
    setAdTarget('');
    setAdActionType('link');
  }

  const handleSaveItem = () => {
    if (!itemTitle || !itemDesc || !itemVideo) {
        alert("Please provide a Title, Description, and Video Reel.");
        return;
    }
    
    const tagsArray = itemTags ? itemTags.split(',').map(t => t.trim()).filter(Boolean) : [];
    const isLoan = activeTab === 'loans';
    const isGovt = activeTab === 'govt';
    const isAd = activeTab === 'ads';
    
    let type = 'Tip';
    if (isLoan) type = 'Loan';
    if (isGovt) type = 'Govt Job';
    if (isAd) type = 'Ad';

    const newItemData: Partial<Job> = {
        title: itemTitle,
        description: itemDesc,
        videoUrl: itemVideo,
        companyLogo: itemLogo || (isLoan || isAd ? 'https://cdn-icons-png.flaticon.com/512/2764/2764433.png' : 'https://cdn-icons-png.flaticon.com/512/4712/4712035.png'),
        location: itemCategory || (isLoan || isAd ? 'Sponsored' : (isGovt ? 'India' : 'Career Advice')),
        salary: itemSubtitle || (isLoan ? 'Funds' : (isGovt ? 'As per norms' : (isAd ? 'Offer' : 'Free'))),
        type: type,
        tags: tagsArray,
        applyUrl: (isLoan || isGovt) ? itemApplyUrl : undefined,
        isGovt: isGovt,
        isAd: isAd,
        adActionType: isAd ? adActionType : undefined,
        adTarget: isAd ? adTarget : undefined,
        company: isGovt ? 'Govt of India' : (isLoan ? 'Partner Bank' : (isAd ? 'Sponsor' : 'Job Reels Admin')), 
        category: isGovt ? 'Government' : undefined,
        
        responsibilities: itemResponsibilities,
        qualifications: itemQualifications,
        aboutCompany: itemAboutCompany
    };

    if (editingId) {
        // Update
        let list = tips;
        if (isLoan) list = loans;
        if (isGovt) list = govtJobs;
        if (isAd) list = ads;

        const existing = list.find(t => t.id === editingId);
        if (existing) {
            const updated: Job = { ...existing, ...newItemData };
            if (isLoan && onUpdateLoan) onUpdateLoan(updated);
            else if (isGovt && onUpdateGovtJob) onUpdateGovtJob(updated);
            else if (isAd && onUpdateAd) onUpdateAd(updated);
            else onUpdateTip(updated);
            
            alert(`${type} updated successfully!`);
        }
    } else {
        // Create
        const newItem: Job = {
            id: `${activeTab}-${Date.now()}`,
            postedTime: 'Just now',
            bgImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80', // Fallback
            isRemote: false,
            likes: 0,
            ...newItemData
        } as Job;

        if (isLoan && onPostLoan) onPostLoan(newItem);
        else if (isGovt && onPostGovtJob) onPostGovtJob(newItem);
        else if (isAd && onPostAd) onPostAd(newItem);
        else onPostTip(newItem);

        alert(`${type} posted successfully!`);
    }
    
    handleCancelEdit();
    if (videoInputRef.current) videoInputRef.current.value = '';
    if (logoInputRef.current) logoInputRef.current.value = '';
  };

  const handleCreateCategory = () => {
      if (newCategory.trim()) {
          onAddCategory(newCategory.trim());
          setNewCategory('');
      }
  };

  const renderItemList = () => {
      let items = tips;
      let onDelete: any = onDeleteTip;
      
      if (activeTab === 'loans') {
          items = loans;
          onDelete = onDeleteLoan;
      } else if (activeTab === 'govt') {
          items = govtJobs;
          onDelete = onDeleteGovtJob;
      } else if (activeTab === 'ads') {
          items = ads;
          onDelete = onDeleteAd;
      }

      return (
        <div>
            <h3 className="font-bold text-zinc-900 dark:text-white mb-2">Existing {activeTab === 'govt' ? 'Govt Jobs' : (activeTab === 'loans' ? 'Loans' : (activeTab === 'ads' ? 'Ads' : 'Tips'))}</h3>
            {items.map(item => (
                <div key={item.id} className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded mb-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex-1 min-w-0 pr-2">
                        <div className="dark:text-white truncate font-medium">{item.title}</div>
                        <div className="text-xs text-zinc-500">{item.postedTime}</div>
                    </div>
                    <div className="flex gap-2 shrink-0 self-end sm:self-auto">
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleEditClick(item); }}
                            className="p-1.5 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
                        >
                            <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); if(onDelete) onDelete(item.id); }}
                            className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200"
                        >
                            <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                    </div>
                </div>
            ))}
        </div>
      );
  };

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="bg-zinc-900 text-white p-4 flex justify-between items-center sticky top-0 z-20">
        <h1 className="text-xl font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">admin_panel_settings</span>
            Admin Panel
        </h1>
        <button 
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-bold transition-colors"
        >
            <span className="material-symbols-outlined text-lg">logout</span>
            Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 overflow-x-auto no-scrollbar">
        {['users', 'tips', 'loans', 'govt', 'ads', 'categories', 'pages', 'config'].map(tab => (
            <button 
                key={tab}
                onClick={() => { setActiveTab(tab as any); handleCancelEdit(); }}
                className={`flex-1 py-3 px-4 font-medium text-sm whitespace-nowrap ${activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-zinc-500'}`}
            >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20">
        {/* CONFIG TAB */}
        {activeTab === 'config' && (
            <div className="space-y-6">
                <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-4">App Configuration</h3>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-zinc-500 mb-1 block">Home Page Title ("For You")</label>
                            <input 
                                value={homeTitle}
                                onChange={(e) => setHomeTitle(e.target.value)}
                                className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1 block">Monetag Meta Verification Code</label>
                            <div className="text-xs text-zinc-500 mb-2">
                                Updates the &lt;meta name="monetag" content="..." /&gt; tag in the head.
                            </div>
                            <input 
                                value={metaCode}
                                onChange={(e) => setMetaCode(e.target.value)}
                                placeholder="e.g. 4ef6be191641bbfbd447b2de63abf67b"
                                className="w-full p-3 rounded border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-900/10 dark:text-white font-mono text-sm"
                            />
                        </div>
                        
                        <div className="border-t border-zinc-200 dark:border-zinc-700 pt-4 mt-4">
                            <h4 className="font-bold text-zinc-900 dark:text-white mb-4">Welcome Screen Settings</h4>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="text-xs font-bold text-zinc-500 mb-1 block">Welcome Title</label>
                                    <input 
                                        value={welcomeTitle}
                                        onChange={(e) => setWelcomeTitle(e.target.value)}
                                        className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-xs font-bold text-zinc-500 mb-1 block">Subtitle</label>
                                    <textarea 
                                        value={welcomeSubtitle}
                                        onChange={(e) => setWelcomeSubtitle(e.target.value)}
                                        className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                        rows={3}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-zinc-500 mb-1 block">Background Color (Hex)</label>
                                    <input 
                                        value={welcomeBgColor}
                                        onChange={(e) => setWelcomeBgColor(e.target.value)}
                                        className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                    />
                                </div>
                                
                                <div className="col-span-2 border-t border-zinc-200 dark:border-zinc-700 pt-4 mt-2">
                                    <label className="text-xs font-bold text-zinc-500 mb-2 block">Main Center Image</label>
                                    
                                    {/* URL Input */}
                                    <input 
                                      value={welcomeMainImage}
                                      onChange={(e) => setWelcomeMainImage(e.target.value)}
                                      placeholder="Paste URL or upload below"
                                      className="w-full p-3 mb-2 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white text-sm"
                                    />

                                    <div className="flex gap-4 items-center mb-4">
                                        <div 
                                            onClick={() => welcomeImageInputRef.current?.click()}
                                            className="size-20 rounded bg-cover bg-center border border-zinc-300 cursor-pointer"
                                            style={{ backgroundImage: `url("${welcomeMainImage}")` }}
                                        />
                                        <input 
                                            type="file" 
                                            ref={welcomeImageInputRef} 
                                            className="hidden" 
                                            accept="image/*" 
                                            onChange={handleWelcomeImageSelect}
                                        />
                                        <button 
                                            onClick={() => welcomeImageInputRef.current?.click()}
                                            className="text-sm bg-zinc-100 px-3 py-2 rounded hover:bg-zinc-200 dark:bg-zinc-700 dark:text-white"
                                        >
                                            Upload File
                                        </button>
                                    </div>

                                    <label className="text-xs font-bold text-zinc-500 mb-2 block">Floating Images (4 items)</label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {[0, 1, 2, 3].map((index) => (
                                            <div key={index} className="flex flex-col items-center">
                                                <div 
                                                    onClick={() => floatingImageInputRefs.current[index]?.click()}
                                                    className="size-16 rounded-full bg-cover bg-center border border-zinc-300 cursor-pointer hover:opacity-80 transition-opacity"
                                                    style={{ backgroundImage: `url("${welcomeFloatingImages[index]}")` }}
                                                />
                                                <input 
                                                    type="file" 
                                                    ref={(el) => floatingImageInputRefs.current[index] = el} 
                                                    className="hidden" 
                                                    accept="image/*" 
                                                    onChange={(e) => handleFloatingImageSelect(e, index)}
                                                />
                                                <button 
                                                    onClick={() => floatingImageInputRefs.current[index]?.click()}
                                                    className="text-[10px] mt-1 bg-zinc-100 px-2 py-1 rounded hover:bg-zinc-200 dark:bg-zinc-700 dark:text-white"
                                                >
                                                    Change
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={handleSaveConfig}
                            className="bg-primary text-white px-6 py-3 rounded font-bold hover:bg-primary/90 w-full mt-6"
                        >
                            Save Configuration
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* USERS TAB */}
        {activeTab === 'users' && (
            <div className="space-y-4">
                {users.length === 0 ? <p className="text-center text-zinc-500 mt-10">No users found.</p> : users.map(user => (
                    <div key={user.id} className="bg-white dark:bg-zinc-800 p-4 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div className="flex gap-3 items-center overflow-hidden">
                            <div className="size-10 rounded-full bg-cover bg-center shrink-0" style={{backgroundImage: `url('${user.logo}')`}} />
                            <div className="min-w-0">
                                <h3 className="font-bold text-zinc-900 dark:text-white truncate">{user.name}</h3>
                                <p className="text-xs text-zinc-500">{user.email}</p>
                            </div>
                        </div>
                        <div className="flex gap-2 shrink-0 self-end sm:self-auto">
                            <button 
                                onClick={(e) => { e.stopPropagation(); onBlockUser(user.id); }}
                                className={`p-2 rounded-lg ${user.status === 'blocked' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}
                            >
                                <span className="material-symbols-outlined">{user.status === 'blocked' ? 'check_circle' : 'block'}</span>
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); onDeleteUser(user.id); }}
                                className="p-2 bg-red-100 text-red-700 rounded-lg"
                            >
                                <span className="material-symbols-outlined">delete</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )}

        {/* CONTENT TABS */}
        {(activeTab === 'tips' || activeTab === 'loans' || activeTab === 'govt' || activeTab === 'ads') && (
            <div className="space-y-6">
                
                {/* AD NETWORK MANAGER (Only in ADS tab) */}
                {activeTab === 'ads' && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800 mb-6">
                        <h3 className="font-bold text-lg text-blue-900 dark:text-blue-100 mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined">code</span>
                            Ad Network Manager (Monetag/Google)
                        </h3>
                        <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">Paste your ad network scripts below. These will be injected into the app.</p>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-blue-800 dark:text-blue-200 mb-1 block">In-Feed Native Ad Script</label>
                                <textarea 
                                    value={adNativeCode}
                                    onChange={(e) => setAdNativeCode(e.target.value)}
                                    className="w-full p-2 rounded text-xs font-mono border border-blue-200 bg-white dark:bg-zinc-900 dark:text-white"
                                    rows={3}
                                    placeholder="<script>...</script>"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-blue-800 dark:text-blue-200 mb-1 block">In-Feed Video Ad Script (VAST/Player)</label>
                                <textarea 
                                    value={adVideoCode}
                                    onChange={(e) => setAdVideoCode(e.target.value)}
                                    className="w-full p-2 rounded text-xs font-mono border border-blue-200 bg-white dark:bg-zinc-900 dark:text-white"
                                    rows={3}
                                    placeholder="<script>...</script>"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-blue-800 dark:text-blue-200 mb-1 block">Site Video Ad (Floating/Global)</label>
                                <textarea 
                                    value={adSiteVideoCode}
                                    onChange={(e) => setAdSiteVideoCode(e.target.value)}
                                    className="w-full p-2 rounded text-xs font-mono border border-blue-200 bg-white dark:bg-zinc-900 dark:text-white"
                                    rows={3}
                                    placeholder="<script>...</script>"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-blue-800 dark:text-blue-200 mb-1 block">Interstitial/Popup Ad Script</label>
                                <textarea 
                                    value={adInterstitialCode}
                                    onChange={(e) => setAdInterstitialCode(e.target.value)}
                                    className="w-full p-2 rounded text-xs font-mono border border-blue-200 bg-white dark:bg-zinc-900 dark:text-white"
                                    rows={3}
                                    placeholder="<script>...</script>"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-blue-800 dark:text-blue-200 mb-1 block">Banner/Footer Ad Script</label>
                                <textarea 
                                    value={adBannerCode}
                                    onChange={(e) => setAdBannerCode(e.target.value)}
                                    className="w-full p-2 rounded text-xs font-mono border border-blue-200 bg-white dark:bg-zinc-900 dark:text-white"
                                    rows={3}
                                    placeholder="<script>...</script>"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-blue-800 dark:text-blue-200 mb-1 block">Push/Float Ad Script</label>
                                <textarea 
                                    value={adPushCode}
                                    onChange={(e) => setAdPushCode(e.target.value)}
                                    className="w-full p-2 rounded text-xs font-mono border border-blue-200 bg-white dark:bg-zinc-900 dark:text-white"
                                    rows={3}
                                    placeholder="<script>...</script>"
                                />
                            </div>
                            <button 
                                onClick={handleSaveAdCodes}
                                className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-blue-700"
                            >
                                Save Scripts
                            </button>
                        </div>
                    </div>
                )}

                <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
                            {editingId ? 'Edit Item' : (activeTab === 'ads' ? 'Post Local Sponsor Ad' : 'Post New Item')}
                        </h3>
                        {editingId && (
                            <button onClick={handleCancelEdit} className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-white">Cancel</button>
                        )}
                    </div>
                    
                    <div className="space-y-4">
                        {/* Video Upload Area */}
                        <div>
                             <label className="text-xs font-bold text-zinc-500 mb-1 block">Video Reel URL <span className="text-red-500">*</span></label>
                             <input 
                                value={itemVideo || ''}
                                onChange={(e) => setItemVideo(e.target.value)}
                                placeholder="Paste persistent Video URL (mp4) or upload below"
                                className="w-full p-3 mb-2 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white text-sm"
                             />
                             <div 
                                onClick={() => videoInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-lg p-4 cursor-pointer transition-colors flex flex-col items-center justify-center min-h-[100px] ${itemVideo ? 'border-primary bg-primary/5' : 'border-zinc-300 dark:border-zinc-600 hover:bg-zinc-50 dark:hover:bg-zinc-700'}`}
                            >
                                <input type="file" ref={videoInputRef} className="hidden" accept="video/*" onChange={handleVideoSelect} />
                                {itemVideo ? (
                                    <div className="flex flex-col items-center">
                                        <span className="material-symbols-outlined text-primary text-3xl mb-1">check_circle</span>
                                        <span className="text-xs font-medium text-primary">Video Set</span>
                                    </div>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined text-zinc-400 text-3xl mb-1">movie</span>
                                        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Or Tap to Upload File</span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Logo Upload */}
                        <div className="flex gap-4 items-center">
                            <div className="flex-1">
                                <label className="text-xs font-bold text-zinc-500 mb-1 block">Logo URL</label>
                                <input 
                                    value={itemLogo || ''}
                                    onChange={(e) => setItemLogo(e.target.value)}
                                    placeholder="Paste URL..."
                                    className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white text-sm"
                                />
                            </div>
                            <div 
                                onClick={() => logoInputRef.current?.click()}
                                className="size-14 rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-600 flex items-center justify-center cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-700 bg-cover bg-center shrink-0 mt-6"
                                style={{ backgroundImage: itemLogo ? `url("${itemLogo}")` : 'none' }}
                            >
                                {!itemLogo && <span className="material-symbols-outlined text-zinc-400">add_photo_alternate</span>}
                                <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={handleLogoSelect} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="text-xs font-bold text-zinc-500 mb-1 block">Title <span className="text-red-500">*</span></label>
                                <input 
                                    value={itemTitle}
                                    onChange={(e) => setItemTitle(e.target.value)}
                                    className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                    placeholder="Title"
                                />
                            </div>
                            
                            {/* Ad Specific Fields */}
                            {activeTab === 'ads' && (
                                <div className="col-span-2 grid grid-cols-2 gap-4 bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded border border-yellow-200 dark:border-yellow-700">
                                    <div>
                                        <label className="text-xs font-bold text-zinc-500 mb-1 block">Ad Button Type</label>
                                        <select 
                                            value={adActionType}
                                            onChange={(e) => setAdActionType(e.target.value as any)}
                                            className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                        >
                                            <option value="link">Link / Apply Now</option>
                                            <option value="whatsapp">WhatsApp Now</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-zinc-500 mb-1 block">Target (URL or Phone Number)</label>
                                        <input 
                                            value={adTarget}
                                            onChange={(e) => setAdTarget(e.target.value)}
                                            className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                            placeholder={adActionType === 'link' ? 'https://...' : '+1555...'}
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="text-xs font-bold text-zinc-500 mb-1 block">Category / Location</label>
                                <input 
                                    value={itemCategory}
                                    onChange={(e) => setItemCategory(e.target.value)}
                                    className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="text-xs font-bold text-zinc-500 mb-1 block">Subtitle / Salary (e.g. ₹15L - ₹20L)</label>
                                <input 
                                    value={itemSubtitle}
                                    onChange={(e) => setItemSubtitle(e.target.value)}
                                    className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                    placeholder="₹..."
                                />
                            </div>

                            <div className="col-span-2">
                                <label className="text-xs font-bold text-zinc-500 mb-1 block">Tags (comma separated)</label>
                                <input 
                                    value={itemTags}
                                    onChange={(e) => setItemTags(e.target.value)}
                                    className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                />
                            </div>

                            {(activeTab === 'loans' || activeTab === 'govt') && (
                                <div className="col-span-2">
                                    <label className="text-xs font-bold text-zinc-500 mb-1 block">Apply Link URL <span className="text-red-500">*</span></label>
                                    <input 
                                        value={itemApplyUrl}
                                        onChange={(e) => setItemApplyUrl(e.target.value)}
                                        className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                        placeholder="https://..."
                                    />
                                </div>
                            )}

                             {/* Specific fields for Govt Jobs */}
                            {activeTab === 'govt' && (
                                <>
                                    <div className="col-span-2">
                                        <label className="text-xs font-bold text-zinc-500 mb-1 block">Responsibilities</label>
                                        <textarea 
                                            value={itemResponsibilities}
                                            onChange={(e) => setItemResponsibilities(e.target.value)}
                                            className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                            rows={2}
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="text-xs font-bold text-zinc-500 mb-1 block">Qualifications</label>
                                        <textarea 
                                            value={itemQualifications}
                                            onChange={(e) => setItemQualifications(e.target.value)}
                                            className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                            rows={2}
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="text-xs font-bold text-zinc-500 mb-1 block">About Company</label>
                                        <textarea 
                                            value={itemAboutCompany}
                                            onChange={(e) => setItemAboutCompany(e.target.value)}
                                            className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                                            rows={2}
                                        />
                                    </div>
                                </>
                            )}
                        </div>

                        <label className="text-xs font-bold text-zinc-500 mb-1 block">Description</label>
                        <textarea 
                            value={itemDesc}
                            onChange={(e) => setItemDesc(e.target.value)}
                            className="w-full p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                            rows={3}
                        />

                        <button 
                            onClick={handleSaveItem} 
                            disabled={!itemVideo || !itemTitle}
                            className="w-full bg-primary text-white py-3 rounded font-bold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {editingId ? 'Update' : 'Post'}
                        </button>
                    </div>
                </div>

                {renderItemList()}
            </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
             <div className="space-y-6">
                 <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                     <h3 className="font-bold text-lg text-zinc-900 dark:text-white mb-4">Manage Job Categories</h3>
                     <div className="flex gap-2">
                         <input 
                             value={newCategory}
                             onChange={(e) => setNewCategory(e.target.value)}
                             placeholder="New Category Name (e.g. Design)"
                             className="flex-1 p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                         />
                         <button 
                            onClick={handleCreateCategory}
                            className="bg-primary text-white px-6 rounded font-bold hover:bg-primary/90"
                         >
                            Add
                         </button>
                     </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                     {categories.map(cat => (
                         <div key={cat.id} className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded border border-zinc-200 dark:border-zinc-700 flex justify-between items-center">
                             <span className="font-medium dark:text-white">{cat.name}</span>
                             <button 
                                onClick={(e) => { e.stopPropagation(); onDeleteCategory(cat.id); }}
                                className="text-red-500 hover:text-red-700 p-2"
                             >
                                 <span className="material-symbols-outlined">delete</span>
                             </button>
                         </div>
                     ))}
                 </div>
             </div>
        )}

        {/* PAGES TAB */}
        {activeTab === 'pages' && (
            <div className="space-y-4">
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {Object.keys(pages).map(key => (
                        <button 
                            key={key}
                            onClick={() => handlePageSelect(key)}
                            className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${selectedPage === key ? 'bg-primary text-white' : 'bg-zinc-200 dark:bg-zinc-700 dark:text-white'}`}
                        >
                            {key}
                        </button>
                    ))}
                </div>
                
                <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 h-full flex flex-col">
                    <h3 className="font-bold mb-2 dark:text-white">Editing: {selectedPage}</h3>
                    <textarea 
                        value={pageContent}
                        onChange={(e) => setPageContent(e.target.value)}
                        className="flex-1 w-full min-h-[300px] p-3 rounded border border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white font-mono text-sm"
                    />
                    <div className="flex justify-between items-center mt-4">
                        <button onClick={handleSavePage} className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700">Save Content</button>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
