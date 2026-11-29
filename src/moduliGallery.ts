import type { Poem } from '@/poems';

interface ModuliGalleryCard {
  id: string;
  index: string;
  title: string;
  titleEn?: string;
  author: string;
  year: string;
  yearEn?: string;
  technique: string;
  techniqueEn?: string;
  description: string;
  descriptionEn?: string;
  images: string[];
  imageWidths?: (number | null)[];
  instagram?: string;
  instagramUrl?: string;
}

// Guarda las imágenes en public/moduli-space/ y escribe sus nombres aquí.
// La primera imagen es la portada; todas aparecen en el lightbox.
export const moduliGallery: ModuliGalleryCard[] = [
  {
    id: 'moduli-01',
    index: '01',
    title: 'She’s all',
    author: 'Eleonora Svanberg',
    
    year: '18 de noviembre de 2026',
    yearEn: 'November 18th 2026',
    
    technique: 'Diamante de Hodge',
    techniqueEn: 'Hodge Diamond',
    
    description: 'La variedad de Calabi–Yau de dimensión tres de Hulek–Verrill con cinco parámetros.',
    descriptionEn: 'The five-parameter Hulek-Verrill Calabi—Yau threefold.',

    instagram: '@eleonorasvanberg',
    instagramUrl: 'https://www.instagram.com/eleonorasvanberg/',

    images: [
      'Shes_all.png',
      'shes_all_hd.png',
      'shes_all_es.svg',
    ],
    imageWidths: [700, null, 1000],
  },
  // Añadir los siguientes poemas aquí.
];

export function getModuliGallery(lang: 'es' | 'en'): Poem[] {
  const en = lang === 'en';
  const entries: Poem[] = moduliGallery.map((card) => ({
    id: card.id,
    index: card.index,
    title: en ? card.titleEn ?? card.title : card.title,
    author: card.author,
    year: en ? card.yearEn ?? card.year : card.year,
    technique: en ? card.techniqueEn ?? card.technique : card.technique,
    manifest: en ? card.descriptionEn ?? card.description : card.description,
    shape: 'cruz',
lines: [],
images: card.images.map((name) => `${import.meta.env.BASE_URL}moduli-space/${name}`),
imageWidths: card.imageWidths,
instagram: card.instagram,
instagramUrl: card.instagramUrl,
  }));

  
  // Conservar al menos tres tarjetas; las vacías son invitaciones a participar.
  for (let i = entries.length; i < 3; i++) {
    entries.push({
      id: `moduli-placeholder-${i + 1}`,
      index: String(i + 1).padStart(2, '0'),
      title: en ? 'Your poem goes here' : 'Aquí va a ir tu poema',
      author: '', year: '', shape: 'cruz', lines: [],
      technique: en ? 'Your name or pseudonym goes here' : 'Aquí irá tu nombre o pseudónimo',
      manifest: en ? 'COMING SOON' : 'PRÓXIMAMENTE',
      images: [],
    });
  }
  return entries;
}
