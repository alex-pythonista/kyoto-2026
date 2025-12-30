'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getAllMembers } from '@/lib/matchMember';

export default function JokesPage() {
  const members = getAllMembers();
  const [expandedMember, setExpandedMember] = useState<string | null>(null);

  const toggleMember = (memberId: string) => {
    setExpandedMember(expandedMember === memberId ? null : memberId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-zinc-100 to-zinc-200 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-800 font-sans">
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 mb-4 transition-colors"
          >
            <span>←</span>
            <span>Back to Home</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            😂 Insider Jokes
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            All the roasts and memories from the crew
          </p>
        </div>

        {/* Jokes Grid */}
        <div className="space-y-4">
          {members.map((member) => (
            <div
              key={member.id}
              className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl border-2 border-zinc-200 dark:border-zinc-700 overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleMember(member.id)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-750 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">😏</span>
                  <div>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                      {member.name}
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Click to {expandedMember === member.id ? 'hide' : 'reveal'} the roast
                    </p>
                  </div>
                </div>
                <span className="text-2xl text-zinc-400 dark:text-zinc-500 transition-transform" style={{ transform: expandedMember === member.id ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  ▼
                </span>
              </button>
              
              {expandedMember === member.id && (
                <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 rounded-2xl p-6 border-2 border-amber-200 dark:border-amber-900">
                    <p className="text-lg md:text-xl leading-relaxed text-amber-950 dark:text-amber-100 font-medium mb-4">
                      {member.joke}
                    </p>
                    {member.image && (
                      <div className="mt-6 rounded-2xl overflow-hidden border-2 border-amber-300 dark:border-amber-800">
                        <Image
                          src={member.image}
                          alt={`${member.name}'s reference`}
                          width={400}
                          height={400}
                          className="w-full h-auto"
                          priority={false}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
          >
            <span>←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </main>
    </div>
  );
}

