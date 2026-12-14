import React from 'react';

export default function AnnouncementPage({ onContinue }) {
  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#e6ebf0] flex flex-col justify-between px-3 py-4 sm:p-6 md:p-8">
      {/* Top Bar */}
      <header className="max-w-3xl w-full mx-auto flex items-center justify-between py-1 sm:py-2 mb-3 sm:mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#1a446b] flex items-center justify-center text-white shadow-sm flex-shrink-0">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] font-bold text-[#1a446b] uppercase tracking-widest leading-none">
              Rasmiy xabarnoma
            </div>
            <div className="text-sm sm:text-base font-extrabold text-slate-800 tracking-tight mt-0.5">
              UPT korxonasi
            </div>
          </div>
        </div>
      </header>

      {/* Main Announcement Card */}
      <main className="max-w-3xl w-full mx-auto my-auto">
        <article className="bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden select-text">
          {/* Card Header */}
          <div className="bg-[#1a446b] text-white px-4 py-4 sm:px-8 sm:py-5 flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-blue-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-blue-200">
                E&rsquo;lon
              </div>
              <h1 className="text-base sm:text-xl font-bold tracking-tight leading-snug">
                Hurmatli ustozlar!
              </h1>
            </div>
          </div>

          {/* Card Body */}
          <div className="px-4 py-5 sm:p-8 space-y-4 sm:space-y-5 text-slate-700 text-[15px] sm:text-base leading-[1.7] sm:leading-relaxed break-words">
            <p>
              UPT korxonasi tomonidan shartnoma majburiyatlarining ayrim bandlari belgilangan muddatlarda to&lsquo;liq bajarilmagani munosabati bilan yuzaga kelgan noqulayliklar uchun korxona jamoasi nomidan Sizlardan samimiy uzr so&lsquo;raymiz.
            </p>

            <p>
              Mazkur holat yuzasidan yuzaga kelgan tushunmovchiliklarni anglagan holda, shartnomada nazarda tutilgan, biroq hozirga qadar bajarilmagan majburiyatlar bo&lsquo;yicha masalalar amaldagi qonunchilikda belgilangan tartibda hal etilishi lozimligini ta&rsquo;kidlaymiz.
            </p>

            <p>
              Shu bilan birga, shartnoma shartlari bo&lsquo;yicha bajarilmay qolgan majburiyatlar yuzasidan manfaatdor tomonlar o&lsquo;z qonuniy huquq va manfaatlarini himoya qilish maqsadida qonunchilikda belgilangan tartibda vakolatli davlat organlariga, jumladan, tegishli hollarda huquqni muhofaza qiluvchi organlar hamda sud organlariga murojaat etish huquqiga ega ekanliklarini ma&rsquo;lum qilamiz.
            </p>

            {/* Address Change & Contact Section */}
            <section className="pt-1">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 sm:p-5 space-y-3">
                <h2 className="text-xs sm:text-sm font-extrabold text-[#1a446b] uppercase tracking-wider leading-snug">
                  Korxona manzili o&lsquo;zgargani to&lsquo;g&lsquo;risida
                </h2>
                <p>
                  Shuningdek, UPT korxonasi avvalgi manzilidan yangi manzilga ko&lsquo;chganini ma&rsquo;lum qilamiz. Kelgusida barcha rasmiy uchrashuvlar, murojaatlar va boshqa tashkiliy masalalar bo&lsquo;yicha quyidagi manzilga murojaat qilishingizni so&lsquo;raymiz.
                </p>
                <p className="font-medium text-slate-800">
                  Murojaatlarni qabul qilish, mavjud muammolarni o&lsquo;rganish va ularni hal etish bo&lsquo;yicha
                </p>

                <div className="bg-white border border-slate-200 rounded-lg p-3.5 sm:p-4 space-y-3">
                  <div className="text-sm sm:text-[15px]">
                    <span className="font-semibold text-slate-900">Mas&rsquo;ul shaxs:</span>{' '}
                    <span className="text-slate-800 font-semibold block sm:inline mt-0.5 sm:mt-0">
                      Akbarjon Isoqjonov
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Bog&lsquo;lanish uchun
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href="tel:+998936295055"
                        className="flex items-center gap-2.5 px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-[#1a446b]/40 active:bg-blue-100 transition-colors"
                      >
                        <span className="w-8 h-8 rounded-md bg-[#1a446b]/10 text-[#1a446b] flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] text-slate-500 leading-none">Telefon</span>
                          <span className="block text-sm font-semibold text-[#1a446b] mt-0.5 truncate">
                            +998 93 629 50 55
                          </span>
                        </span>
                      </a>

                      <a
                        href="https://t.me/sd1sd1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-[#1a446b]/40 active:bg-blue-100 transition-colors"
                      >
                        <span className="w-8 h-8 rounded-md bg-[#1a446b]/10 text-[#1a446b] flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                          </svg>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] text-slate-500 leading-none">Telegram</span>
                          <span className="block text-sm font-semibold text-[#1a446b] mt-0.5 truncate">
                            @sd1sd1
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <p>
              Hurmatli ustozlar, Sizlarning murojaatlaringiz va bildirilgan fikr-mulohazalaringiz tegishli tartibda ko&lsquo;rib chiqilishiga alohida e&rsquo;tibor qaratiladi.
            </p>

            <p>
              Bildirilgan ishonch va hamkorlik uchun minnatdorlik bildiramiz. Yuzaga kelgan noqulayliklar uchun yana bir bor uzr so&lsquo;raymiz.
            </p>

            <div className="pt-3 border-t border-slate-200 text-slate-800">
              <div className="font-medium text-sm sm:text-base">Hurmat bilan,</div>
              <button
                type="button"
                onClick={onContinue}
                className="font-bold text-[#1a446b] text-base sm:text-lg mt-0.5 hover:underline active:opacity-80 cursor-pointer text-left bg-transparent border-0 p-0 focus:outline-none"
              >
                UPT korxonasi jamoasi.
              </button>
            </div>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="text-center text-[11px] text-slate-400 pt-4 pb-2">
        UPT korxonasi &bull; Rasmiy e&rsquo;lon
      </footer>
    </div>
  );
}
