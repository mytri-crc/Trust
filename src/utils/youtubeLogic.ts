export type CoreTrustProgramme =
  | 'rabbi'
  | 'divya-ashirvada'
  | 'eradu-savira-varshagala-hinde'
  | 'vijayavantharu';

export type TrustVideoProgramme = CoreTrustProgramme | 'other-verified';

export type ProgrammeFilterKey = 'all' | TrustVideoProgramme;

export interface OfficialYouTubeVideoInput {
  id: string;
  title: string;
  programme: TrustVideoProgramme;
  originalUrl: string;
  verified: boolean;
  embeddable?: boolean;
  customProgrammeLabel?: string;
}

export interface VerifiedYouTubeVideo {
  id: string;
  videoId: string;
  title: string;
  programme: TrustVideoProgramme;
  programmeLabel: string;
  originalUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
  embeddable: boolean;
}

export interface ProgrammeFilterTab {
  key: ProgrammeFilterKey;
  label: string;
  count: number;
}

export const CORE_PROGRAMME_LABELS: Record<CoreTrustProgramme, string> = {
  rabbi: 'RABBI',
  'divya-ashirvada': 'Divya Ashirvada',
  'eradu-savira-varshagala-hinde': 'Eradu Savira Varshagala Hinde',
  vijayavantharu: 'Vijayavantharu',
};

export const CORE_PROGRAMME_ORDER: readonly CoreTrustProgramme[] = [
  'rabbi',
  'divya-ashirvada',
  'eradu-savira-varshagala-hinde',
  'vijayavantharu',
];

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export function extractYouTubeVideoId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
  let candidate: string | null = null;

  if (host === 'youtu.be') {
    const firstSegment = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
    candidate = firstSegment;
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const pathSegments = parsed.pathname.split('/').filter(Boolean);
    if (parsed.pathname === '/watch') {
      candidate = parsed.searchParams.get('v');
    } else if (
      pathSegments.length >= 2 &&
      (pathSegments[0] === 'embed' ||
        pathSegments[0] === 'shorts' ||
        pathSegments[0] === 'live' ||
        pathSegments[0] === 'v')
    ) {
      candidate = pathSegments[1];
    }
  }

  if (!candidate || !YOUTUBE_ID_PATTERN.test(candidate)) {
    return null;
  }

  return candidate;
}

export function getYouTubeThumbnailUrl(
  videoId: string,
  quality: 'hq' | 'mq' | 'maxres' = 'hq'
): string {
  const fileName =
    quality === 'maxres'
      ? 'maxresdefault.jpg'
      : quality === 'mq'
        ? 'mqdefault.jpg'
        : 'hqdefault.jpg';
  return `https://i.ytimg.com/vi/${videoId}/${fileName}`;
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}`;
}

export function resolveProgrammeLabel(
  programme: TrustVideoProgramme,
  customProgrammeLabel?: string
): string {
  if (programme === 'other-verified') {
    const custom = customProgrammeLabel?.trim();
    return custom && custom.length > 0 ? custom : 'Other Official Programmes';
  }
  return CORE_PROGRAMME_LABELS[programme];
}

/**
 * Filters to verified YouTube videos with confirmed titles and valid YouTube URLs,
 * removes duplicate links (matching either exact URL or normalized YouTube videoId),
 * and keeps the original YouTube URLs intact.
 */
export function getVerifiedYouTubeVideos(
  inputs: readonly OfficialYouTubeVideoInput[]
): VerifiedYouTubeVideo[] {
  const seenVideoIds = new Set<string>();
  const seenUrls = new Set<string>();
  const result: VerifiedYouTubeVideo[] = [];

  for (const item of inputs) {
    if (!item.verified) {
      continue;
    }

    const cleanTitle = item.title.trim();
    const intactUrl = item.originalUrl.trim();
    if (!cleanTitle || !intactUrl) {
      continue;
    }

    if (item.programme === 'other-verified' && !item.customProgrammeLabel?.trim()) {
      continue;
    }

    const videoId = extractYouTubeVideoId(intactUrl);
    if (!videoId) {
      continue;
    }

    const normalizedUrlKey = intactUrl.toLowerCase();
    if (seenVideoIds.has(videoId) || seenUrls.has(normalizedUrlKey)) {
      continue;
    }

    seenVideoIds.add(videoId);
    seenUrls.add(normalizedUrlKey);

    result.push({
      id: item.id,
      videoId,
      title: cleanTitle,
      programme: item.programme,
      programmeLabel: resolveProgrammeLabel(item.programme, item.customProgrammeLabel),
      originalUrl: intactUrl,
      embedUrl: getYouTubeEmbedUrl(videoId),
      thumbnailUrl: getYouTubeThumbnailUrl(videoId, 'hq'),
      fallbackThumbnailUrl: getYouTubeThumbnailUrl(videoId, 'mq'),
      embeddable: item.embeddable !== false,
    });
  }

  return result;
}

export function getAvailableProgrammeFilters(
  videos: readonly VerifiedYouTubeVideo[]
): ProgrammeFilterTab[] {
  const counts = new Map<TrustVideoProgramme, number>();
  for (const video of videos) {
    counts.set(video.programme, (counts.get(video.programme) ?? 0) + 1);
  }

  const hasVerifiedVideos = videos.length > 0;
  const tabs: ProgrammeFilterTab[] = [
    {
      key: 'all',
      label: 'All Programmes',
      count: videos.length,
    },
  ];

  for (const programmeKey of CORE_PROGRAMME_ORDER) {
    const count = counts.get(programmeKey) ?? 0;
    if (!hasVerifiedVideos || count > 0) {
      tabs.push({
        key: programmeKey,
        label: CORE_PROGRAMME_LABELS[programmeKey],
        count,
      });
    }
  }

  const otherCount = counts.get('other-verified') ?? 0;
  if (otherCount > 0) {
    tabs.push({
      key: 'other-verified',
      label: 'Other Official Programmes',
      count: otherCount,
    });
  }

  return tabs;
}

export function filterVerifiedVideos(
  videos: readonly VerifiedYouTubeVideo[],
  activeCategory: ProgrammeFilterKey
): VerifiedYouTubeVideo[] {
  if (activeCategory === 'all') {
    return [...videos];
  }
  return videos.filter((video) => video.programme === activeCategory);
}
