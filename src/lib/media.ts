/**
 * Project media is discovered automatically: drop files into
 *   src/assets/projects/<project-id>/
 * `cover.*` is the card / hero image; everything else is the gallery (sorted by name).
 */
const FILES = import.meta.glob(
  '../assets/projects/*/*.{png,jpg,jpeg,webp,gif,svg,mp4,webm}',
  { eager: true, query: '?url', import: 'default' },
) as Record<string, string>;

export interface Media { url: string; isVideo: boolean; name: string }

const BY_ID: Record<string, Media[]> = {};
for (const [path, url] of Object.entries(FILES).sort(([a], [b]) => a.localeCompare(b))) {
  const id = path.split('/').slice(-2)[0];
  (BY_ID[id] ??= []).push({
    url,
    isVideo: /\.(mp4|webm)$/i.test(path),
    name: path.split('/').pop()?.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ') ?? '',
  });
}

export function mediaFor(id: string): Media[] {
  return BY_ID[id] ?? [];
}

export function coverFor(id: string): string | undefined {
  return mediaFor(id).find((m) => m.name.toLowerCase() === 'cover' && !m.isVideo)?.url;
}
