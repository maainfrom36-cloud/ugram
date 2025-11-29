
import React, { useState, useRef } from 'react';
import { CompanyProfile, Job, Category } from '../types';

interface CreateJobViewProps {
  onCancel: () => void;
  onPost: (jobData: Partial<Job>) => void;
  companyProfile: CompanyProfile;
  initialJob?: Job | null;
  categories: Category[];
}

export const CreateJobView: React.FC<CreateJobViewProps> = ({ onCancel, onPost, companyProfile, initialJob, categories }) => {
  // Parse salary if editing (handling both $ and ₹ for backward compatibility)
  const parseSalary = (sal: string) => {
    const match = sal.match(/[₹$](\d+)[kL] - [₹$](\d+)[kL]/) || sal.match(/(\d+) - (\d+)/);
    return match ? { min: match[1], max: match[2] } : { min: '', max: '' };
  };
  const { min: initMin, max: initMax } = initialJob ? parseSalary(initialJob.salary) : { min: '', max: '' };

  const [jobTitle, setJobTitle] = useState(initialJob?.title || '');
  const [location, setLocation] = useState(initialJob?.location || '');
  const [salaryMin, setSalaryMin] = useState(initMin);
  const [salaryMax, setSalaryMax] = useState(initMax);
  const [description, setDescription] = useState(initialJob?.description || '');
  const [selectedCategory, setSelectedCategory] = useState(initialJob?.category || (categories[0]?.name || ''));
  
  // New Fields State
  const [responsibilities, setResponsibilities] = useState(initialJob?.responsibilities || '');
  const [qualifications, setQualifications] = useState(initialJob?.qualifications || '');
  const [aboutCompany, setAboutCompany] = useState(initialJob?.aboutCompany || companyProfile.description);
  const [callNumber, setCallNumber] = useState(initialJob?.callNumber || companyProfile.mobile);
  const [whatsappNumber, setWhatsappNumber] = useState(initialJob?.whatsappNumber || '');

  // Filter out default tags to populate skills
  const initSkills = initialJob?.tags.filter(t => !t.includes('Full-time') && !t.includes('Remote') && !t.includes('$') && !t.includes('₹')) || ['UI/UX Design', 'Figma'];
  
  const [skills, setSkills] = useState<string[]>(initSkills);
  const [newSkill, setNewSkill] = useState('');
  
  // Video Upload State
  const [videoPreview, setVideoPreview] = useState<string | null>(initialJob?.videoUrl || initialJob?.bgImage || null);
  const [manualVideoUrl, setManualVideoUrl] = useState(''); // New state for manual URL
  const videoInputRef = useRef<HTMLInputElement>(null);

  const isEditing = !!initialJob;

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleVideoSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
      setManualVideoUrl(''); // Clear manual URL if file selected
    }
  };

  const handleManualUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setManualVideoUrl(e.target.value);
      setVideoPreview(e.target.value);
  };

  const handleUploadClick = () => {
    videoInputRef.current?.click();
  };

  const handleRemoveVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVideoPreview(null);
    setManualVideoUrl('');
    if (videoInputRef.current) {
        videoInputRef.current.value = '';
    }
  };

  const handlePost = () => {
    if (!jobTitle || !location || !salaryMin || !salaryMax || !callNumber) {
      alert("Please fill in the required fields (including Call Number).");
      return;
    }

    if (!videoPreview) {
        alert("Please upload a video reel or paste a URL.");
        return;
    }

    const jobData: Partial<Job> = {
      title: jobTitle,
      location: location,
      salary: `₹${salaryMin}k - ₹${salaryMax}k`,
      type: 'Full-time',
      category: selectedCategory,
      tags: ['Full-time', ...skills.slice(0, 3)],
      description: description,
      isRemote: location.toLowerCase().includes('remote'),
      responsibilities: responsibilities,
      qualifications: qualifications,
      aboutCompany: aboutCompany,
      callNumber: callNumber,
      whatsappNumber: whatsappNumber,
      videoUrl: videoPreview, 
      bgImage: initialJob?.bgImage || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
    };
    onPost(jobData);
  };

  return (
    <div className="relative mx-auto flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 sticky top-0 z-10 border-b border-transparent dark:border-zinc-800">
        <button onClick={onCancel} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
          <span className="material-symbols-outlined text-zinc-800 dark:text-white">close</span>
        </button>
        <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-zinc-800 dark:text-white">
          {isEditing ? 'Edit Job Post' : 'Create New Job Post'}
        </h2>
        <div className="flex w-10 items-center justify-end">
          <button onClick={handlePost} className="text-primary text-base font-bold leading-normal tracking-[0.015em] shrink-0 hover:opacity-80">
            {isEditing ? 'Update' : 'Post'}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 pb-20">
        {/* Video Upload Section */}
        <div className="flex flex-col gap-2">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Add a video reel <span className="text-red-500">*</span></p>
          
          {/* URL Input for Persistence */}
          <input 
            value={manualVideoUrl}
            onChange={handleManualUrlChange}
            placeholder="OR Paste Direct Video URL (mp4)"
            className="form-input flex h-12 w-full rounded-lg border border-zinc-300 bg-white px-3 mb-2 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white text-sm"
          />

          <input 
            type="file" 
            accept="video/*" 
            className="hidden" 
            ref={videoInputRef}
            onChange={handleVideoSelect}
          />

          {videoPreview ? (
            <div className="relative w-full aspect-[9/16] max-h-[400px] rounded-lg overflow-hidden bg-black group">
                <video 
                    src={videoPreview} 
                    className="w-full h-full object-cover" 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                        onClick={handleUploadClick}
                        className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
                    >
                        <span className="material-symbols-outlined">edit</span>
                    </button>
                    {!isEditing && (
                        <button 
                            onClick={handleRemoveVideo}
                            className="p-3 bg-red-500/80 backdrop-blur-md rounded-full text-white hover:bg-red-600 transition-colors"
                        >
                            <span className="material-symbols-outlined">delete</span>
                        </button>
                    )}
                </div>
            </div>
          ) : (
            <div 
                onClick={handleUploadClick}
                className="flex flex-col items-center gap-6 rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-700 px-6 py-10 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/20">
                <span className="material-symbols-outlined text-primary text-3xl">add_a_photo</span>
                </div>
                <div className="flex max-w-[480px] flex-col items-center gap-1">
                <p className="text-center text-lg font-bold leading-tight tracking-[-0.015em] text-zinc-800 dark:text-white">Tap to upload file</p>
                <p className="text-center text-sm font-normal leading-normal text-zinc-500 dark:text-zinc-400">Max 60 seconds</p>
                </div>
            </div>
          )}
        </div>

        {/* Company Name (Read Only) */}
        <label className="flex flex-col opacity-70">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Company Name</p>
          <div className="flex items-center gap-3 p-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800/50">
             <div 
               className="size-8 rounded bg-cover bg-center"
               style={{ backgroundImage: `url("${companyProfile.logo}")` }}
             />
             <span className="text-base font-medium text-zinc-800 dark:text-white">{companyProfile.name}</span>
             <span className="ml-auto material-symbols-outlined text-zinc-400 text-sm">lock</span>
          </div>
        </label>

        {/* Job Category */}
        <label className="flex flex-col">
            <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Job Category / Industry <span className="text-red-500">*</span></p>
            <div className="relative">
                <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="form-select flex h-14 w-full min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white p-[15px] pr-10 text-base font-normal leading-normal text-zinc-800 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-primary appearance-none"
                >
                    <option value="" disabled>Select a category</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                </select>
                <span className="absolute right-4 top-4 material-symbols-outlined text-zinc-500 pointer-events-none">expand_more</span>
            </div>
        </label>

        {/* Job Title */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Job Title <span className="text-red-500">*</span></p>
          <input 
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-[15px] text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="e.g., Senior Product Designer" 
          />
        </label>

        {/* Location */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Location <span className="text-red-500">*</span></p>
          <div className="flex w-full flex-1 items-stretch rounded-lg">
            <input 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-none rounded-lg border border-zinc-300 bg-white p-[15px] pr-2 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
              placeholder="e.g., San Francisco, CA" 
            />
            <div className="flex items-center justify-center rounded-r-lg border border-l-0 border-zinc-300 bg-white pr-[15px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
              <span className="material-symbols-outlined">location_on</span>
            </div>
          </div>
        </label>

        {/* Salary Range */}
        <div className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Salary Range (Annual, in k) <span className="text-red-500">*</span></p>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-400 dark:text-zinc-500">₹</span>
              <input 
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white pl-8 pr-4 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
                placeholder="Min" type="number" 
              />
            </div>
            <div className="h-0.5 w-4 bg-zinc-300 dark:bg-zinc-600"></div>
            <div className="relative flex-1">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-400 dark:text-zinc-500">₹</span>
              <input 
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white pl-8 pr-4 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
                placeholder="Max" type="number" 
              />
            </div>
          </div>
        </div>

        {/* Contact Numbers */}
        <div className="flex flex-col bg-zinc-50 dark:bg-zinc-800/30 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700">
           <p className="pb-2 text-base font-bold leading-normal text-zinc-800 dark:text-white flex items-center gap-2">
             <span className="material-symbols-outlined text-primary">contact_phone</span>
             Add Contact Buttons
           </p>
           <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">Adding these numbers will display "Call Now" and "WhatsApp" buttons on your job post.</p>
           <div className="flex gap-4 flex-col sm:flex-row">
             <label className="flex-1 flex flex-col">
               <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">Call Number (For "Call Now" Button) <span className="text-red-500">*</span></span>
               <div className="relative">
                 <input 
                   value={callNumber}
                   onChange={(e) => setCallNumber(e.target.value)}
                   className="form-input flex h-12 w-full rounded-lg border border-zinc-300 bg-white pl-10 px-3 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                   placeholder="+1 234..." 
                 />
                 <span className="absolute left-3 top-3 material-symbols-outlined text-zinc-400 text-xl">call</span>
               </div>
             </label>
             <label className="flex-1 flex flex-col">
               <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">WhatsApp Number (For "WhatsApp" Button)</span>
               <div className="relative">
                 <input 
                   value={whatsappNumber}
                   onChange={(e) => setWhatsappNumber(e.target.value)}
                   className="form-input flex h-12 w-full rounded-lg border border-zinc-300 bg-white pl-10 px-3 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                   placeholder="+1 234..." 
                 />
                 <span className="absolute left-3 top-3 material-symbols-outlined text-green-500 text-xl">chat</span>
               </div>
             </label>
           </div>
        </div>

        {/* Job Description */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Job Description</p>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-4 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="Describe the role..." 
            rows={4}
          ></textarea>
        </label>

        {/* Responsibilities */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Responsibilities</p>
          <textarea 
            value={responsibilities}
            onChange={(e) => setResponsibilities(e.target.value)}
            className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-4 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="List key responsibilities..." 
            rows={4}
          ></textarea>
        </label>

        {/* Qualifications */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">Qualifications</p>
          <textarea 
            value={qualifications}
            onChange={(e) => setQualifications(e.target.value)}
            className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-4 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="List required qualifications..." 
            rows={4}
          ></textarea>
        </label>

        {/* About Company */}
        <label className="flex flex-col">
          <p className="pb-2 text-base font-medium leading-normal text-zinc-800 dark:text-white">About the Company</p>
          <textarea 
            value={aboutCompany}
            onChange={(e) => setAboutCompany(e.target.value)}
            className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-zinc-300 bg-white p-4 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
            placeholder="Company overview..." 
            rows={4}
          ></textarea>
        </label>

        {/* Skills/Tags */}
        <div className="flex flex-col gap-3">
          <p className="text-base font-medium leading-normal text-zinc-800 dark:text-white">Skills</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <div key={idx} className="flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1.5 animate-fadeIn">
                <span className="text-sm font-medium text-primary">{skill}</span>
                <span 
                  onClick={() => setSkills(skills.filter((_, i) => i !== idx))}
                  className="material-symbols-outlined cursor-pointer !text-[16px] text-primary hover:text-primary/70"
                >
                  close
                </span>
              </div>
            ))}
          </div>
          <div className="flex w-full flex-1 items-stretch rounded-lg">
            <input 
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              className="form-input flex h-14 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-none rounded-lg border border-zinc-300 bg-white p-[15px] pr-2 text-base font-normal leading-normal text-zinc-800 placeholder:text-zinc-400 focus:border-primary focus:outline-0 focus:ring-0 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-primary" 
              placeholder="Add a skill..." 
            />
            <button 
              onClick={handleAddSkill}
              className="flex items-center justify-center rounded-r-lg border border-l-0 border-primary bg-primary px-4 text-white hover:bg-blue-600 transition-colors"
            >
              <span className="text-sm font-bold">Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="sticky bottom-0 bg-background-light p-4 dark:bg-background-dark border-t border-zinc-200 dark:border-zinc-800">
        <button 
          onClick={handlePost}
          className="flex h-14 w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-base font-bold leading-normal text-white transition-opacity hover:opacity-90 active:scale-[0.99]"
        >
          <span className="truncate">{isEditing ? 'Update Job' : 'Post Job'}</span>
        </button>
      </div>
    </div>
  );
};
