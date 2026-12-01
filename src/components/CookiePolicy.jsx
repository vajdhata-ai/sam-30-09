import React from 'react';
import { Shield, ChevronRight, AlertTriangle, Lock, Info } from './Icons';

const Section = ({ title, children }) => (
    <div className="mb-8">
        <h2 className="text-lg font-black text-theme-text uppercase tracking-widest mb-3 flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-theme-primary flex-shrink-0" />
            {title}
        </h2>
        <div className="text-sm text-theme-muted leading-relaxed space-y-2 pl-6">{children}</div>
    </div>
);

const storageRows = [
    {
        name: 'Firebase Auth session',
        purpose: 'Keeps you signed in between visits.',
        life: 'Until sign-out or token expiry',
        type: 'Necessary'
    },
    {
        name: 'atlas-theme-v2, atlas-custom-colors',
        purpose: 'Remembers your theme and accent colours.',
        life: 'Persistent',
        type: 'Preference'
    },
    {
        name: 'cadet_currentView, coCurrentView',
        purpose: 'Returns you to the last screen you were on.',
        life: 'Persistent',
        type: 'Preference'
    },
    {
        name: 'hasVisited, showOnboarding',
        purpose: 'Decides whether to show the intro sequence.',
        life: 'Session / persistent',
        type: 'Preference'
    },
    {
        name: 'aurem_xp_*, aurem_perf_*, aurem_times_*, aurem_arena_*',
        purpose: 'Offline copy of your XP, quiz history, study time and arena record.',
        life: 'Persistent, replaces cloud copy on sync',
        type: 'Progress'
    },
    {
        name: 'unlockedLevels_*, offline_downloaded_modules',
        purpose: 'Keeps track of unlocked practice levels and downloaded modules.',
        life: 'Persistent',
        type: 'Progress'
    },
    {
        name: 'aurem_usage',
        purpose: 'Counts your daily AI usage against the fair-use limit.',
        life: 'Resets daily',
        type: 'Progress'
    },
    {
        name: 'samvada_activity_events',
        purpose: 'Local buffer of study activity used to build your progress view.',
        life: 'Persistent, trimmed automatically',
        type: 'Progress'
    },
    {
        name: 'aurem_global_chats, cached_cadet_complaints',
        purpose: 'Cache of your chat list and grievance threads so pages open fast.',
        life: 'Persistent, refreshed on load',
        type: 'Cache'
    },
    {
        name: 'userRole',
        purpose: 'Remembers whether you are a cadet or a commanding officer so the correct layout loads.',
        life: 'Until sign-out',
        type: 'Necessary'
    }
];

