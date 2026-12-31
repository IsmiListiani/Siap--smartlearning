import { useMemo, useState } from 'react';
import { CheckCircle2, Circle, ExternalLink, Play } from 'lucide-react';
import { LEARNING_MODULES } from '../data/modules';
import { LEARNING_VIDEOS } from '../data/videos';
import { SafeImage } from './SafeImage';

interface VideosViewProps {
  watchedVideos: string[];
  onToggleWatched: (videoId: string) => void;
}

export function VideosView({ watchedVideos, onToggleWatched }: VideosViewProps) {
  const [filterModule, setFilterModule] = useState<string>('all');
  const [activeVideoId, setActiveVideoId] = useState<string>(LEARNING_VIDEOS[0].id);

  const filteredVideos = useMemo(() => {
    if (filterModule === 'all') return LEARNING_VIDEOS;
    return LEARNING_VIDEOS.filter((v) => v.moduleId === filterModule);
  }, [filterModule]);

  const activeVideo =
    LEARNING_VIDEOS.find((v) => v.id === activeVideoId) || LEARNING_VIDEOS[0];

  const isActiveWatched = watchedVideos.includes(activeVideo.id);

  const handleFilterChange = (modId: string) => {
    setFilterModule(modId);
    if (modId !== 'all') {
      const first = LEARNING_VIDEOS.find((v) => v.moduleId === modId);
      if (first) setActiveVideoId(first.id);
    }
  };

  return (
    <div className="space-y-8 animate-siap-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0284C7]">
            Video Pembelajaran
          </p>
          <h1 className="mt-1 font-display text-fluid-title font-extrabold tracking-tight text-[#0F2557]">
            Pustaka Video Edukasi
          </h1>
          <p className="mt-2 text-fluid-body text-[#475569] max-w-2xl">
            Kumpulan video berbahasa Indonesia dari kanal resmi BKKBN, Poltekkes Kemenkes, Dinas PPAPP, dan edukator tepercaya yang dapat diputar langsung di aplikasi.
          </p>
        </div>
        <div className="text-sm font-semibold text-[#0F2557] tabular-nums shrink-0">
          {watchedVideos.length}/{LEARNING_VIDEOS.length} video selesai ditonton
        </div>
      </div>

      {/* Interactive filter tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
        role="tablist"
        aria-label="Filter video berdasarkan modul"
      >
        <button
          type="button"
          onClick={() => handleFilterChange('all')}
          className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            filterModule === 'all'
              ? 'bg-[#0F2557] text-white'
              : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F2557]'
          }`}
        >
          Semua ({LEARNING_VIDEOS.length})
        </button>
        {LEARNING_MODULES.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => handleFilterChange(mod.id)}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filterModule === mod.id
                ? 'bg-[#0F2557] text-white'
                : 'bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#0F2557]'
            }`}
          >
            Modul {mod.number}: {mod.shortTitle}
          </button>
        ))}
      </div>

      {/* Active video theater player */}
      <section className="rounded-3xl bg-white border border-[#E2E8F0] overflow-hidden">
        <div className="w-full aspect-video bg-[#091738]">
          <iframe
            key={activeVideo.youtubeId}
            src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
            title={activeVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="w-full h-full border-0"
          />
        </div>

        <div className="p-4 sm:p-6 lg:p-8 space-y-5">
          <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B]">
                <span>Modul {activeVideo.moduleNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{activeVideo.channel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeVideo.durationLabel}</span>
              </div>
              <h2 className="font-display text-fluid-section font-bold text-[#0F2557]">
                {activeVideo.title}
              </h2>
              <p className="text-fluid-body text-[#475569]">
                {activeVideo.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleWatched(activeVideo.id)}
                className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActiveWatched
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#0F2557] text-white hover:bg-[#163370]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{isActiveWatched ? 'Sudah Ditonton' : 'Tandai Selesai'}</span>
              </button>
              <a
                href={activeVideo.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F4F7FC] border border-[#E2E8F0] hover:bg-[#E0ECFF] text-sm font-semibold text-[#0F2557] transition-colors whitespace-nowrap"
              >
                <span>Buka di YouTube</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Learning Summary below video */}
          <div className="rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] p-5">
            <h3 className="font-display text-sm font-bold text-[#0F2557]">
              Ringkasan Pembelajaran
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#334155] leading-relaxed">
              {activeVideo.summary.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Video grid */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-[#0F2557]">
          Pilih Video Lainnya
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {filteredVideos.map((vid) => {
            const isSelected = vid.id === activeVideo.id;
            const isWatched = watchedVideos.includes(vid.id);
            return (
              <button
                key={vid.id}
                type="button"
                onClick={() => {
                  setActiveVideoId(vid.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group text-left rounded-2xl bg-white border overflow-hidden flex flex-col transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/20 ${
                  isSelected
                    ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20'
                    : 'border-[#E2E8F0] hover:border-[#93C5FD]'
                }`}
              >
                <div className="relative p-2.5 pb-0">
                  <SafeImage
                    src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                    fallbackSrc={vid.thumbnailFallbackImage}
                    fallbackLabel={vid.title}
                    alt={`Thumbnail video ${vid.title}`}
                    className="w-full aspect-video rounded-xl bg-[#0F2557]"
                  />
                  <div className="pointer-events-none absolute inset-2.5 bottom-0 rounded-xl bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-white/90 text-[#0F2557] flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-[#0F2557] ml-0.5" />
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span>Modul {vid.moduleNumber} · {vid.durationLabel}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isWatched ? 'text-[#059669]' : 'text-[#64748B]'
                        }`}
                      >
                        {isWatched ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-[15px] font-bold text-[#0F2557] group-hover:text-[#2563EB] transition-colors leading-snug">
                      {vid.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B] truncate">
                      {vid.channel}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-[#2563EB]">
                    {isSelected ? 'Sedang diputar' : 'Putar video'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
