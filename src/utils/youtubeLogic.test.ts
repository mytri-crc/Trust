import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractYouTubeVideoId,
  filterVerifiedVideos,
  getAvailableProgrammeFilters,
  getVerifiedYouTubeVideos,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  type OfficialYouTubeVideoInput,
} from './youtubeLogic';
import { OFFICIAL_YOUTUBE_CHANNEL, OFFICIAL_YOUTUBE_VIDEOS_RAW } from '../data/youtubeCatalog';

test('OFFICIAL_YOUTUBE_VIDEOS_RAW holds the 11 verified unique official YouTube videos intact', () => {
  assert.equal(
    OFFICIAL_YOUTUBE_CHANNEL.channelUrl,
    'https://www.youtube.com/@EdwardShamprasad'
  );
  assert.equal(OFFICIAL_YOUTUBE_VIDEOS_RAW.length, 11);
  const verified = getVerifiedYouTubeVideos(OFFICIAL_YOUTUBE_VIDEOS_RAW);
  assert.equal(verified.length, 11);

  for (const item of verified) {
    assert.ok(item.originalUrl.startsWith('https://www.youtube.com/watch?v='));
    assert.equal(item.embedUrl, `https://www.youtube.com/embed/${item.videoId}`);
    assert.equal(item.embeddable, true);
    assert.ok(item.title.length > 0);
  }
  assert.equal(filterVerifiedVideos(verified, 'rabbi').length, 3);
  assert.equal(filterVerifiedVideos(verified, 'divya-ashirvada').length, 6);
  assert.equal(filterVerifiedVideos(verified, 'other-verified').length, 2);
});

test('extractYouTubeVideoId parses standard, short, embed, live, and shorts URLs and rejects invalid URLs', () => {
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'dQw4w9WgXcQ'
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=42s&list=PL123'),
    'dQw4w9WgXcQ'
  );
  assert.equal(
    extractYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ?si=abc123'),
    'dQw4w9WgXcQ'
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ'),
    'dQw4w9WgXcQ'
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/shorts/dQw4w9WgXcQ'),
    'dQw4w9WgXcQ'
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/live/dQw4w9WgXcQ'),
    'dQw4w9WgXcQ'
  );

  assert.equal(extractYouTubeVideoId(''), null);
  assert.equal(extractYouTubeVideoId('https://vimeo.com/123456'), null);
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=short'), null);
});

test('getYouTubeThumbnailUrl and getYouTubeEmbedUrl generate safe thumbnail and standard YouTube embed URLs', () => {
  assert.equal(
    getYouTubeThumbnailUrl('AbCdEf12345', 'hq'),
    'https://i.ytimg.com/vi/AbCdEf12345/hqdefault.jpg'
  );
  assert.equal(
    getYouTubeThumbnailUrl('AbCdEf12345', 'mq'),
    'https://i.ytimg.com/vi/AbCdEf12345/mqdefault.jpg'
  );
  assert.equal(
    getYouTubeEmbedUrl('AbCdEf12345'),
    'https://www.youtube.com/embed/AbCdEf12345'
  );
});

test('getVerifiedYouTubeVideos accepts only verified videos with titles, removes duplicates, and keeps original URLs intact', () => {
  const sampleInputs: OfficialYouTubeVideoInput[] = [
    {
      id: 'v1',
      title: 'RABBI — Verified Official Episode',
      programme: 'rabbi',
      originalUrl: 'https://www.youtube.com/watch?v=AbCdEf12345&t=15s',
      verified: true,
    },
    {
      id: 'v1-dup-short-link',
      title: 'RABBI Duplicate Link',
      programme: 'rabbi',
      originalUrl: 'https://youtu.be/AbCdEf12345?si=shared',
      verified: true,
    },
    {
      id: 'v2-unverified',
      title: 'Unverified Entry',
      programme: 'divya-ashirvada',
      originalUrl: 'https://www.youtube.com/watch?v=XyZ12345678',
      verified: false,
    },
    {
      id: 'v3-blank-title',
      title: '   ',
      programme: 'vijayavantharu',
      originalUrl: 'https://www.youtube.com/watch?v=LmNoPq98765',
      verified: true,
    },
    {
      id: 'v4-other-no-label',
      title: 'Missing Custom Label',
      programme: 'other-verified',
      originalUrl: 'https://www.youtube.com/watch?v=QrStUv11223',
      verified: true,
    },
    {
      id: 'v5-telefilm',
      title: 'Eradu Savira Varshagala Hinde',
      programme: 'eradu-savira-varshagala-hinde',
      originalUrl: 'https://youtu.be/MnOpQr54321?si=keepme',
      verified: true,
      embeddable: false,
    },
  ];

  const verified = getVerifiedYouTubeVideos(sampleInputs);
  assert.equal(verified.length, 2);

  assert.equal(verified[0].id, 'v1');
  assert.equal(verified[0].videoId, 'AbCdEf12345');
  assert.equal(verified[0].embeddable, true);
  assert.equal(
    verified[0].originalUrl,
    'https://www.youtube.com/watch?v=AbCdEf12345&t=15s'
  );
  assert.equal(verified[0].programmeLabel, 'RABBI');

  assert.equal(verified[1].id, 'v5-telefilm');
  assert.equal(verified[1].originalUrl, 'https://youtu.be/MnOpQr54321?si=keepme');
  assert.equal(verified[1].programmeLabel, 'Eradu Savira Varshagala Hinde');
  assert.equal(verified[1].embeddable, false);
});

test('getAvailableProgrammeFilters returns only populated categories when verified videos exist, and all core tabs when empty', () => {
  const emptyTabs = getAvailableProgrammeFilters([]);
  assert.deepEqual(
    emptyTabs.map((t) => t.label),
    [
      'All Programmes',
      'RABBI',
      'Divya Ashirvada',
      'Eradu Savira Varshagala Hinde',
      'Vijayavantharu',
    ]
  );

  const withoutOther = getVerifiedYouTubeVideos([
    {
      id: 'rabbi-1',
      title: 'Rabbi Tele-Serial',
      programme: 'rabbi',
      originalUrl: 'https://www.youtube.com/watch?v=AbCdEf12345',
      verified: true,
    },
  ]);

  const rabbiOnlyTabs = getAvailableProgrammeFilters(withoutOther);
  assert.deepEqual(
    rabbiOnlyTabs.map((t) => t.label),
    ['All Programmes', 'RABBI']
  );

  const withOther = getVerifiedYouTubeVideos([
    {
      id: 'rabbi-1',
      title: 'Rabbi Tele-Serial',
      programme: 'rabbi',
      originalUrl: 'https://www.youtube.com/watch?v=AbCdEf12345',
      verified: true,
    },
    {
      id: 'other-1',
      title: 'Special Convention Address',
      programme: 'other-verified',
      customProgrammeLabel: 'Churches Outreach Recording',
      originalUrl: 'https://www.youtube.com/watch?v=MnOpQr54321',
      verified: true,
    },
  ]);

  const expandedTabs = getAvailableProgrammeFilters(withOther);
  assert.equal(expandedTabs[expandedTabs.length - 1].key, 'other-verified');
  assert.equal(expandedTabs[expandedTabs.length - 1].count, 1);

  assert.equal(filterVerifiedVideos(withOther, 'all').length, 2);
  assert.equal(filterVerifiedVideos(withOther, 'rabbi').length, 1);
  assert.equal(filterVerifiedVideos(withOther, 'other-verified').length, 1);
  assert.equal(filterVerifiedVideos(withOther, 'vijayavantharu').length, 0);
});
