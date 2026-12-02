import React from 'react';
import { formatPositionLabel, formatPreferredFoot } from '../../lib/displayLabels';

export function formatPlayerName(fullName, isPrivate) {
  if (!fullName) return 'Belum ada data';
  if (!isPrivate) return fullName;
  return fullName
    .trim()
    .split(/\s+/)
    .map((part) => `${part.charAt(0).toUpperCase()}.`)
    .join(' ');
}

/**
 * Truncates coach narrative up to 280 characters without cutting mid-sentence.
 * Appends summary notice if shortened.
 * @param {string} note
 * @param {number} [maxLength=280]
 * @returns {string}
 */
export function formatCoachNote(note, maxLength = 280) {
  if (!note) return 'Belum ada data';
  const trimmed = note.trim();
  if (trimmed.length <= maxLength) return trimmed;

  const slice = trimmed.slice(0, maxLength);
  const lastPunctuation = Math.max(slice.lastIndexOf('.'), slice.lastIndexOf('!'), slice.lastIndexOf('?'));
  if (lastPunctuation !== -1 && lastPunctuation >= 20) {
    const fullSentence = slice.slice(0, lastPunctuation + 1).trim();
    return `${fullSentence} (ringkasan; lihat paspor untuk catatan lengkap)`;
  }

  const lastSpace = slice.lastIndexOf(' ');
  const cleanCut = lastSpace !== -1 ? slice.slice(0, lastSpace).trim() : slice.trim();
  return `${cleanCut}... (ringkasan; lihat paspor untuk catatan lengkap)`;
}

