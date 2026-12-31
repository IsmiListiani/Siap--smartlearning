import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Lightbulb,
  Target,
} from 'lucide-react';
import { LEARNING_MODULES } from '../data/modules';
import { SafeImage } from './SafeImage';

interface ModulesViewProps {
  selectedModuleId: string | null;
  readModules: string[];
  onSelectModule: (moduleId: string | null) => void;
  onToggleRead: (moduleId: string, forceRead?: boolean) => void;
}

export function ModulesView({
  selectedModuleId,
  readModules,
  onSelectModule,
  onToggleRead,
}: ModulesViewProps) {
  const activeIndex = selectedModuleId
    ? LEARNING_MODULES.findIndex((m) => m.id === selectedModuleId)
    : -1;
  const activeModule = activeIndex >= 0 ? LEARNING_MODULES[activeIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedModuleId]);

  if (!activeModule) {
    return (
      <div className="space-y-8 animate-siap-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#2563EB]">
              Materi Pembelajaran
            </p>
            <h1 className="mt-1 font-display text-fluid-title font-extrabold tracking-tight text-[#0F2557]">
              5 Modul Kesiapan Diri & Masa Depan
            </h1>
            <p className="mt-2 text-fluid-body text-[#475569] max-w-2xl">
              Pilih modul di bawah untuk membaca penjelasan lengkap, contoh penerapan sehari-hari, ringkasan materi, dan sumber rujukan resminya.
            </p>
          </div>
          <div className="text-sm font-semibold text-[#0F2557] tabular-nums shrink-0">
            {readModules.length}/{LEARNING_MODULES.length} modul selesai dibaca
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {LEARNING_MODULES.map((mod) => {
            const isRead = readModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className="group text-left rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#93C5FD] overflow-hidden flex flex-col min-w-0 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/20"
              >
                <div className="p-3 pb-0">
                  <SafeImage
                    src={mod.image}
                    alt={mod.imageAlt}
                    fallbackLabel={mod.title}
                    className="w-full aspect-[16/9] rounded-xl bg-[#DBEAFE]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span>
                        Modul {mod.number} · {mod.estimatedRead}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isRead ? 'text-[#059669]' : 'text-[#64748B]'
                        }`}
                      >
                        {isRead ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Selesai
                          </>
                        ) : (
                          <>
                            <Circle className="w-3.5 h-3.5" />
                            Belum dibaca
                          </>
                        )}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-lg font-bold text-[#0F2557] group-hover:text-[#2563EB] transition-colors">
                      {mod.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-sm font-semibold text-[#2563EB]">
                    <span>{isRead ? 'Baca ulang modul' : 'Mulai baca modul'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const isRead = readModules.includes(activeModule.id);
  const prevModule = activeIndex > 0 ? LEARNING_MODULES[activeIndex - 1] : null;
  const nextModule =
    activeIndex < LEARNING_MODULES.length - 1 ? LEARNING_MODULES[activeIndex + 1] : null;

  return (
    <article className="max-w-4xl mx-auto space-y-8 animate-siap-fade-up">
      {/* Top back link & progress toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectModule(null)}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#0F2557] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Daftar Semua Modul</span>
        </button>

        <span className="text-xs font-medium text-[#64748B] tabular-nums">
          Modul {activeModule.number} dari {LEARNING_MODULES.length} · {activeModule.estimatedRead}
        </span>
      </div>

      {/* Header card */}
      <header className="rounded-2xl sm:rounded-3xl bg-white border border-[#E2E8F0] overflow-hidden">
        <div className="p-5 sm:p-8 pb-4 sm:pb-5">
          <p className="text-xs font-semibold text-[#2563EB]">
            Modul {activeModule.number}
          </p>
          <h1 className="mt-2 font-display text-fluid-title font-extrabold tracking-tight text-[#0F2557] text-balance">
            {activeModule.title}
          </h1>
          <p className="mt-3 text-fluid-body text-[#475569] max-w-2xl">
            {activeModule.description}
          </p>
        </div>

        <div className="px-4 sm:px-6 pb-6">
          <SafeImage
            src={activeModule.image}
            alt={activeModule.imageAlt}
            fallbackLabel={activeModule.title}
            className="w-full aspect-[16/9] rounded-2xl bg-[#DBEAFE]"
          />
        </div>
      </header>

      {/* Tujuan Pembelajaran */}
      <section className="rounded-2xl bg-[#E0ECFF]/60 border border-[#BFDBFE] p-6 sm:p-7">
        <div className="flex items-center gap-2.5 text-[#0F2557]">
          <Target className="w-5 h-5 text-[#2563EB]" />
          <h2 className="font-display text-lg font-bold">Tujuan Pembelajaran</h2>
        </div>
        <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] text-[#1E3A8A] leading-relaxed">
          {activeModule.objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-[#2563EB] mt-1 shrink-0 tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Penjelasan Materi */}
      <section className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-8">
        {activeModule.sections.map((section, idx) => (
          <div
            key={idx}
            className={idx > 0 ? 'pt-7 border-t border-[#F1F5F9] space-y-3.5' : 'space-y-3.5'}
          >
            <h2 className="font-display text-xl font-bold text-[#0F2557]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-[15px] text-[#334155] leading-[1.72] max-w-[70ch]">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="pt-1 space-y-2.5 text-[15px] text-[#334155] leading-relaxed max-w-[70ch]">
                {section.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2.5 shrink-0"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.callout && (
              <div className="mt-4 rounded-xl bg-[#F4F7FC] border border-[#E2E8F0] p-5">
                <p className="font-display text-sm font-bold text-[#0F2557]">
                  {section.callout.title}
                </p>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  {section.callout.body}
                </p>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Contoh Penerapan */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-[#0F2557]">
          <Lightbulb className="w-5 h-5 text-[#6D28D9]" />
          <h2 className="font-display text-xl font-bold">
            Contoh Penerapan Sehari-hari
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {activeModule.examples.map((ex, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-3"
            >
              <div>
                <p className="text-xs font-semibold text-[#64748B]">Situasi {idx + 1}</p>
                <p className="mt-1 text-sm text-[#0F2557] font-medium leading-relaxed">
                  {ex.situation}
                </p>
              </div>
              <div className="pt-3 border-t border-[#F1F5F9]">
                <p className="text-xs font-semibold text-[#2563EB]">Langkah Bijak</p>
                <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                  {ex.response}
                </p>
              </div>
              <p className="text-xs text-[#6D28D9] font-medium leading-relaxed">
                Pelajaran: {ex.lesson}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Ringkasan Materi & Mark Complete */}
      <section className="rounded-2xl bg-[#0F2557] text-white p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold">Ringkasan Materi</h2>
        <ul className="space-y-2.5 text-sm sm:text-[15px] text-blue-100 leading-relaxed">
          {activeModule.summary.map((point, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#93C5FD] mt-1 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-blue-200">
            Tandai selesai untuk menyimpan progres dan menambah +100 poin belajar.
          </p>
          <button
            type="button"
            onClick={() => onToggleRead(activeModule.id)}
            className={`w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isRead
                ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                : 'bg-white text-[#0F2557] hover:bg-[#E0ECFF]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{isRead ? 'Sudah Selesai Dibaca' : 'Tandai Selesai Dibaca'}</span>
          </button>
        </div>
      </section>

      {/* Sumber Referensi */}
      <section className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-3">
        <h3 className="font-display text-sm font-bold text-[#0F2557]">
          Sumber Referensi Modul Ini
        </h3>
        <ul className="space-y-2">
          {activeModule.sources.map((src, idx) => (
            <li key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 text-sm">
              <span className="text-[#334155] min-w-0 break-words">
                {src.label} — <span className="text-[#64748B]">{src.organization}</span>
              </span>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline shrink-0"
              >
                <span>Kunjungi sumber</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          ))}
        </ul>
        <p className="pt-2 border-t border-[#F1F5F9] text-xs text-[#64748B]">
          Disusun ulang secara edukatif sebagai media pembelajaran independen; bukan publikasi resmi BKKBN atau Siap Nikah.
        </p>
      </section>

      {/* Previous & Next Module Buttons */}
      <nav
        aria-label="Navigasi antarmodul"
        className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2"
      >
        {prevModule ? (
          <button
            type="button"
            onClick={() => onSelectModule(prevModule.id)}
            className="flex-1 min-h-[48px] text-left rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#93C5FD] p-4 flex items-center gap-3 transition-colors cursor-pointer min-w-0"
          >
            <ArrowLeft className="w-5 h-5 text-[#2563EB] shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-[#64748B]">Materi Sebelumnya</p>
              <p className="font-display text-sm font-bold text-[#0F2557] truncate">
                Modul {prevModule.number}: {prevModule.shortTitle}
              </p>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block flex-1" />
        )}

        {nextModule ? (
          <button
            type="button"
            onClick={() => {
              onToggleRead(activeModule.id, true);
              onSelectModule(nextModule.id);
            }}
            className="flex-1 min-h-[48px] text-right rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white p-4 flex items-center justify-end gap-3 transition-colors cursor-pointer min-w-0"
          >
            <div className="min-w-0">
              <p className="text-xs text-blue-200">Materi Selanjutnya</p>
              <p className="font-display text-sm font-bold truncate">
                Modul {nextModule.number}: {nextModule.shortTitle}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-sky-200 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onToggleRead(activeModule.id, true);
              onSelectModule(null);
            }}
            className="flex-1 min-h-[48px] text-right rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white p-4 flex items-center justify-end gap-3 transition-colors cursor-pointer min-w-0"
          >
            <div className="min-w-0">
              <p className="text-xs text-blue-200">Semua modul selesai</p>
              <p className="font-display text-sm font-bold truncate">Kembali ke Daftar Modul</p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          </button>
        )}
      </nav>
    </article>
  );
}
