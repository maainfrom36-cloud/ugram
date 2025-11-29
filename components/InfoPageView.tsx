import React from 'react';
import { PageContent } from '../types';

interface InfoPageViewProps {
  title: string;
  onBack: () => void;
  contentMap?: Record<string, PageContent>;
}

export const InfoPageView: React.FC<InfoPageViewProps> = ({ title, onBack, contentMap }) => {
  const pageData = contentMap ? contentMap[title] : null;

  return (
    <div className="flex flex-col h-full w-full bg-background-light dark:bg-background-dark animate-fadeIn">
      <div className="flex items-center p-4 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 bg-background-light dark:bg-background-dark z-10">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
          <span className="material-symbols-outlined text-zinc-800 dark:text-white">arrow_back</span>
        </button>
        <h2 className="flex-1 text-center text-lg font-bold text-zinc-800 dark:text-white">{title}</h2>
        <div className="w-10" />
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto whitespace-pre-wrap text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {pageData ? (
                <>
                    {pageData.content}
                    {title === 'Contact Us' && !pageData.content.includes('Email:') && (
                         <div className="mt-6 p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                            <p className="font-bold">Email</p>
                            <p className="text-primary">support@jobreels.app</p>
                         </div>
                    )}
                </>
            ) : (
                <p className="text-zinc-500">Content unavailable.</p>
            )}
        </div>
      </div>
    </div>
  );
};