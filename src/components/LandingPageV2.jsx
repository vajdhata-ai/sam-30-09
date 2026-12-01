import React, { useEffect, useRef, useState } from 'react';
import './LandingPageV2.css';
import { AuremLogo } from './Icons';

/* ── Line icons ─────────────────────────────────────────────────────────────
   Drawn at 24px on a 1.25 stroke so they read as technical marks, not
   illustrations. Emoji were the loudest tell of a generated page.
   ────────────────────────────────────────────────────────────────────────── */
const Icon = ({ name }) => {
    const paths = {
        handbook: (
            <>
                <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v13a1.6 1.6 0 0 0-1.6-1.6H5.5A1.5 1.5 0 0 1 4 15.9Z" />
                <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v13a1.6 1.6 0 0 1 1.6-1.6h4.9A1.5 1.5 0 0 0 20 15.9Z" />
            </>
        ),
        command: (
            <>
                <path d="M4 20V10" />
                <path d="M10 20V4" />
                <path d="M16 20v-7" />
                <path d="M22 20V7" />
            </>
        ),
        neural: (
            <>
                <path d="M20.5 12.5a7.5 7.5 0 0 1-11 6.7L4.5 20.5l1.3-5a7.5 7.5 0 1 1 14.7-3Z" />
                <path d="M9 12h6" />
                <path d="M12 9v6" />
            </>
        ),
        lens: (
            <>
                <path d="M2.8 12S6.2 5.8 12 5.8 21.2 12 21.2 12 17.8 18.2 12 18.2 2.8 12 2.8 12Z" />
                <circle cx="12" cy="12" r="2.6" />
            </>
        ),
        audio: (
            <>
                <rect x="9.2" y="3" width="5.6" height="10.4" rx="2.8" />
                <path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0" />
                <path d="M12 17.8V21" />
                <path d="M8.8 21h6.4" />
            </>
        ),
        colosseum: (
            <>
                <path d="M6 4.2 17.8 19.8" />
                <path d="M18 4.2 6.2 19.8" />
                <path d="M4 9.4h3.2" />
                <path d="M16.8 9.4H20" />
            </>
        ),
        shield: (
            <>
                <path d="M12 3 5 5.8v5.6c0 4.3 2.9 8.1 7 9.3 4.1-1.2 7-5 7-9.3V5.8Z" />
                <path d="M9.2 11.8 11.4 14l3.6-4" />
            </>
        ),
        testing: (
            <>
                <rect x="4.5" y="4.5" width="15" height="15" rx="2" />
                <path d="M8.6 12.2 11 14.6l4.4-5" />
            </>
        ),
        video: (
            <>
                <rect x="3" y="6" width="12.4" height="12" rx="2" />
                <path d="M15.4 11.2 21 8v8l-5.6-3.2Z" />
            </>
        ),
        document: (
            <>
                <path d="M6 3.5h7.4L19 9.1v11.4H6Z" />
                <path d="M13.2 3.6V9.2H19" />
                <path d="M9 13h7" />
                <path d="M9 16.4h5" />
            </>
        ),
        loop: (
            <>
                <path d="M4.4 12a7.6 7.6 0 0 1 12.9-5.4L20 9.3" />
                <path d="M20 4.4v4.9h-4.9" />
                <path d="M19.6 12a7.6 7.6 0 0 1-12.9 5.4L4 14.7" />
                <path d="M4 19.6v-4.9h4.9" />
            </>
        ),
        arrow: <path d="M4 12h15.5M13.8 6.3 19.5 12l-5.7 5.7" />
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
        >
            {paths[name] || paths.handbook}
        </svg>
    );
};

