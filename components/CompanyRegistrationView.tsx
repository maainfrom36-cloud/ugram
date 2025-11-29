import React, { useState, useRef } from 'react';
import { CompanyProfile } from '../types';

interface CompanyRegistrationViewProps {
  onRegister: (profile: CompanyProfile) => void;
  onCancel: () => void;
  initialProfile?: CompanyProfile | null;
}

export const CompanyRegistrationView: React.FC<CompanyRegistrationViewProps> = ({ onRegister, onCancel, initialProfile }) => {
  const [logo, setLogo] = useState(initialProfile?.logo || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFryI5xQROf1QYDw0OXtPven1xs3_jck8w_oWjsUEik-TkvcpJG6BcFFu1wqPmcvMKS2-Rlcanjho6twlL7XJGR2eWWmGadLDPQRVSn6Vt2Aow2fy66gpLdJ99PJ1DKN3mFBevBOZK2yHaWx9yNCTV6FrbL98Vb_7vE6C7ndfS1TwQOB9LFdTlVsKAddC5fnDgEfZXy8fUSFCdWmm560f-AeeNPuNqE1EvP7YJ5ZuS_DvZjsUfTJ6FN2qsp9Ja_zv4jw5eoKuUNGo');
  const [name, setName] = useState(initialProfile?.name || '');
  const [email, setEmail] = useState(initialProfile?.email || '');
  const [mobile, setMobile] = useState(initialProfile?.mobile || '');
  const [description, setDescription] = useState(initialProfile?.description || '');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEditing = !!initialProfile;

  const handleLogoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setLogo(imageUrl);
    }
  };

  const handleSubmit = () => {
    if (!name || !email || !mobile) {
      alert("Please fill in all required fields.");
      return;
    }
    onRegister({
      name,
      logo,
      email,
      mobile,
      description
    });
  };

  return (
    <div className="relative mx-auto flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 sticky top-0 z-10 border-b border-transparent dark:border-zinc-800">
        <button onClick={onCancel} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
          <span className="material-symbols-outlined text-zinc-800 dark:text-white">close</span>
        </button>
        <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-zinc-800 dark:text-white">
          {isEditing ? 'Edit Company Profile' : 'Register Company'}
        </h2>
        <div className="w-10"></div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 pb-20">
        {!isEditing && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800 mb-2">
            <p className="text-sm text-blue-800 dark:text-blue-200 text-center">
              To post a job, you first need to register your company details.
            </p>
          </div>
        )}

        {/* Logo Upload Section */}
        <div className="flex flex-col items-center gap-4 py-4">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*"
            onChange={handleFileChange}
          />
          <div 
            onClick={handleLogoClick}
            className="size-24 rounded-full bg-cover bg-center border-4 border-white dark:border-zinc-700 shadow-lg relative bg-zinc-200 cursor-pointer group"
            style={{ backgroundImage: `url("${logo}")` }}
          >
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-full transition-colors" />
             <button className="absolute bottom-0 right-0 p-1.5 bg-primary rounded-full text-white shadow-sm hover:bg-primary/90 transition-colors pointer-events-none">
                <span className="material-symbols-outlined text-sm">edit</span>
             </button>
          </div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Tap to upload logo</p>
        </div>

        {/* Company Name */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Company Name <span className="text-red-500">*</span></p>
          <input 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-[15px] text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="e.g., Tech Innovations Ltd." 
          />
        </label>

        {/* Email */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Email ID <span className="text-red-500">*</span></p>
          <input 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-[15px] text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="contact@company.com" 
          />
        </label>

        {/* Mobile */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Mobile Number <span className="text-red-500">*</span></p>
          <input 
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            type="tel"
            className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-[15px] text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="+1 234 567 8900" 
          />
        </label>

        {/* Description */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Company Details</p>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-4 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="Tell us about your company..." 
            rows={4}
          ></textarea>
        </label>
      </div>

      {/* Bottom CTA Button */}
      <div className="sticky bottom-0 bg-background-light p-4 dark:bg-background-dark border-t border-zinc-200 dark:border-zinc-800">
        <button 
          onClick={handleSubmit}
          className="flex h-14 w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-base font-bold leading-normal text-white transition-opacity hover:opacity-90 active:scale-[0.99]"
        >
          <span className="truncate">{isEditing ? 'Save Changes' : 'Register & Continue'}</span>
        </button>
      </div>
    </div>
  );
};