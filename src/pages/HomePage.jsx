import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Users,
  Plus,
  Play,
  FileText,
  CheckCircle2,
  Calendar,
  Clock,
  ChevronRight,
  ClipboardEdit,
  ArrowRight
} from 'lucide-react';
import { usePlayers } from '../hooks/usePlayers';
import { listMatches, listEvents, formatMatchError } from '../lib/matches';
import WelcomeTour from '../components/ux/WelcomeTour';
import CreateMatchDialog from '../components/matches/CreateMatchDialog';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { PageHeader } from '../components/brand';

/**
 * HomePage ("Beranda")
 * Artboards 1 and 3 (Desktop + Phone) per docs/UX_SPEC.md
 */
export default function HomePage({
  userRole: _userRole = 'coach',
  onToast
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const startTour = Boolean(location?.state?.startTour);
  const { players } = usePlayers();

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [draftEventsCount, setDraftEventsCount] = useState(0);

  const fetchMatches = useCallback(async () => {
    try {
      const data = await listMatches();
      const matchData = data || [];
      setMatches(matchData);

      const draft = matchData.find((m) => m.status === 'draft');
      if (draft?.id) {
        try {
          const events = await listEvents(draft.id);
          setDraftEventsCount(events?.length || 0);
        } catch {
          setDraftEventsCount(0);
        }
      } else {
        setDraftEventsCount(0);
      }
    } catch (err) {
      console.warn('Gagal memuat laga:', err);
      onToast?.({
        title: 'Gagal Memuat Data',
        subtext: formatMatchError(err),
        variant: 'error'
      });
      setMatches([]);
    } finally {
      setLoading(false);
    }
  }, [onToast]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await listMatches();
        if (!active) return;
        const matchData = data || [];
        setMatches(matchData);

        const draft = matchData.find((m) => m.status === 'draft');
        if (draft?.id) {
          try {
            const events = await listEvents(draft.id);
            if (active) setDraftEventsCount(events?.length || 0);
          } catch {
            if (active) setDraftEventsCount(0);
          }
        } else {
          if (active) setDraftEventsCount(0);
        }
      } catch (err) {
        if (!active) return;
        console.warn('Gagal memuat laga:', err);
        onToast?.({
          title: 'Gagal Memuat Data',
          subtext: formatMatchError(err),
          variant: 'error'
        });
        setMatches([]);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [onToast]);

  // Derived match states
  const sortedMatches = useMemo(() => {
    return [...matches].sort((a, b) => {
      const dateA = new Date(a.match_date || a.created_at || 0).getTime();
      const dateB = new Date(b.match_date || b.created_at || 0).getTime();
      return dateB - dateA;
    });
  }, [matches]);

  const latestDraftMatch = useMemo(() => {
    return sortedMatches.find((m) => m.status === 'draft') || null;
  }, [sortedMatches]);

  const latestFinalMatch = useMemo(() => {
    return sortedMatches.find((m) => m.status === 'final') || null;
  }, [sortedMatches]);

  // Derived squad & report readiness metrics
  const totalPlayersCount = players?.length || 0;
  const publishedPlayersCount = useMemo(
    () => (players || []).filter((p) => p.personal_info?.evaluation_status === 'ready').length,
    [players]
  );
  const pendingPlayersCount = Math.max(0, totalPlayersCount - publishedPlayersCount);
  const nextPendingPlayer = useMemo(
    () => (players || []).find((p) => p.personal_info?.evaluation_status !== 'ready') || (players || [])[0] || null,
    [players]
  );

  const finalMatchesCount = useMemo(
    () => sortedMatches.filter((m) => m.status === 'final').length,
    [sortedMatches]
  );
  const draftMatchesCount = useMemo(
    () => sortedMatches.filter((m) => m.status === 'draft').length,
    [sortedMatches]
  );

  // Recent 3 matches
  const recentMatches = useMemo(() => {
    return sortedMatches.slice(0, 3);
  }, [sortedMatches]);

  const handleMatchCreated = (newMatch) => {
    fetchMatches();
    if (newMatch?.id) {
      navigate(`/pencatatan/${newMatch.id}`);
    }
  };

  const handleOpenEvaluation = () => {
    if (nextPendingPlayer?.player_id) {
      navigate(`/penilaian/${nextPendingPlayer.player_id}`);
    } else {
      navigate('/penilaian');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar with PageHeader */}
      <PageHeader
        kicker="Ikhtisar Pembinaan"
        title="Beranda"
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              icon={<Users className="w-4 h-4 text-brand" />}
              onClick={() => navigate('/skuad')}
              className="min-h-[44px]"
            >
              Direktori Skuad
            </Button>
            <Button
              variant="brand"
              size="sm"
              icon={<ClipboardEdit className="w-4 h-4" />}
              onClick={handleOpenEvaluation}
              className="min-h-[44px]"
              data-testid="primary-header-eval"
            >
              Evaluasi Rapor
            </Button>
          </>
        }
      />

      <p className="text-sm text-2 -mt-3">
        Apa yang mau kamu kerjakan hari ini?
      </p>

      {/* First-Run Welcome Tour Banner & CoachMark */}
      <WelcomeTour forceStart={startTour} />

      {/* Primary Section: Ringkasan Rapor & Laporan Pembinaan */}
      <section
        aria-label="Ringkasan rapor dan laporan pembinaan"
        data-testid="coaching-overview-panel"
        className="space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-1">Status Rapor &amp; Laporan Pembinaan</h2>
          <span className="text-sm text-2">Fokus utama pembinaan atlet dan pelaporan resmi akademi</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* 1. Rapor Pemain */}
          <div className="p-5 rounded-panel border border-brand/30 bg-panel shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-2">Rapor Pemain</span>
                <Badge variant={pendingPlayersCount > 0 ? 'warning' : 'brand'} size="sm">
                  {pendingPlayersCount > 0 ? `${pendingPlayersCount} Draf` : 'Lengkap'}
                </Badge>
              </div>
              <div className="text-2xl font-bold tabular-nums text-1">
                {publishedPlayersCount} <span className="text-base font-normal text-2">/ {totalPlayersCount} terbit</span>
              </div>
              <p className="text-sm text-2 leading-snug">
                {pendingPlayersCount > 0
                  ? `${pendingPlayersCount} atlet menunggu evaluasi bulanan sebelum rapor diterbitkan.`
                  : 'Seluruh rapor bulanan atlet di skuad sudah diterbitkan.'}
              </p>
            </div>
            <Button
              type="button"
              variant="primary"
              size="md"
              icon={<ClipboardEdit className="w-4 h-4" />}
              onClick={handleOpenEvaluation}
              className="w-full min-h-[44px] justify-center"
            >
              {pendingPlayersCount > 0 ? 'Lanjutkan Evaluasi' : 'Tinjau Evaluasi'}
            </Button>
          </div>

          {/* 2. Laporan Laga A4 */}
          <div className="p-5 rounded-panel border border-line bg-panel shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-2">Laporan Laga A4</span>
                <Badge variant={finalMatchesCount > 0 ? 'brand' : 'neutral'} size="sm">
                  {finalMatchesCount > 0 ? 'Siap cetak' : 'Belum ada'}
                </Badge>
              </div>
              <div className="text-2xl font-bold tabular-nums text-1">
                {finalMatchesCount} <span className="text-base font-normal text-2">laporan final</span>
              </div>
              <p className="text-sm text-2 leading-snug">
                {latestFinalMatch
                  ? `Terbaru: vs ${latestFinalMatch.opponent_name} · Skor ${latestFinalMatch.own_score ?? '-'} - ${latestFinalMatch.opponent_score ?? '-'}`
                  : 'Selesaikan pencatatan laga untuk menerbitkan dokumen laporan A4.'}
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="md"
              icon={<FileText className="w-4 h-4 text-brand" />}
              onClick={() => {
                if (latestFinalMatch?.id) {
                  navigate(`/laga/${latestFinalMatch.id}/laporan`);
                } else {
                  navigate('/laga');
                }
              }}
              className="w-full min-h-[44px] justify-center"
              data-tour="match-report"
            >
              {latestFinalMatch ? 'Buka Laporan A4 Terbaru' : 'Buka Daftar Laga'}
            </Button>
          </div>

          {/* 3. Skuad & Paspor Atlet */}
          <div className="p-5 rounded-panel border border-line bg-panel shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-2">Skuad &amp; Paspor</span>
                <Badge variant="neutral" size="sm">Aktif</Badge>
              </div>
              <div className="text-2xl font-bold tabular-nums text-1">
                {totalPlayersCount} <span className="text-base font-normal text-2">atlet terdaftar</span>
              </div>
              <p className="text-sm text-2 leading-snug">
                Kelola rotasi posisi pemain, paspor perkembangan, dan kartu siap bagikan untuk wali.
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="md"
              icon={<Users className="w-4 h-4 text-brand" />}
              onClick={() => navigate('/skuad')}
              className="w-full min-h-[44px] justify-center"
            >
              Kelola Skuad
            </Button>
          </div>
        </div>
      </section>

      {/* Secondary Compact Strip: Active Draft Match or First Match Prompt */}
      {loading ? (
        <div className="p-4 border border-line rounded-panel bg-panel text-center">
          <p className="text-sm text-2">Memuat status laga...</p>
        </div>
      ) : matches.length === 0 ? (
        <div
          data-testid="empty-matches-strip"
          className="p-4 rounded-panel border border-line bg-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="space-y-0.5 min-w-0">
            <h3 className="text-sm font-semibold text-1">Belum ada laga tercatat</h3>
            <p className="text-sm text-2">
              Gunakan modul Laga sebagai alat bantu analisis pertandingan lawan untuk melengkapi laporan pembinaan.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setIsCreateOpen(true)}
            className="min-h-[44px] whitespace-nowrap shrink-0"
            data-tour="new-match"
          >
            Buat laga pertama
          </Button>
        </div>
      ) : latestDraftMatch ? (
        <div
          data-testid="active-draft-match-strip"
          className="p-4 rounded-panel border border-line bg-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning" size="sm">Draf laga berjalan</Badge>
              <span className="text-sm font-semibold text-1 truncate">
                vs {latestDraftMatch.opponent_name}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm text-2 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {latestDraftMatch.match_date || '-'}
              </span>
              <span>•</span>
              <span>{latestDraftMatch.format || '11v11'}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-1 font-medium" data-testid="real-event-count">
                <Clock className="w-3.5 h-3.5 text-brand" />
                {draftEventsCount} kejadian tercatat
              </span>
              {draftMatchesCount > 1 && (
                <>
                  <span>•</span>
                  <span>+{draftMatchesCount - 1} draf lainnya</span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="brand"
              size="sm"
              icon={<Play className="w-4 h-4 fill-current" />}
              onClick={() => navigate(`/pencatatan/${latestDraftMatch.id}`)}
              className="min-h-[44px] whitespace-nowrap"
              data-testid="primary-continue-action"
              data-tour="record-events"
            >
              Lanjut mencatat
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/laga/${latestDraftMatch.id}`)}
              className="min-h-[44px] whitespace-nowrap"
            >
              Detail laga
            </Button>
          </div>
        </div>
      ) : null}

      {/* Work-Order Cards (dilipat agar Beranda bersih bagi pelatih yang sudah terbiasa) */}
      <details
        open={matches.length === 0}
        className="rounded-panel border border-line bg-panel p-4"
        data-testid="work-order-collapsible"
      >
        <summary className="text-base font-semibold text-1 cursor-pointer select-none flex items-center justify-between gap-2">
          <span id="work-order-heading">Alur Kerja Pelatih</span>
          <span className="text-sm font-normal text-2">Panduan cepat 5 langkah</span>
        </summary>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-3.5 mt-3 border-t border-line">
          {/* 1. Siapkan skuad */}
          <button
            type="button"
            onClick={() => navigate('/skuad')}
            className="p-4 rounded-panel border border-line bg-panel hover:bg-raised/40 transition-colors duration-150 flex flex-col justify-between gap-3 text-left min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-control bg-raised text-brand flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-1">Siapkan skuad</h3>
                <p className="text-sm text-2 mt-1 leading-snug">
                  Daftar pemain dan profil mereka.
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-brand inline-flex items-center gap-1">
              Buka skuad <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* 2. Buat laga */}
          <button
            type="button"
            data-tour="new-match"
            onClick={() => setIsCreateOpen(true)}
            className="p-4 rounded-panel border border-line bg-panel hover:bg-raised/40 transition-colors duration-150 flex flex-col justify-between gap-3 text-left min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-control bg-raised text-brand flex items-center justify-center">
                <Plus className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-1">Buat laga</h3>
                <p className="text-sm text-2 mt-1 leading-snug">
                  Catat lawan, tanggal, dan ukuran lapangan.
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-brand inline-flex items-center gap-1">
              Tambah laga <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* 3. Catat kejadian */}
          <button
            type="button"
            data-tour="record-events"
            onClick={() => {
              if (latestDraftMatch?.id) {
                navigate(`/pencatatan/${latestDraftMatch.id}`);
              } else {
                navigate('/laga');
              }
            }}
            className="p-4 rounded-panel border border-line bg-panel hover:bg-raised/40 transition-colors duration-150 flex flex-col justify-between gap-3 text-left min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-control bg-raised text-brand flex items-center justify-center">
                <Play className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-1">Catat kejadian</h3>
                <p className="text-sm text-2 mt-1 leading-snug">
                  Ketuk aksi saat laga berjalan, atau sambil memutar video laga dari perangkatmu.
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-brand inline-flex items-center gap-1">
              {latestDraftMatch ? 'Catat draf' : 'Pilih laga'} <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* 4. Selesaikan laga */}
          <button
            type="button"
            data-tour="finish-match"
            onClick={() => {
              if (latestDraftMatch?.id) {
                navigate(`/laga/${latestDraftMatch.id}`);
              } else {
                navigate('/laga');
              }
            }}
            className="p-4 rounded-panel border border-line bg-panel hover:bg-raised/40 transition-colors duration-150 flex flex-col justify-between gap-3 text-left min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-control bg-raised text-brand flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-1">Selesaikan laga</h3>
                <p className="text-sm text-2 mt-1 leading-snug">
                  Isi skor akhir. Setelah itu catatan laga terkunci dan tidak bisa diubah.
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-brand inline-flex items-center gap-1">
              Kunci laga <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* 5. Laporan dan bagikan */}
          <button
            type="button"
            data-tour="match-report"
            onClick={() => {
              if (latestFinalMatch?.id) {
                navigate(`/laga/${latestFinalMatch.id}/laporan`);
              } else {
                navigate('/laga');
              }
            }}
            className="p-4 rounded-panel border border-line bg-panel hover:bg-raised/40 transition-colors duration-150 flex flex-col justify-between gap-3 text-left min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-control bg-raised text-brand flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-1">Laporan dan bagikan</h3>
                <p className="text-sm text-2 mt-1 leading-snug">
                  Laporan laga yang bisa dicetak, dan kartu perkembangan pemain bila wali sudah setuju.
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-brand inline-flex items-center gap-1">
              Buka laporan <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </details>

      {/* Recent Matches List (Max 3) */}
      {recentMatches.length > 0 && (
        <section aria-labelledby="recent-matches-heading" className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 id="recent-matches-heading" className="text-lg font-semibold text-1">
              Laga terakhir
            </h2>
            <button
              type="button"
              onClick={() => navigate('/laga')}
              className="text-sm font-medium text-brand hover:underline min-h-[44px] inline-flex items-center gap-1 select-none"
            >
              Lihat semua · {matches.length} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {recentMatches.map((m) => {
              const isDraft = m.status === 'draft';
              return (
                <div
                  key={m.id}
                  className="p-4 rounded-panel border border-line bg-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-control transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-1 truncate">
                        {m.opponent_name}
                      </span>
                      <Badge variant={isDraft ? 'warning' : 'brand'} size="sm">
                        {isDraft ? 'Draf' : 'Final'}
                      </Badge>
                    </div>
                    <div className="text-sm text-2 tabular-nums space-x-1.5">
                      <span>{m.match_date || '-'}</span>
                      <span>•</span>
                      <span>{m.format || '11v11'}</span>
                      {m.status === 'final' && m.own_score != null && (
                        <>
                          <span>•</span>
                          <span className="text-1 font-semibold">
                            Skor: {m.own_score} - {m.opponent_score}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isDraft ? (
                      <Button
                        variant="brand"
                        size="sm"
                        className="min-h-[44px] w-full sm:w-auto"
                        onClick={() => navigate(`/pencatatan/${m.id}`)}
                      >
                        Lanjut mencatat
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        className="min-h-[44px] w-full sm:w-auto"
                        onClick={() => navigate(`/laga/${m.id}/laporan`)}
                      >
                        Buka laporan
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* New Match Modal */}
      <CreateMatchDialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSuccess={handleMatchCreated}
        players={players}
        onToast={onToast}
      />
    </div>
  );
}
