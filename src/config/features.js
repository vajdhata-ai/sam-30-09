/**
 * features.js — one place to switch modules on and off.
 *
 * A module is only enabled here once it does something real end to end.
 * Disabled modules stay visible in navigation; opening one shows an honest
 * holding page instead of a half-broken screen. Flip a value to `true` to
 * ship it — no other file needs to change.
 */

export const FEATURES = {
    // Live
    dashboard: true,
    contentLibrary: true,
    handbook: true,
    examPrep: true,
    quiz: true,
    documentStudy: true,
    doubtSolver: true,
    podcast: true,
    settings: true,
    legal: true,
    tacticalTheater: true,
    quartermaster: true,
    grievancePortal: true,
    leaderboard: true,

    // Off — XP/battles need the new scoring path before this can ship
    neuralArena: false
};

/** Maps a route id (as used by App/Sidebar) to its flag. */
const ROUTE_FLAGS = {
    'cadet-dashboard': 'dashboard',
    'content-library': 'contentLibrary',
    'cadet-handbook': 'handbook',
    'exam-prep': 'examPrep',
    'quiz-assessment': 'quiz',
    'document-study': 'documentStudy',
    'doubt-solver': 'doubtSolver',
    'podcast-generator': 'podcast',
    'settings': 'settings',
    'privacy-policy': 'legal',
    'terms-conditions': 'legal',
    'cookie-policy': 'legal',
    'neural-arena': 'neuralArena',
    'tactical-theater': 'tacticalTheater',
    'quartermaster': 'quartermaster',
    'grievance-portal': 'grievancePortal',
    'leaderboard': 'leaderboard'
};

export const isFeatureEnabled = (flag) => FEATURES[flag] !== false;

export const isRouteEnabled = (view) => {
    const flag = ROUTE_FLAGS[view];
    if (!flag) return true; // unknown routes are not gated
    return isFeatureEnabled(flag);
};

export const featureLabelFor = (view) => ({
    'neural-arena': 'Cognitive Colosseum',
    'tactical-theater': 'Tactical Theater',
    'quartermaster': 'Quartermaster',
    'grievance-portal': 'Samvada Shield',
    'leaderboard': 'Battalion Leaderboard'
}[view] || 'This module');
