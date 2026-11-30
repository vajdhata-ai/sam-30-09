import React from 'react';
import { Shield, FileText, Lock, AlertTriangle, ChevronRight } from './Icons';

const Section = ({ title, children }) => (
    <div className="mb-8">
        <h2 className="text-lg font-black text-theme-text uppercase tracking-widest mb-3 flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-theme-primary flex-shrink-0" />
            {title}
        </h2>
        <div className="text-sm text-theme-muted leading-relaxed space-y-2 pl-6">{children}</div>
    </div>
);

const PrivacyPolicy = () => {
    return (
        <div className="flex-1 flex flex-col h-full bg-theme-bg overflow-y-auto custom-scrollbar p-4 md:p-8">
            <div className="max-w-3xl mx-auto w-full space-y-6">
                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-theme-surface/80 to-theme-bg border border-theme-border/50 p-6 md:p-10 shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/8 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
                            <Lock className="w-3.5 h-3.5 text-blue-400" />
                            <span className="text-xs font-semibold text-blue-400 tracking-[0.2em] uppercase">Legal Document</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-light text-theme-text mb-2 tracking-wide">
                            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 italic">Policy</span>
                        </h1>
                        <p className="text-theme-muted text-sm">Last updated: October 2026 — Samvada by Auremous EdTech</p>
                    </div>
                </div>

                {/* Content */}
                <div className="bg-theme-surface border border-theme-border rounded-[32px] p-6 md:p-10 shadow-sm">
                    <div className="mb-8 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 flex gap-3">
                        <AlertTriangle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-theme-muted">This Privacy Policy explains how Samvada collects, uses, and protects your personal information. By using Samvada, you agree to the practices described here.</p>
                    </div>

                    <Section title="1. Information We Collect">
                        <p>We collect the following categories of information when you use Samvada:</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                            <li><strong className="text-theme-text">Account Information:</strong> Regimental number, password (hashed), wing assignment, and battalion details.</li>
                            <li><strong className="text-theme-text">Performance Data:</strong> Quiz scores, XP points, study time per topic, and learning progress records.</li>
                            <li><strong className="text-theme-text">Communication Data:</strong> Grievances and messages between cadets and commanding officers.</li>
                            <li><strong className="text-theme-text">Usage Data:</strong> Features accessed, session duration, and device type for improving the platform.</li>
                        </ul>
                    </Section>

                    <Section title="2. How We Use Your Information">
                        <ul className="list-disc pl-5 space-y-1">
                            <li>To provide and improve the Samvada learning platform.</li>
                            <li>To generate personalised study recommendations and adaptive quizzes.</li>
                            <li>To enable the grievance management system and CO dashboard analytics.</li>
                            <li>To maintain leaderboard rankings within your battalion.</li>
                            <li>To ensure the security and integrity of the platform.</li>
                        </ul>
                    </Section>

                    <Section title="3. Data Sharing">
                        <p>We do not sell, trade, or rent your personal information to third parties. Your data may be shared in the following limited circumstances:</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                            <li>With your Commanding Officer (CO) for battalion management purposes.</li>
                            <li>With Firebase/Google for secure cloud storage and authentication.</li>
                            <li>As required by NCC regulations or applicable law.</li>
                        </ul>
                    </Section>

                    <Section title="4. Data Security">
                        <p>We implement industry-standard security measures including:</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                            <li>Firebase Authentication with encrypted credentials.</li>
                            <li>Firestore Security Rules restricting data access by user role and wing.</li>
                            <li>HTTPS encryption for all data in transit.</li>
                            <li>Anonymous grievance submission options to protect cadet identity.</li>
                        </ul>
                    </Section>

                    <Section title="5. Data Retention">
                        <p>Your performance data and account information are retained while your account is active. Grievances are retained for the battalion's administrative record. You may request account deletion through the Settings page, which will remove your personal data from our systems.</p>
                    </Section>

                    <Section title="6. Your Rights">
                        <ul className="list-disc pl-5 space-y-1">
                            <li><strong className="text-theme-text">Access:</strong> Request a copy of your personal data.</li>
                            <li><strong className="text-theme-text">Correction:</strong> Update inaccurate information through Settings.</li>
                            <li><strong className="text-theme-text">Deletion:</strong> Delete your account via Settings → Account → Delete Account.</li>
                            <li><strong className="text-theme-text">Anonymity:</strong> Submit grievances anonymously to protect your identity.</li>
                        </ul>
                    </Section>

                    <Section title="7. Cookies and Local Storage">
                        <p>Samvada uses browser local storage to save your preferences (theme, view state) and session tokens. No tracking cookies are used for advertising purposes.</p>
                    </Section>

                    <Section title="8. Contact">
                        <p>For privacy concerns or data requests, contact the Samvada platform administrator through your battalion's official communication channels.</p>
                    </Section>

                    <div className="mt-8 p-4 rounded-2xl bg-theme-bg border border-theme-border text-xs text-theme-muted">
                        © 2026 Auremous EdTech. All rights reserved. This Privacy Policy may be updated periodically. Continued use of Samvada constitutes acceptance of any changes.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
