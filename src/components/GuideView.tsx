import { useState } from 'react';
import {
  BookOpen,
  Compass,
  ExternalLink,
  Gamepad2,
  PlayCircle,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

interface GuideViewProps {
  onResetProgress: () => void;
  totalPoints: number;
  overallPercent: number;
}

const GUIDE_ITEMS = [
  {
    icon: BookOpen,
    color: 'text-[#2563EB]',
    bg: 'bg-[#E0ECFF]',
    title: 'Cara Menggunakan Menu Materi',
    steps: [
      'Pilih salah satu dari 5 modul pembelajaran berurutan di menu Materi.',
      'Baca tujuan pembelajaran, penjelasan inti, contoh penerapan, serta ringkasan.',
      'Tekan "Tandai Selesai Dibaca" atau tombol Materi Selanjutnya untuk mencatat +100 poin dan menyimpan progres.',
    ],
  },
  {
    icon: PlayCircle,
    color: 'text-[#0284C7]',
    bg: 'bg-[#E0F2FE]',
    title: 'Cara Menonton Video Pembelajaran',
    steps: [
      'Gunakan tombol filter modul untuk memilih video sesuai topik yang sedang dipelajari.',
      'Putar video langsung melalui pemutar YouTube di aplikasi, lalu baca ringkasan di bawahnya.',
      'Jika jaringan sekolah membatasi pemutar tertanam, gunakan tombol "Buka di YouTube". Tekan "Tandai Selesai" untuk menambah +50 poin.',
    ],
  },
  {
    icon: Compass,
    color: 'text-[#6D28D9]',
    bg: 'bg-[#EDE9FE]',
    title: 'Cara Mengerjakan Quiz',
    steps: [
      'Menu Quiz terpisah dari Materi dan memuat 25 soal pilihan ganda mencakup seluruh 5 modul.',
      'Setiap percobaan mengacak urutan soal dan pilihan A, B, C, D secara otomatis.',
      'Setelah menjawab, kamu langsung melihat penjelasan edukatif, lalu skor akhir serta opsi Ulangi Kuis.',
    ],
  },
  {
    icon: Gamepad2,
    color: 'text-[#1D4ED8]',
    bg: 'bg-[#E0E7FF]',
    title: 'Cara Memainkan Family Future Adventure',
    steps: [
      'Buka menu Game untuk melihat peta perjalanan dari Level 1 hingga Level 5.',
      'Mulai dari Level 1 (Mengenal Diri) hingga Level 5 (Membangun Keluarga Harmonis).',
      'Setiap level memiliki 3 tantangan situasi nyata yang berbeda dari soal Quiz. Kumpulkan poin dan hingga 3 bintang per level.',
    ],
  },
  {
    icon: TrendingUp,
    color: 'text-[#0F2557]',
    bg: 'bg-[#E2E8F0]',
    title: 'Cara Melihat Progres Belajar',
    steps: [
      'Kembali ke halaman Beranda kapan saja untuk memantau progress bar belajar, total poin, bintang, serta modul yang selesai.',
      'Gunakan kartu "Lanjutkan Pembelajaran" untuk langsung menuju modul terakhir atau berikutnya.',
      'Seluruh progres tersimpan otomatis di perangkat ini (localStorage) sehingga tidak hilang saat halaman dimuat ulang.',
    ],
  },
];

export function GuideView({ onResetProgress, totalPoints, overallPercent }: GuideViewProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-siap-fade-up">
      {/* Header with simple SVG flow illustration */}
      <section className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 space-y-2.5">
          <p className="text-xs font-semibold text-[#2563EB]">
            Petunjuk Aplikasi
          </p>
          <h1 className="font-display text-fluid-title font-extrabold tracking-tight text-[#0F2557]">
            Panduan Belajar di SIAP!
          </h1>
          <p className="text-fluid-body text-[#475569]">
            Ikuti alur sederhana dari membaca materi, menonton video pendukung, menguji pemahaman melalui kuis, hingga berlatih mengambil keputusan bijak lewat permainan edukasi.
          </p>
        </div>

        {/* Simple clean SVG learning flow diagram */}
        <div className="md:col-span-5">
          <svg
            viewBox="0 0 320 120"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram alur belajar: Materi, Video, Quiz, lalu Game"
          >
            <rect x="6" y="34" width="62" height="52" rx="14" fill="#E0ECFF" stroke="#93C5FD" strokeWidth="1.5" />
            <text x="37" y="64" textAnchor="middle" fill="#0F2557" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Materi
            </text>

            <path d="M72 60 H88" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M84 55 L89 60 L84 65" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            <rect x="92" y="34" width="62" height="52" rx="14" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.5" />
            <text x="123" y="64" textAnchor="middle" fill="#0F2557" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Video
            </text>

            <path d="M158 60 H174" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M170 55 L175 60 L170 65" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            <rect x="178" y="34" width="62" height="52" rx="14" fill="#EDE9FE" stroke="#C4B5FD" strokeWidth="1.5" />
            <text x="209" y="64" textAnchor="middle" fill="#0F2557" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Quiz
            </text>

            <path d="M244 60 H260" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M256 55 L261 60 L256 65" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            <rect x="264" y="34" width="50" height="52" rx="14" fill="#0F2557" />
            <text x="289" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Game
            </text>
          </svg>
        </div>
      </section>

      {/* Guide cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {GUIDE_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4 ${
                idx === GUIDE_ITEMS.length - 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#0F2557]">
                  {item.title}
                </h2>
              </div>
              <ol className="space-y-2.5 text-sm text-[#334155] leading-relaxed">
                {item.steps.map((step, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] mt-0.5 shrink-0 tabular-nums">
                      {sIdx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </section>

      {/* Sources & disclaimer */}
      <section className="rounded-2xl bg-[#E0ECFF]/60 border border-[#BFDBFE] p-6 space-y-4">
        <div className="flex items-center gap-2.5 text-[#0F2557]">
          <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
          <h2 className="font-display text-lg font-bold">
            Transparansi Sumber & Tujuan Edukasi
          </h2>
        </div>
        <p className="text-sm text-[#1E3A8A] leading-relaxed">
          <strong>SIAP! – Smart Learning for Future</strong> adalah media pembelajaran digital independen yang ditujukan bagi remaja sebagai persiapan pengetahuan kehidupan di masa depan—bukan ajakan menikah pada usia sekolah, dan bukan aplikasi resmi milik BKKBN maupun Siap Nikah.
        </p>
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#2563EB]">
          <a
            href="https://siapnikah.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline"
          >
            siapnikah.org <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.bkkbn.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline"
          >
            Kemendukbangga / BKKBN <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://ayosehat.kemkes.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline"
          >
            Ayo Sehat Kemenkes RI <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://sikapiuangmu.ojk.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:underline"
          >
            SikapiUangmu OJK <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Local progress management */}
      <section className="rounded-2xl bg-white border border-[#E2E8F0] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-bold text-[#0F2557]">
            Kelola Data Progres Lokal
          </h3>
          <p className="mt-1 text-sm text-[#475569] tabular-nums">
            Progres saat ini: {overallPercent}% selesai · {totalPoints} total poin tersimpan di perangkat ini.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          <span>Atur Ulang Progres</span>
        </button>
      </section>

      {/* In-app confirmation modal (no window.confirm) */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-5 animate-siap-pop">
            <div>
              <h3 id="reset-dialog-title" className="font-display text-lg font-bold text-[#0F2557]">
                Atur Ulang Semua Progres?
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Seluruh catatan modul yang sudah dibaca, video yang ditonton, skor Quiz, serta bintang Game pada perangkat ini akan dikembalikan ke awal.
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-[#475569] hover:bg-[#F1F5F9] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmOpen(false);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
              >
                Ya, Atur Ulang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
