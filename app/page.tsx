'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import NameDialog from '@/components/NameDialog';
import { getCurrentActivity, formatActivityTime, type Activity } from '@/lib/getCurrentActivity';
import type { Member } from '@/lib/matchMember';

export default function Home() {
  const [member, setMember] = useState<Member | null>(null);
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);
  const [nextActivity, setNextActivity] = useState<Activity | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (member) {
      updateActivity();
      // Update activity every minute
      const interval = setInterval(updateActivity, 60000);
      return () => clearInterval(interval);
    }
  }, [member]);

  const updateActivity = () => {
    const { activity, nextActivity: next, isActive: active } = getCurrentActivity();
    setCurrentActivity(activity);
    setNextActivity(next);
    setIsActive(active);
  };

  const handleMemberSelected = (selectedMember: Member) => {
    setMember(selectedMember);
  };

  const handleReset = () => {
    localStorage.removeItem('kyoto-member');
    setMember(null);
    setCurrentActivity(null);
    setNextActivity(null);
  };

  if (!member) {
    return <NameDialog onMemberSelected={handleMemberSelected} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-zinc-100 to-zinc-200 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-800 font-sans">
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            🗾 Kyoto 2026
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Welcome, <span className="font-semibold text-zinc-900 dark:text-zinc-50">{member.name}</span>!
          </p>
          <button
            onClick={handleReset}
            className="mt-2 text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300 underline"
          >
            Not you? Change name
          </button>
        </div>

        {/* Current Location Card */}
        <div className="mb-8 bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-8 border-2 border-zinc-200 dark:border-zinc-700">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📍</span>
            <h2 className="text-xl font-semibold text-zinc-700 dark:text-zinc-300">
              Right Now
            </h2>
          </div>
          
          {isActive && currentActivity ? (
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="inline-block w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  Active
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
                {currentActivity.location}
              </h3>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                {currentActivity.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-500">
                <span>🕐</span>
                <span>
                  {formatActivityTime(currentActivity.time)} - {formatActivityTime(currentActivity.endTime)}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="inline-block w-3 h-3 bg-zinc-400 rounded-full"></span>
                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Free Time
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-50">
                No scheduled activity
              </h3>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                Enjoy your free time! Check back later for updates.
              </p>
            </div>
          )}
        </div>

        {/* Next Activity Card */}
        {nextActivity && (
          <div className="mb-8 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-3xl shadow-xl p-8 border-2 border-blue-200 dark:border-blue-900">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">⏭️</span>
              <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-300">
                Coming Up Next
              </h2>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl md:text-3xl font-bold text-blue-900 dark:text-blue-50 leading-tight">
                {nextActivity.location}
              </h3>
              <p className="text-lg text-blue-800 dark:text-blue-200">
                {nextActivity.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-700 dark:text-blue-300">
                <span>🕐</span>
                <span>
                  {formatActivityTime(nextActivity.time)} - {formatActivityTime(nextActivity.endTime)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Insider Joke Card */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 rounded-3xl shadow-xl p-8 border-2 border-amber-200 dark:border-amber-900">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">😏</span>
            <h2 className="text-xl font-semibold text-amber-900 dark:text-amber-300">
              Just Between Us
            </h2>
          </div>
          <p className="text-lg md:text-xl leading-relaxed text-amber-950 dark:text-amber-100 font-medium mb-6">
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

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="https://www.notion.so/Itinerary-2d17c0cd3f07808a8774df133e9f76fb"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-4 border-2 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
          >
            <span className="text-2xl">📅</span>
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">Full Itinerary</span>
          </a>
          <a
            href="/jokes"
            className="flex items-center justify-center gap-2 bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-4 border-2 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
          >
            <span className="text-2xl">😂</span>
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">All Insider Jokes</span>
          </a>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-500">
          <p>Dec 30, 2024 - Jan 4, 2025</p>
        </div>
      </main>
    </div>
  );
}
