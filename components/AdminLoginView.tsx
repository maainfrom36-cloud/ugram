import React, { useState } from 'react';

interface AdminLoginViewProps {
  onLogin: () => void;
  onCancel: () => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({ onLogin, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '19091999') {
      onLogin();
    } else {
      setError('Incorrect Password');
    }
  };

  return (
    <div className="flex h-screen w-full flex-col bg-background-light dark:bg-background-dark items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-8">
        <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary/20 rounded-full">
                <span className="material-symbols-outlined text-4xl text-primary">admin_panel_settings</span>
            </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-zinc-900 dark:text-white mb-2">Admin Access</h2>
        <p className="text-center text-zinc-500 dark:text-zinc-400 mb-8">Enter secure password to continue</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="password" 
            value={password}
            onChange={(e) => {
                setPassword(e.target.value);
                setError('');
            }}
            placeholder="Password"
            className="form-input w-full rounded-lg border border-zinc-300 bg-white p-4 text-base dark:border-zinc-700 dark:bg-zinc-900 dark:text-white focus:border-primary focus:ring-primary"
            autoFocus
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          
          <button 
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary/90 transition-all"
          >
            Unlock Panel
          </button>
          
          <button 
            type="button"
            onClick={onCancel}
            className="w-full text-zinc-500 dark:text-zinc-400 py-2 hover:text-zinc-800 dark:hover:text-white transition-colors"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};