const features = [
    {
        icon: 'handbook',
        name: 'Cadet Handbook',
        tag: 'Knowledge Base',
        desc: 'Code of conduct, rank structure, daily routine, certificate guidelines and parade commands — one searchable volume.'
    },
    {
        icon: 'command',
        name: 'Command Center',
        tag: 'Analytics',
        desc: 'Battalion standing, streaks, accuracy and growth. Built around the A, B and C certificate examinations.'
    },
    {
        icon: 'neural',
        name: 'Neural Query',
        tag: 'Study Assistant',
        desc: 'Ask about drill procedure, map reading, weapon training theory or first aid. Answers arrive with their sources attached.'
    },
    {
        icon: 'lens',
        name: 'Samvada Lens',
        tag: 'Visual Recognition',
        desc: 'Point a camera at an insignia, rank badge or field map. Samvada Lens identifies it and teaches the context around it.'
    },
    {
        icon: 'audio',
        name: 'Audio Studio',
        tag: 'Voice Lessons',
        desc: 'Turn syllabus topics into audio you can study while travelling to parade. Drill theory and national integration, hands-free.'
    },
    {
        icon: 'colosseum',
        name: 'Cognitive Colosseum',
        tag: 'Competitive Arena',
        desc: 'Timed knowledge battles on NCC syllabus against cadets in your battalion. XP, ranks and a live leaderboard.'
    },
    {
        icon: 'shield',
        name: 'Samvada Shield',
        tag: 'Grievance Portal',
        desc: 'Confidential reporting of bullying, food quality or unfair treatment. Reports route directly to your Commanding Officer.'
    },
    {
        icon: 'testing',
        name: 'Precision Testing',
        tag: 'Assessment',
        desc: 'Quizzes generated from NCC subjects with adjustable difficulty. Instant marking, topic analysis, remedial recommendations.'
    }
];

const extra = [
    {
        icon: 'video',
        name: 'Video Studio',
        desc: 'Visual explainers on map reading, weapon training and field craft.'
    },
    {
        icon: 'document',
        name: 'Document Study',
        desc: 'Upload a manual and get summaries, flashcards and interactive Q&A.'
    },
    {
        icon: 'loop',
        name: 'Learn Loop',
        desc: 'Spaced repetition timed to when you are about to forget.'
    }
];

const stats = [
    { num: '10', label: 'Tools' },
    { num: 'A/B/C', label: 'Certificates' },
    { num: '7', label: 'Training domains' },
    { num: '24/7', label: 'Available' }
];

const steps = [
    {
        num: '01',
        title: 'Report in',
        body: 'Sign in and select your role. A cadet and a Commanding Officer see different dashboards, different permissions, different data.'
    },
    {
        num: '02',
        title: 'Pick your ground',
        body: 'Open the handbook, start a timed quiz, file a confidential report, or challenge a fellow cadet. Every tool is one keystroke from the sidebar.'
    },
    {
        num: '03',
        title: 'Earn the rank',
        body: 'XP accrues from real work — quizzes, battles, study time. Levels promote you from Cadet to Senior Under Officer.'
    }
];

const testimonials = [
    {
        quote: 'The Cadet Handbook saved me before my B Certificate exam. Every drill command, every rank — all in one place. It\'s like a pocket JD for cadets.',
        name: 'Cadet Arjun M.',
        role: 'Senior Division · 2 Raj Bn NCC'
    },
    {
        quote: 'Samvada Shield let me report a bullying incident anonymously. My CO took action the same day. Every unit needs this.',
        name: 'Cadet Sneha R.',
        role: 'Senior Wing · 7 Girls Bn NCC'
    },
    {
        quote: 'The analytics showed me exactly where I was weak — map reading and weapon training. I focused there and cracked my C Certificate.',
        name: 'Cadet Vikram P.',
        role: 'Senior Division · 1 UP Bn NCC'
    }
];

const capabilityIndex = [
    'Handbook',
    'Command Center',
    'Neural Query',
    'Lens',
    'Audio Studio',
    'Colosseum',
    'Shield',
    'Precision Testing',
    'Video',
    'Documents',
    'Learn Loop'
];

