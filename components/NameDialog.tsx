'use client';

import { useState, useEffect } from 'react';
import { matchMember, type Member } from '@/lib/matchMember';

interface NameDialogProps {
  onMemberSelected: (member: Member) => void;
}

export default function NameDialog({ onMemberSelected }: NameDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [showBugReport, setShowBugReport] = useState(false);

  useEffect(() => {
    // Check if member is already stored
    const storedMember = localStorage.getItem('kyoto-member');
    if (!storedMember) {
      setIsOpen(true);
    } else {
      try {
        const member = JSON.parse(storedMember);
        onMemberSelected(member);
      } catch {
        setIsOpen(true);
      }
    }
  }, [onMemberSelected]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShowBugReport(false);

    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    const member = matchMember(name);
    
    if (!member) {
      setError('Name not recognized. Try: Deepak, Aleena, Parvathy, Anna, Ashwin, Alex, or Yuki');
      setShowBugReport(true);
      return;
    }

    // Store in localStorage
    localStorage.setItem('kyoto-member', JSON.stringify(member));
    setIsOpen(false);
    onMemberSelected(member);
  };

  const handleBugReport = () => {
    setError('Who died and made you the QA? 💀');
    setShowBugReport(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-300">
        <h2 className="text-3xl font-bold text-center mb-2 text-zinc-900 dark:text-zinc-50">
          Who are you?
        </h2>
        <p className="text-center text-zinc-600 dark:text-zinc-400 mb-6">
          Enter your name to see your schedule
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name..."
              className="w-full px-4 py-3 text-lg border-2 border-zinc-300 dark:border-zinc-700 rounded-xl focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-50 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400"
              autoFocus
            />
            {error && (
              <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
          </div>
          
          <button
            type="submit"
            className="w-full py-3 px-6 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-xl font-semibold text-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            Continue
          </button>

          {showBugReport && (
            <button
              type="button"
              onClick={handleBugReport}
              className="w-full py-3 px-6 mt-2 bg-red-600 dark:bg-red-700 text-white rounded-xl font-semibold text-lg hover:bg-red-700 dark:hover:bg-red-800 transition-colors"
            >
              🐛 Report a Bug
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