export default function StoryCardCanvas({
  cardRef,
  player,
  isPrivate = false
}) {
  const personalInfo = player?.personal_info || {};
  const fitness = player?.fitness_benchmarks || {};
  const evaluation = player?.ai_coach_evaluation || {};
  const academy = personalInfo.academy || {};

  const nameDisplay = formatPlayerName(personalInfo.full_name, isPrivate);
  const positionDisplay = formatPositionLabel(personalInfo.position)
    .replace(/\s*\([^)]*\)/g, '')
    .trim();
  const preferredFootDisplay = formatPreferredFoot(personalInfo.preferred_foot);
  const ageGroupDisplay =
    personalInfo.age_group ||
    (personalInfo.age ? `U-${personalInfo.age}` : null) ||
    'Belum ada data';
  const academyDisplay = academy.name || 'Belum ada data';

  const heightDisplay = personalInfo.height_cm ? `${personalInfo.height_cm} cm` : 'Belum ada data';
  const weightDisplay = personalInfo.weight_kg ? `${personalInfo.weight_kg} kg` : 'Belum ada data';

  const jumpDisplay =
    fitness.vertical_jump_cm != null ? `${fitness.vertical_jump_cm} cm` : 'Belum ada data';
  const sprintDisplay =
    fitness.sprint_20m_sec != null ? `${fitness.sprint_20m_sec} s` : 'Belum ada data';
  const shuttleDisplay =
    fitness.shuttle_run_sec != null ? `${fitness.shuttle_run_sec} s` : 'Belum ada data';
  const fitnessDate = fitness.test_date || 'Belum ada data';

  const coachNote = formatCoachNote(evaluation.narrative || 'Belum ada data', 160);
  const coachDisplay = evaluation.period
    ? `${evaluation.period} · ${evaluation.coach_name || 'Pelatih'}`
    : 'Belum ada data';

  const isPublished =
    personalInfo.evaluation_status === 'ready' ||
    player?.latest_assessment_status === 'published';

  return (
    <div className="flex justify-center items-center w-full">
      <div
        ref={cardRef}
        data-testid="progress-card-canvas"
        className="relative w-full max-w-[380px] rounded-panel overflow-hidden bg-pitch text-chalk font-sans select-none shadow-lg border-2 border-ink"
      >
        {/* Top Editorial Bib Accent Bar */}
        <div className="h-1.5 w-full bg-bib" aria-hidden="true" />

        {/* Subtle Football Pitch Line Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 380 460"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06] text-chalk"
        >
          <rect x="16" y="16" width="348" height="428" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="16" y1="230" x2="364" y2="230" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="190" cy="230" r="48" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="96" y="16" width="188" height="60" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="96" y="384" width="188" height="60" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="relative z-10 p-4 space-y-3">
          {/* Header: Matchday Identity + Bib Jersey Tile */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="w-4 h-0.5 bg-bib shrink-0" aria-hidden="true" />
                <span className="font-mono text-sm uppercase tracking-[0.14em] text-bib font-semibold">
                  Kartu Perkembangan
                </span>
              </div>
              <div className="text-sm font-medium text-mint truncate">
                {academyDisplay}
              </div>
            </div>
            <div className="shrink-0 px-2.5 py-1.5 rounded-control bg-bib text-ink font-display text-2xl font-extrabold leading-none tracking-tight tabular-nums">
              {personalInfo.jersey_number != null ? `#${personalInfo.jersey_number}` : ageGroupDisplay}
            </div>
          </div>

          {/* Athlete Hero Name & Flat Metadata Line */}
          <div className="pb-3 border-b border-mint/20 space-y-1">
            <div className="font-display text-2xl font-extrabold tracking-tight text-chalk leading-none uppercase">
              {nameDisplay}
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-mint font-medium">
              <span>{positionDisplay}</span>
              <span className="text-bib/70" aria-hidden="true">·</span>
              <span>{ageGroupDisplay}</span>
              {preferredFootDisplay && preferredFootDisplay !== 'Belum ada data' && (
                <>
                  <span className="text-bib/70" aria-hidden="true">·</span>
                  <span>{preferredFootDisplay}</span>
                </>
              )}
            </div>
          </div>

          {/* Unified Metrics Ledger: Antropometri + Kebugaran Fisik */}
          <div className="pb-3 border-b border-mint/20 space-y-2.5">
            <div className="grid grid-cols-2 divide-x divide-mint/20">
              <div className="pr-3">
                <span className="text-sm text-mint/75 block">Tinggi Badan</span>
                <span className="font-display text-2xl font-extrabold text-chalk tabular-nums leading-tight">
                  {heightDisplay}
                </span>
              </div>
              <div className="pl-3">
                <span className="text-sm text-mint/75 block">Berat Badan</span>
                <span className="font-display text-2xl font-extrabold text-chalk tabular-nums leading-tight">
                  {weightDisplay}
                </span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-mint/15 grid grid-cols-3 divide-x divide-mint/20">
              <div className="pr-2">
                <span className="text-sm text-mint/75 block">Lompatan</span>
                <span className="font-display text-lg font-bold text-bib tabular-nums leading-tight">
                  {jumpDisplay}
                </span>
              </div>
              <div className="px-2">
                <span className="text-sm text-mint/75 block">Sprint 20m</span>
                <span className="font-display text-lg font-bold text-bib tabular-nums leading-tight">
                  {sprintDisplay}
                </span>
              </div>
              <div className="pl-2">
                <span className="text-sm text-mint/75 block">Kelincahan</span>
                <span className="font-display text-lg font-bold text-bib tabular-nums leading-tight">
                  {shuttleDisplay}
                </span>
              </div>
            </div>

            <div className="text-sm text-mint/70 tabular-nums">
              Tes fisik · {fitnessDate}
            </div>
          </div>

          {/* Catatan Evaluasi Pelatih (Editorial Quote Accent) */}
          <div className="border-l-2 border-bib pl-3 py-0.5 space-y-1">
            <div className="font-mono text-sm font-semibold text-bib uppercase tracking-[0.12em]">
              Evaluasi Pelatih
            </div>
            <p className="text-sm text-chalk/95 italic leading-snug line-clamp-3">
              "{coachNote}"
            </p>
            <div className="text-sm text-mint/70">
              {coachDisplay}
            </div>
          </div>

          {/* Footer: Brand + Single Official Source Line */}
          <div className="pt-2.5 border-t border-mint/20 flex items-end justify-between gap-2 text-sm">
            <div className="min-w-0">
              <div className="font-display font-bold uppercase tracking-wide text-chalk">
                Paspor Atlet ProspekBola
              </div>
              <div className="text-sm text-mint/70">
                Sumber: catatan akademi
              </div>
            </div>
            <span className="text-sm text-mint/85 text-right shrink-0">
              {isPublished
                ? `Asesmen diterbitkan${evaluation.period ? ` ${evaluation.period}` : ''}`
                : 'Asesmen belum diterbitkan'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
