import React from 'react';
import { Eye, Edit3, SlidersHorizontal, Trash2 } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import IconButton from '../ui/IconButton';
import { JerseyTile } from '../brand';
import { formatPositionLabel, formatPreferredFoot } from '../../lib/displayLabels';

export default function SquadPlayerCard({
  player,
  userRole,
  onViewPassport,
  onEvaluatePlayer,
  onEditPlayer,
  onDeletePlayer
}) {
  const { personal_info, radar_attributes, player_id } = player || {};

  const isCoach = userRole === 'coach' || userRole === 'admin';
  const isPublished = personal_info?.evaluation_status === 'ready';
  const positionText = formatPositionLabel(personal_info?.position)
    .replace(/\s*\([^)]*\)/g, '')
    .trim();

  const getAttr = (key) => {
    const item = (radar_attributes || []).find((a) =>
      a.attribute && a.attribute.toLowerCase().includes(key)
    );
    return item ? Number(item.value) : null;
  };

  const pace = getAttr('pace');
  const passing = getAttr('passing');
  const physical = getAttr('physical');

  return (
    <div className="rounded-panel border border-line bg-panel p-4 flex flex-col justify-between hover:border-control transition-colors duration-150 text-1">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          {/* Athlete photo or jersey badge */}
          <div className="relative shrink-0">
            {personal_info?.photo_url ? (
              <>
                <div className="w-14 h-16 rounded-control overflow-hidden bg-raised border border-line flex items-center justify-center">
                  <img
                    src={personal_info.photo_url}
                    alt={personal_info.full_name || personal_info.nickname || 'Atlet'}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
                {personal_info?.jersey_number != null && (
                  <div className="absolute -bottom-1 -left-1">
                    <JerseyTile number={personal_info.jersey_number} size="sm" />
                  </div>
                )}
              </>
            ) : personal_info?.jersey_number != null ? (
              <JerseyTile number={personal_info.jersey_number} size="lg" className="w-14 h-14 rounded-control" />
            ) : (
              <div className="w-14 h-14 rounded-control bg-raised border border-line flex items-center justify-center">
                <span className="font-mono text-base font-semibold text-2">-</span>
              </div>
            )}
          </div>

          <Badge variant={isPublished ? 'success' : 'warning'}>
            {isPublished ? 'Diterbitkan' : 'Draf'}
          </Badge>
        </div>

        {/* Player Identity Information */}
        <div className="space-y-1">
          <h3
            className="text-sm font-semibold text-1 truncate"
            title={personal_info?.full_name}
          >
            {personal_info?.full_name || 'Atlet'}
          </h3>

          <div className="flex items-center gap-1.5 text-sm text-2">
            <span className="truncate">{positionText}</span>
            <span className="shrink-0">·</span>
            <span className="shrink-0 whitespace-nowrap">{personal_info?.age ? `${personal_info.age} thn` : 'Belum ada data'}</span>
          </div>

          <div className="text-sm text-2 flex items-center justify-between pt-0.5">
            <span><span className="text-1 font-medium">{formatPreferredFoot(personal_info?.preferred_foot)}</span></span>
            <span>{personal_info?.height_cm ? `${personal_info.height_cm} cm` : 'Belum ada data'}</span>
          </div>
        </div>

        {/* Mini Indicators (daftar bergaris tipis, tanpa label ganda dalam tanda kurung) */}
        <div className="mt-3 pt-2.5 border-t border-line divide-y divide-line/60">
          <div className="py-1.5 first:pt-0 last:pb-0 flex items-center justify-between text-sm">
            <span className="text-2">Kecepatan</span>
            <span className="tabular-nums text-1 font-semibold">{pace != null ? pace : 'Belum ada data'}</span>
          </div>
          <div className="py-1.5 first:pt-0 last:pb-0 flex items-center justify-between text-sm">
            <span className="text-2">Operan</span>
            <span className="tabular-nums text-1 font-semibold">{passing != null ? passing : 'Belum ada data'}</span>
          </div>
          <div className="py-1.5 first:pt-0 last:pb-0 flex items-center justify-between text-sm">
            <span className="text-2">Fisik</span>
            <span className="tabular-nums text-1 font-semibold">{physical != null ? physical : 'Belum ada data'}</span>
          </div>
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-4 pt-3 border-t border-line space-y-2">
        <div className={`grid ${isCoach ? 'grid-cols-2' : 'grid-cols-1'} gap-2`}>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onViewPassport(player_id)}
            icon={<Eye className="w-4 h-4" strokeWidth={1.5} />}
            className="w-full justify-center min-h-[44px]"
          >
            Paspor
          </Button>

          {isCoach && (
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => onEvaluatePlayer(player_id)}
              icon={<Edit3 className="w-4 h-4" strokeWidth={1.5} />}
              className="w-full justify-center min-h-[44px]"
            >
              Evaluasi
            </Button>
          )}
        </div>

        {isCoach && (onEditPlayer || onDeletePlayer) && (
          <div className="flex items-center justify-between gap-2">
            {onEditPlayer && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => onEditPlayer(player)}
                icon={<SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />}
                className="flex-1 justify-center"
              >
                Ubah posisi
              </Button>
            )}
            {onDeletePlayer && (
              <IconButton
                icon={<Trash2 className="w-4 h-4 text-danger" strokeWidth={1.5} />}
                label={`Hapus ${personal_info?.full_name || 'pemain'}`}
                variant="secondary"
                size="sm"
                onClick={() => onDeletePlayer(player)}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
