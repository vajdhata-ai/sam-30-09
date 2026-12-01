import React from 'react';
import { ArrowRight, Clock } from './Icons';

/**
 * Shown instead of a half-finished module. Says what is not ready and why,
 * and gives the cadet one clear way back. No fake controls, no dead buttons.
 */
const ComingSoon = ({ feature = 'This module', onBack }) => {
    return (
        <div className="flex-1 flex items-center justify-center p-6 md:p-10">
            <div className="max-w-md w-full text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-theme-primary/30 text-theme-primary mb-6">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em]">In build</span>
                </div>

                <h2 className="text-2xl md:text-3xl text-theme-text mb-3">{feature}</h2>

                <p className="text-sm text-theme-muted leading-relaxed mb-8">
                    This module is switched off while it is finished. Rather than show you
                    buttons that do nothing, we have taken it out of the way.
                </p>

                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-theme-primary text-theme-bg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                    Back to dashboard
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default ComingSoon;
