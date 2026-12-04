import snapshot from '../data/featured-photos.json';
import { featuredPhotosSchema } from './photo-schema';

export { featuredPhotosSchema, photoSchema } from './photo-schema';
export type { FeaturedPhoto, FeaturedPhotos } from './photo-schema';

export const featuredPhotos = featuredPhotosSchema.parse(snapshot);

// The photo archive serves English pages under /en/ with the same paths.
export const localizePhotoArchiveUrl = (url: string, locale: string) => {
  if (locale !== 'en') return url;

  const localized = new URL(url);
  localized.pathname = `/en${localized.pathname.replace(/\/$/, '')}/`;
  return localized.href;
};
