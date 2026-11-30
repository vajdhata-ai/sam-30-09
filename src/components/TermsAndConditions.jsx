import React from 'react';
import { FileText, ChevronRight, AlertTriangle, Shield, Zap } from './Icons';

const Section = ({ title, children }) => (
    <div className="mb-8">
        <h2 className="text-lg font-black text-theme-text uppercase tracking-widest mb-3 flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-theme-primary flex-shrink-0" />
            {title}
        </h2>
        <div className="text-sm text-theme-muted leading-relaxed space-y-2 pl-6">{children}</div>
    </div>
);

const TermsAndConditions = () => {
    return (
        <div className="flex-1 flex flex-col h-full bg-theme-bg overflow-y-auto custom-scrollbar p-4 md:p-8">
            <div className="max-w-3xl mx-auto w-full space-y-6">
                {/* Header */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-theme-surface/80 to-theme-bg border border-theme-border/50 p-6 md:p-10 shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-theme-primary/8 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-theme-primary/10 border border-theme-primary/20 mb-4">
                            <FileText className="w-3.5 h-3.5 text-theme-primary" />
                            <span className="text-xs font-semibold text-theme-primary tracking-[0.2em] uppercase">Legal Document</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-light text-theme-text mb-2 tracking-wide">
                            Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-theme-primary via-theme-secondary to-theme-primary italic">Conditions</span>
                        </h1>
                        <p className="text-theme-muted text-sm">Last updated: October 2026 — Samvada by Auremous EdTech</p>
                    </div>
                </div>

                {/* Content */}
                <div className="bg-theme-surface border border-theme-border rounded-[32px] p-6 md:p-10 shadow-sm">
                    <div className="mb-8 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-theme-muted">By accessing and using Samvada, you accept and agree to be bound by these Terms and Conditions. If you do not agree, you may not use the platform.</p>
                    </div>

                    <Section title="1. Acceptance of Terms">
                        <p>These Terms and Conditions govern your use of the Samvada platform ("Service"), operated by Auremous EdTech. By creating an account or using the Service, you confirm that you are an authorised member of the National Cadet Corps (NCC) or an assigned Commanding Officer.</p>
                    </Section>

                    <Section title="2. User Accounts & Eligibility">
                        <ul className="list-disc pl-5 space-y-1">
                            <li>You must be an active NCC cadet or commissioned officer to use Samvada.</li>
                            <li>Your regimental number must be valid and assigned by your battalion.</li>
                            <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                            <li>Sharing your account with others is strictly prohibited.</li>
                            <li>You must notify your CO immediately if you suspect unauthorised access.</li>
                        </ul>
                    </Section>

                    <Section title="3. Acceptable Use Policy">
                        <p>You agree not to:</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                            <li>Submit false, misleading, or malicious grievances against fellow cadets or officers.</li>
                            <li>Use the AI tools for purposes unrelated to NCC study or authorised academic work.</li>
                            <li>Attempt to gain unauthorised access to other cadet accounts or the CO dashboard.</li>
                            <li>Upload harmful, offensive, or illegal content to any part of the platform.</li>
                            <li>Attempt to manipulate or exploit the XP and leaderboard systems.</li>
                            <li>Reverse engineer, decompile, or attempt to extract source code from the Service.</li>
                        </ul>
                    </Section>

                    <Section title="4. Grievance System Rules">
                        <p>The Samvada Shield grievance system is provided to ensure cadet welfare. Users must:</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                            <li>Submit grievances in good faith based on genuine incidents.</li>
                            <li>Provide accurate and truthful descriptions of reported events.</li>
                            <li>Use the anonymous option responsibly and not for false claims.</li>
                            <li>Understand that CO responses are final within the platform; escalation follows official NCC channels.</li>
                        </ul>
                    </Section>

                    <Section title="5. AI Tools Disclaimer">
                        <p>The AI-powered features (Neural Query, Samvada Lens, Precision Testing) are designed as educational aids. You acknowledge that:</p>
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                            <li>AI-generated content may contain inaccuracies and should not replace official NCC study materials.</li>
                            <li>AI responses do not constitute official military advice or doctrine.</li>
                            <li>You are responsible for verifying important information from authorised sources.</li>
                        </ul>
                    </Section>

                    <Section title="6. Intellectual Property">
                        <p>All content, features, and functionality of Samvada, including the AI models, platform design, and NCC study materials, are owned by Auremous EdTech or its licensors. You may not reproduce, distribute, or create derivative works without explicit written permission.</p>
                    </Section>

                    <Section title="7. Termination">
                        <p>We reserve the right to suspend or terminate your account if you violate these Terms, misuse the grievance system, engage in conduct unbecoming of an NCC cadet, or if directed by your Commanding Officer or NCC authorities. Violation of terms may be reported to your battalion CO.</p>
                    </Section>

                    <Section title="8. Limitation of Liability">
                        <p>Samvada is provided "as is" without warranties of any kind. Auremous EdTech shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Service, including data loss or service interruptions.</p>
                    </Section>

                    <Section title="9. Changes to Terms">
                        <p>We reserve the right to modify these Terms at any time. Changes will be communicated through the platform. Continued use after changes constitutes acceptance of the updated Terms.</p>
                    </Section>

                    <Section title="10. Governing Law">
                        <p>These Terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in India.</p>
                    </Section>

                    <div className="mt-8 p-4 rounded-2xl bg-theme-bg border border-theme-border text-xs text-theme-muted">
                        © 2026 Auremous EdTech. All rights reserved. For questions about these Terms, contact your battalion's platform administrator through official NCC communication channels.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;
