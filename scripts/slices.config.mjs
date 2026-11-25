/**
 * Slice map for raw full-page screenshots.
 *
 * Put the original export in /raw, add an entry here, then run:  npm run slice
 * Output lands in src/content/work/<slug>/ next to that project's index.md.
 *
 *  - cover:  region used for the work-card thumbnail (cropped to 1440x1035)
 *  - slices: [name, yStart, yEnd] in source pixels. Cut on blank bands between sections.
 *  - full:   extra screenshots exported whole (e.g. a single app screen)
 */
export default [
  {
    slug: 'candlecraft',
    source: 'CandleCraft — Landing.png',
    cover: { y: 0, h: 1000, position: 'top' },
    slices: [
      ['01-hero', 0, 1000],
      ['02-problem', 1000, 1808],
      ['03-loop', 1808, 2808],
      ['04-chart', 2808, 3784],
      ['05-features', 3784, 4984],
      ['06-curriculum', 4984, 6064],
      ['07-setups', 6064, 7184],
      ['08-league', 7184, 7868],
      ['09-slides', 7868, 8668],
      ['10-pricing', 8668, 9716],
      ['11-faq', 9716, 10544],
      ['12-cta', 10544, 11516],
    ],
    full: [['game-mode', 'Game Mode · Rush.png']],
  },
  {
    slug: 'mocraw',
    source: 'mocraw — Landing (Desktop 1440).png',
    cover: { y: 0, h: 1592, position: 'top' },
    slices: [
      ['01-hero', 0, 1792],
      ['02-services', 1792, 2704],
      ['03-features', 2704, 4288],
      ['04-how', 4288, 5320],
      ['05-proof', 5320, 6120],
      ['06-pricing', 6120, 7264],
      ['07-cta', 7264, 8455],
    ],
  },
  {
    slug: 'nodara',
    source: 'nodara — Landing (Desktop 1440).png',
    cover: { y: 0, h: 1036, position: 'top' },
    slices: [
      ['01-hero', 0, 1036],
      ['02-problem', 1036, 1536],
      ['03-platform', 1536, 2760],
      ['04-integrations', 2760, 3312],
      ['05-pricing', 3312, 4396],
      ['06-cta', 4396, 5895],
    ],
  },
  {
    slug: 'openstudio',
    source: 'OpenStudio — Landing (Desktop 1440).png',
    cover: { y: 0, h: 1456, position: 'top' },
    slices: [
      ['01-hero', 0, 1456],
      ['02-features', 1456, 2760],
      ['03-handoff', 2760, 3624],
      ['04-process', 3624, 4572],
      ['05-workflow', 4572, 6640],
      ['06-pricing', 6640, 7620],
      ['07-faq', 7620, 8304],
      ['08-cta', 8304, 9664],
    ],
  },
  {
    slug: 'vela',
    source: 'vela — Landing page (desktop).png',
    cover: { y: 0, h: 1944, position: 'top' },
    slices: [
      ['01-hero', 0, 1944],
      ['02-story', 1944, 3600],
      ['03-statement', 3600, 4608],
      ['04-modes', 4608, 6392],
      ['05-product', 6392, 8520],
      ['06-cta', 8520, 10400],
    ],
  },
];
