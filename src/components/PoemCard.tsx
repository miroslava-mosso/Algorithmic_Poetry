import { useState } from 'react';
import { poems, type Poem } from '@/poems';
import { useLang } from '@/i18n';
import { PoemShapeView } from './PoemShapeView';
import { Lightbox } from './Lightbox';

export function PoemCard({ poem, i, placeholder = false, language: languageProp }: { poem: Poem; i: number; placeholder?: boolean; language?: 'es' | 'en' }) {
  const { lang } = useLang();
  const language = languageProp ?? lang;
  const comingSoon = language === 'en' ? 'COMING SOON' : 'PRÓXIMAMENTE';
  // Keep the artwork's original line layout in both languages. Translated
  // lines can change the geometry and break the shape of the visual poems.
  const artwork = poems.find((original) => original.id === poem.id) ?? poem;
  const [open, setOpen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const imageWidth = poem.imageWidths?.[imageIndex];
  const images = poem.images?.length ? poem.images : poem.image ? [poem.image] : [];
  const hasMultipleImages = !placeholder && images.length > 1;
  const changeImage = (step: number) => {
    setImageIndex((current) => (current + step + images.length) % images.length);
  };
  const showLightbox = () => {
    setImageIndex(0);
    setOpen(true);
  };
  const poemCaption = (
  <>
    {poem.manifest}

    {poem.instagram && poem.instagramUrl && (
      <>
        {' '}
        <a
          href={poem.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
          className="underline decoration-[#f4b6c2] underline-offset-4 hover:text-[#B69AE8] transition-colors duration-200"
        >
          {poem.instagram}
        </a>
      </>
    )}
  </>
);

  return (
    <>
      <article
        id={poem.id}
        className="poem-cell lift reveal min-w-0 overflow-hidden grid grid-rows-[auto_auto_auto] border hairline border-t-0 border-r-0 border-l-0 px-5 py-8 sm:px-7 sm:py-10 cursor-pointer"
        style={{ transitionDelay: `${(i % 3) * 80}ms` }}
        onClick={showLightbox}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            showLightbox();
          }
        }}
      >
        <header className="flex items-baseline justify-between gap-4 mb-6">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-lt text-[11px] text-ink/50">
              {poem.index}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl">
              <span className="aqua-underline">{poem.title}</span>
            </h3>
          </div>

          {!placeholder && (
            <span className="font-mono-lt text-[10px] text-ink/40 hidden sm:inline">
              {poem.year}
            </span>
          )}
        </header>

        <div className="flex items-center justify-center py-0 min-h-0 overflow-hidden">
{placeholder ? (
  <div className="w-full aspect-[4/3] flex items-center justify-center border hairline bg-[#ebe7df]/60">
    <span className="font-display text-2xl sm:text-3xl italic text-ink/45">{comingSoon}</span>
  </div>
) : images.length > 0 ? (
  <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
    <img
      src={images[0]}
      alt={poem.title}
      className="w-full h-full object-contain"
    />
  </div>
) : (
  <div
    className={
      poem.shape === 'zurvan'
        ? 'w-full'
        : 'scale-[0.7] origin-center -my-6'
    }
  >
    <PoemShapeView
      shape={artwork.shape}
      lines={artwork.lines}
      compact={artwork.shape === 'zurvan' || artwork.shape === 'cono'}
    />
  </div>
)}
        </div>

        <footer className="flex flex-col gap-2 mt-4">
          <div className="flex items-center justify-between font-mono-lt text-[10.6px] uppercase text-ink/55">
            <span>{poem.technique}</span>
            {!placeholder && <span className="text-ink/40">{poem.author}</span>}
          </div>

          <p className="font-body text-[18px] leading-[1.55] text-ink/70 italic">
            {poem.manifest}
          </p>
        </footer>
      </article>

      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        language={language}
        title={poem.title}
        subtitle={placeholder ? poem.technique : `${poem.technique} · ${poem.author} · ${poem.year}`}
        caption={poem.manifest}
        onPrevious={hasMultipleImages ? () => changeImage(-1) : undefined}
        onNext={hasMultipleImages ? () => changeImage(1) : undefined}
      >
{placeholder ? (
  <div className="w-full min-h-[45vh] flex items-center justify-center bg-[#ebe7df]/60 border hairline">
    <span className="font-display text-4xl sm:text-6xl italic text-ink/45">{comingSoon}</span>
  </div>
) : images.length > 0 ? (
  <div
  className={
    imageWidth != null
      ? 'w-full min-w-0 overflow-x-auto'
      : `w-full flex flex-col items-center justify-center ${
          hasMultipleImages ? 'px-12 sm:px-20' : ''
        }`
  }
>
  <img
  src={images[imageIndex]}
  alt={`${poem.title} · ${imageIndex + 1}`}
  style={
  imageWidth != null
    ? {
        width: `${imageWidth}px`,
        minWidth: `${imageWidth}px`,
        maxWidth: 'none',
        height: 'auto',
        flexShrink: 0,
      }
    : undefined
}
  className={
    imageWidth != null
      ? 'block max-w-none h-auto mx-auto'
      : 'max-h-[75vh] max-w-full object-contain mx-auto'
  }
/>

  {hasMultipleImages && (
    <span className="block text-center font-mono-lt text-xs text-ink/50 mt-3">
      {imageIndex + 1} / {images.length}
    </span>
  )}
</div>
) : (
  <div className="flex w-full min-w-0 flex-col items-center gap-8">
    <div className="flex w-full min-w-0 items-center justify-center">
      <PoemShapeView shape={artwork.shape} lines={artwork.lines} lightbox />
    </div>

    {language === 'en' && poem.translation && poem.translation.length > 0 && (
      <div className="w-full max-w-[65ch] text-center">
        <p className="mb-4 font-mono-lt text-[13px] uppercase tracking-wide text-ink/45">English translation</p>
        <div className="flex flex-col items-center space-y-2 font-body text-lg sm:text-xl leading-[1.55]">
          {poem.translation.map((line, index) => (
            <p
              key={index}
              className={
                line.underline === 'pink'
                  ? 'pink-underline-soft w-fit'
                  : line.underline === 'green'
                    ? 'green-underline-thin w-fit'
                    : line.pinkUnderline
                      ? 'pink-underline-thin w-fit'
                      : undefined
              }
              style={{
                color: line.color ?? '#0d0d0d',
                opacity: line.opacity ?? 1,
                fontSize:
                  line.textStyle === 'lilac-outline'
                    ? '9px'
                    : line.textStyle === 'pink-outline'
                      ? '8px'
                      : undefined,
                letterSpacing:
                  line.textStyle === 'lilac-outline'
                    ? '0.3px'
                    : line.textStyle === 'pink-outline'
                      ? '0.6px'
                      : undefined,
                WebkitTextStroke:
                  line.textStyle === 'lilac-outline'
                    ? '0.5px #B69AE8'
                    : line.textStyle === 'pink-outline'
                      ? '2.5px #f4b6c2'
                      : undefined,
                paintOrder: 'stroke',
                strokeLinejoin: 'round',
              }}
            >
              {line.text}
            </p>
          ))}
        </div>
      </div>
    )}
  </div>
)}
      </Lightbox>
    </>
  );
}