const CookiePolicy = () => {
    return (
        <div className="flex-1 flex flex-col h-full bg-theme-bg overflow-y-auto custom-scrollbar p-4 md:p-8">
            <div className="max-w-3xl mx-auto w-full space-y-6 pb-10">
                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-theme-surface/80 to-theme-bg border border-theme-border/50 p-6 md:p-10 shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/8 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
                            <Lock className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-xs font-semibold text-emerald-400 tracking-[0.2em] uppercase">Legal Document</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-light text-theme-text mb-2 tracking-wide">
                            Cookie &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 italic">Storage</span> Policy
                        </h1>
                        <p className="text-theme-muted text-sm">Last updated: December 2026 — Samvada by Auremous EdTech</p>
                    </div>
                </div>

                {/* Content */}
                <div className="bg-theme-surface border border-theme-border rounded-[32px] p-6 md:p-10 shadow-sm">
                    <div className="mb-8 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex gap-3">
                        <Info className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-theme-muted">
                            Samvada does not use advertising cookies, cross-site trackers, or third-party analytics pixels.
                            Everything stored on your device exists to keep you signed in, remember your preferences, and let
                            your progress load instantly on a slow connection.
                        </p>
                    </div>

                    <Section title="1. Cookies and Local Storage">
                        <p>
                            A cookie is a small text file a website asks your browser to keep. Browser local storage is a
                            similar mechanism with a larger capacity. Samvada uses cookies only where Firebase Authentication
                            requires them for sign-in, and uses local storage for preferences, cached content, and an offline
                            copy of your learning progress.
                        </p>
                        <p>
                            We do not use cookies to build advertising profiles, and we do not sell or share any storage data
                            with data brokers.
                        </p>
                    </Section>

                    <Section title="2. What We Store">
                        <div className="overflow-x-auto mt-2">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-theme-border">
                                        <th className="py-2 pr-3 text-[10px] font-black uppercase tracking-widest text-theme-text">Name</th>
                                        <th className="py-2 pr-3 text-[10px] font-black uppercase tracking-widest text-theme-text">Purpose</th>
                                        <th className="py-2 pr-3 text-[10px] font-black uppercase tracking-widest text-theme-text">Lifetime</th>
                                        <th className="py-2 text-[10px] font-black uppercase tracking-widest text-theme-text">Type</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {storageRows.map((row) => (
                                        <tr key={row.name} className="border-b border-theme-border/40 align-top">
                                            <td className="py-3 pr-3 text-xs font-mono text-theme-text break-words">{row.name}</td>
                                            <td className="py-3 pr-3 text-xs">{row.purpose}</td>
                                            <td className="py-3 pr-3 text-xs whitespace-nowrap">{row.life}</td>
                                            <td className="py-3 text-xs whitespace-nowrap">{row.type}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-3 text-xs">
                            Keys containing <span className="font-mono text-theme-text">*</span> are suffixed with your account ID
                            so that two cadets sharing a device never see each other's progress. Guests get the same keys under
                            the suffix <span className="font-mono text-theme-text">guest</span>.
                        </p>
                    </Section>

                    <Section title="3. Strictly Necessary Storage">
                        <p>
                            Sign-in, session security, and role-based routing cannot work without these entries. They are set
                            when you authenticate and cleared when you sign out. Blocking them will stop you from logging in,
                            so they are not offered as an optional toggle.
                        </p>
                    </Section>

                    <Section title="4. Optional Storage">
                        <p>
                            Theme, last screen, onboarding state, and cached lists are conveniences. Clearing them simply
                            resets the app to its defaults — nothing is lost from your account.
                        </p>
                        <p>
                            Your progress (XP, quiz history, study time, arena record) is written to both your device and your
                            account in Cloud Firestore. The device copy exists so the dashboard renders offline; the cloud copy
                            is authoritative and is restored the next time you sign in on any device.
                        </p>
                    </Section>

                    <Section title="5. Third-Party Services">
                        <ul className="list-disc pl-5 space-y-1">
                            <li><strong className="text-theme-text">Firebase / Google</strong> provides authentication and cloud storage. Firebase Authentication sets its own session cookies and uses IndexedDB to persist your login.</li>
                            <li><strong className="text-theme-text">YouTube</strong> embeds in the Tactical Theater may set cookies once you press play, governed by Google's own cookie policy.</li>
                            <li><strong className="text-theme-text">AI providers</strong> are called from our backend. Your API keys and prompts are never exposed to the browser, and no provider cookie is set on your device.</li>
                        </ul>
                    </Section>

                    <Section title="6. Managing and Clearing Storage">
                        <p>You are in control of everything stored on your device:</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                            <li>Sign out to clear the session and role entries immediately.</li>
                            <li>Use your browser's settings to clear site data for this domain — this removes preferences and the offline progress cache.</li>
                            <li>Use a private or incognito window to browse without persistent storage (you will be signed out when the window closes).</li>
                            <li>Clearing storage does not delete your account or your cloud progress. Sign in again and it is restored.</li>
                        </ul>
                    </Section>

                    <Section title="7. Do Not Track">
                        <p>
                            Samvada does not track you across other websites, so there is nothing for a Do Not Track signal to
                            switch off. We honour Global Privacy Control by not setting any non-essential tracking storage in the
                            first place.
                        </p>
                    </Section>

                    <Section title="8. Changes to This Policy">
                        <p>
                            If we add a feature that needs new storage, this table is updated and the revision date at the top of
                            the page changes. Material changes will also be announced in the app before the new storage is used.
                        </p>
                    </Section>

                    <Section title="9. Contact">
                        <p>
                            Questions about this policy can be raised through the Samvada Shield grievance portal or by writing to
                            the data protection contact listed in our Privacy Policy.
                        </p>
                    </Section>

                    <div className="mt-10 pt-6 border-t border-theme-border flex gap-3">
                        <Shield className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-theme-muted">
                            Read this together with our Privacy Policy, which explains what we collect, why, and how long we keep it.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookiePolicy;
