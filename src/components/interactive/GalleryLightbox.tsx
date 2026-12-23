import { useRef, useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../../data/sampleContent';
import type { Lang } from '../../config/site';
import { X, Expand } from 'lucide-react';

interface Props {
  lang: Lang;
}

const ALBUMS = [
  { id: 'all', labelKn: 'ಎಲ್ಲಾ ಆಲ್ಬಮ್‌ಗಳು', labelEn: 'All Albums' },
  { id: 'awareness', labelKn: 'ಜನಜಾಗೃತಿ', labelEn: 'Awareness' },
  { id: 'environment', labelKn: 'ಪರಿಸರ', labelEn: 'Environment' },
  { id: 'education', labelKn: 'ಶಿಕ್ಷಣ', labelEn: 'Education' },
] as const;

export default function GalleryLightbox({ lang }: Props) {
  const [album, setAlbum] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = album === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.album === album);

  const openPhoto = (item: GalleryItem) => {
    setActiveItem(item);
    dialogRef.current?.showModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label={lang === 'kn' ? 'ಫೋಟೋ ಆಲ್ಬಮ್‌ಗಳು' : 'Photo albums'}>
        {ALBUMS.map((a) => {
          const active = album === a.id;
          return (
            <button
              key={a.id}
              type="button"
              aria-pressed={active}
              onClick={() => setAlbum(a.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition min-h-[38px] ${
                active
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-surface text-ink-secondary border-border hover:border-navy-800'
              }`}
            >
              {lang === 'kn' ? a.labelKn : a.labelEn}
            </button>
          );
        })}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 list-none m-0 p-0">
        {items.map((item) => (
          <li key={item.id}>
            <figure className="civic-card civic-card-hover overflow-hidden m-0 h-full flex flex-col">
              <button
                type="button"
                onClick={() => openPhoto(item)}
                className="relative group block w-full aspect-[16/10] overflow-hidden bg-surface-muted text-start"
              >
                <img
                  src={item.src}
                  alt={lang === 'kn' ? item.titleKn : item.titleEn}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 end-3 inline-flex items-center gap-1 rounded-full bg-navy-950/80 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur-xs">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  {lang === 'kn' ? 'ದೊಡ್ಡದಾಗಿ ನೋಡಿ' : 'Expand'}
                </span>
              </button>
              <figcaption className="p-4 space-y-1 flex-1">
                <div className="text-sm font-bold text-navy-900">
                  {lang === 'kn' ? item.titleKn : item.titleEn}
                </div>
                <p className="text-xs text-ink-muted m-0">
                  {lang === 'kn' ? item.captionKn : item.captionEn}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        onClose={() => setActiveItem(null)}
        className="m-auto w-[min(56rem,calc(100dvw-1.5rem))] max-h-[92dvh] rounded-2xl border border-border bg-surface p-0 shadow-2xl overflow-y-auto"
      >
        {activeItem && (
          <div>
            <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-border">
              <h1 id="lightbox-title" className="text-base font-bold text-navy-900 m-0">
                {lang === 'kn' ? activeItem.titleKn : activeItem.titleEn}
              </h1>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                autoFocus
                aria-label={lang === 'kn' ? 'ಮುಚ್ಚಿರಿ' : 'Close lightbox'}
                className="rounded-lg border border-border p-1.5 text-navy-900 hover:bg-surface-muted tap-target"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-navy-950 flex items-center justify-center">
              <img
                src={activeItem.src}
                alt={lang === 'kn' ? activeItem.titleKn : activeItem.titleEn}
                className="max-h-[65dvh] w-full object-contain"
              />
            </div>
            <p className="p-4 text-sm text-ink-secondary m-0">
              {lang === 'kn' ? activeItem.captionKn : activeItem.captionEn}
            </p>
          </div>
        )}
      </dialog>
    </div>
  );
}