const LandingPageV2 = ({ onGetStarted, onNavigate }) => {
    const scrollRef = useRef(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const onScroll = () => setScrolled(el.scrollTop > 12);
        el.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Pointer parallax for the depth layer. Values are written as CSS vars and
        // consumed by transforms, so this never triggers layout.
        let frame = 0;
        const onMove = (event) => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                const rect = el.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                el.style.setProperty('--pointer-x', x.toFixed(3));
                el.style.setProperty('--pointer-y', y.toFixed(3));
            });
        };
        el.addEventListener('pointermove', onMove, { passive: true });

        return () => {
            el.removeEventListener('scroll', onScroll);
            el.removeEventListener('pointermove', onMove);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    useEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const els = document.querySelectorAll('.lp-reveal');

        if (reduceMotion) {
            els.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
            return;
        }

        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

        els.forEach(el => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <div className="lp-root" ref={scrollRef}>
            <div className="lp-grid-field" aria-hidden="true" />

            {/* Depth layer — brass spheres and orbit rings, parallaxed by the pointer */}
            <div className="lp-orb-field" aria-hidden="true">
                <span className="lp-orb lp-orb--1" />
                <span className="lp-orb lp-orb--2" />
                <span className="lp-orb lp-orb--3" />
                <span className="lp-orbit lp-orbit--1" />
                <span className="lp-orbit lp-orbit--2" />
            </div>

            {/* ── NAV ── */}
            <header className={`lp-nav${scrolled ? ' is-scrolled' : ''}`}>
                <a className="lp-mark" href="#top" aria-label="Samvada home">
                    <AuremLogo style={{ width: '26px', height: '26px' }} />
                    <span className="lp-mark-word">Samvada</span>
                </a>

                <nav className="lp-nav-links" aria-label="Sections">
                    <a href="#features">Toolkit</a>
                    <a href="#how">How it works</a>
                    <a href="#voices">Cadets</a>
                </nav>

                <button type="button" className="lp-btn lp-btn--ghost lp-nav-cta" onClick={onGetStarted}>
                    Report for duty
                </button>
            </header>

            <main id="top">
                {/* ── HERO ── */}
                <section className="lp-hero">
                    <div className="lp-hero-copy">
                        <p className="lp-eyebrow">
                            <span className="lp-eyebrow-rule" />
                            National Cadet Corps · Unified platform
                        </p>

                        <h1 className="lp-display">
                            Train smarter.<br />
                            Serve <em>stronger.</em><br />
                            Lead with honour.
                        </h1>

                        <p className="lp-lede">
                            Samvada is the study and command platform built exclusively for the NCC — exam
                            preparation and drill theory, a confidential grievance channel, and battalion
                            analytics, in one disciplined place.
                        </p>

                        <div className="lp-actions">
                            <button type="button" className="lp-btn lp-btn--solid" onClick={onGetStarted}>
                                Report for duty
                                <span className="lp-btn-icon"><Icon name="arrow" /></span>
                            </button>
                            <a className="lp-link" href="#features">See the toolkit</a>
                        </div>

                        <dl className="lp-stats">
                            {stats.map(s => (
                                <div className="lp-stat" key={s.label}>
                                    <dt>{s.label}</dt>
                                    <dd>{s.num}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Dossier panel — the product shown as a working document */}
                    <aside className="lp-dossier" aria-label="Product preview">
                        <div className="lp-dossier-head">
                            <span className="lp-mono">Session 04 · Neural Query</span>
                            <span className="lp-live"><span className="lp-live-dot" />Live</span>
                        </div>

                        <div className="lp-dossier-body">
                            <p className="lp-mono lp-dossier-label">Query</p>
                            <p className="lp-dossier-q">What are the NCC pledge words, and when is it recited?</p>

                            <p className="lp-mono lp-dossier-label">Answer</p>
                            <p className="lp-dossier-a">
                                The pledge opens every NCC event with <em>“We, the cadets of the National Cadet
                                Corps…”</em> — a commitment to serve the nation with all our might, uphold Unity
                                and Discipline, and remain prepared for selfless service.
                            </p>

                            <div className="lp-dossier-meta">
                                <span><span className="lp-mono">Source</span> Cadet Handbook §4.2</span>
                                <span><span className="lp-mono">Confidence</span> 96%</span>
                            </div>
                        </div>

                        <div className="lp-dossier-foot">
                            <span className="lp-mono lp-dossier-input">Ask anything about NCC…</span>
                            <span className="lp-dossier-send" aria-hidden="true"><Icon name="arrow" /></span>
                        </div>

                        <div className="lp-dossier-tag">B-Cert · Quiz ready</div>
                    </aside>
                </section>

                {/* ── CAPABILITY INDEX ── */}
                <section className="lp-index" aria-label="Capabilities">
                    <p className="lp-mono lp-index-label">Capability index</p>
                    <ul className="lp-index-list">
                        {capabilityIndex.map(item => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>

                {/* ── FEATURES ── */}
                <section id="features" className="lp-section">
                    <div className="lp-section-head lp-reveal">
                        <p className="lp-mono lp-kicker">01 — Toolkit</p>
                        <h2 className="lp-h2">Everything a cadet needs.<br /><em>Nothing that gets in the way.</em></h2>
                        <p className="lp-section-sub">
                            Each tool maps to a real part of NCC training: the parade ground, the exam hall,
                            the unit office.
                        </p>
                    </div>

                    <div className="lp-feature-grid">
                        {features.map((f, i) => (
                            <article className="lp-feature lp-reveal" key={f.name} style={{ transitionDelay: `${i * 50}ms` }}>
                                <div className="lp-feature-top">
                                    <span className="lp-feature-icon"><Icon name={f.icon} /></span>
                                    <span className="lp-mono lp-feature-num">{String(i + 1).padStart(2, '0')}</span>
                                </div>
                                <p className="lp-mono lp-feature-tag">{f.tag}</p>
                                <h3 className="lp-feature-name">{f.name}</h3>
                                <p className="lp-feature-desc">{f.desc}</p>
                            </article>
                        ))}
                    </div>

                    <ul className="lp-more lp-reveal">
                        {extra.map(x => (
                            <li key={x.name}>
                                <span className="lp-more-icon"><Icon name={x.icon} /></span>
                                <div>
                                    <strong>{x.name}</strong>
                                    <p>{x.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ── HOW IT WORKS ── */}
                <section id="how" className="lp-band lp-section lp-section--tight">
                    <div className="lp-section-head lp-reveal">
                        <p className="lp-mono lp-kicker">02 — Sequence</p>
                        <h2 className="lp-h2">Three steps to <em>readiness.</em></h2>
                    </div>

                    <ol className="lp-steps">
                        {steps.map((s, i) => (
                            <li className="lp-step lp-reveal" key={s.num} style={{ transitionDelay: `${i * 80}ms` }}>
                                <span className="lp-mono lp-step-num">{s.num}</span>
                                <h3>{s.title}</h3>
                                <p>{s.body}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* ── TESTIMONIALS ── */}
                <section id="voices" className="lp-section lp-section--tight">
                    <div className="lp-section-head lp-reveal">
                        <p className="lp-mono lp-kicker">03 — Voices</p>
                        <h2 className="lp-h2">From the <em>parade ground.</em></h2>
                    </div>

                    <div className="lp-quotes">
                        {testimonials.map((t, i) => (
                            <figure className="lp-quote lp-reveal" key={t.name} style={{ transitionDelay: `${i * 80}ms` }}>
                                <blockquote>{t.quote}</blockquote>
                                <figcaption>
                                    <span className="lp-quote-name">{t.name}</span>
                                    <span className="lp-mono lp-quote-role">{t.role}</span>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </section>

                {/* ── CTA ── */}
                <section className="lp-cta lp-reveal">
                    <div>
                        <h2 className="lp-cta-title">Your next parade<br />starts <em>here.</em></h2>
                        <p className="lp-cta-sub">
                            Free for all NCC cadets. No card, no trial clock. Built with Unity and Discipline.
                        </p>
                    </div>
                    <button type="button" className="lp-btn lp-btn--solid lp-btn--lg" onClick={onGetStarted}>
                        Join your battalion
                        <span className="lp-btn-icon"><Icon name="arrow" /></span>
                    </button>
                </section>
            </main>

            {/* ── FOOTER ── */}
            <footer className="lp-footer">
                <div className="lp-footer-brand">
                    <AuremLogo style={{ width: '22px', height: '22px' }} />
                    <span className="lp-mark-word">Samvada</span>
                    <span className="lp-mono lp-footer-note">By Auremous EdTech</span>
                </div>

                <nav className="lp-footer-links" aria-label="Legal">
                    <button type="button" onClick={() => onNavigate?.('privacy-policy')}>Privacy</button>
                    <button type="button" onClick={() => onNavigate?.('terms-conditions')}>Terms</button>
                    <button type="button" onClick={() => onNavigate?.('cookie-policy')}>Cookies</button>
                </nav>

                <p className="lp-mono lp-footer-legal">© 2026 · Unity and Discipline</p>
            </footer>
        </div>
    );
};

export default LandingPageV2;
