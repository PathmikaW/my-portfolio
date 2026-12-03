export interface BlogPost {
  /** Diary entry number, e.g. 3 for "Garden Diary #3" */
  entry: number;
  /** Part within the entry, e.g. 2 for "(2/3)"; omit for single-part entries */
  part?: number;
  totalParts?: number;
  title: string;
  /** 2-4 short bullet points, each under ~70 characters */
  highlights: string[];
  url: string;
  /** ISO date (YYYY-MM-DD) the post went live on Medium */
  date?: string;
  tags: string[];
  /** Cover image from Medium's CDN */
  cover?: string;
}

export interface BlogSeriesGoal {
  icon: 'code' | 'study' | 'farm';
  title: string;
  text: string;
}

export interface BlogSeries {
  id: string;
  name: string;
  emoji: string;
  status: 'ongoing' | 'coming-soon';
  /**
   * Diary-style series show "#N" labels and an "Up next #N" card. Set false for
   * standalone articles (Dev Journal); `entry` is then only used for ordering.
   */
  numbered?: boolean;
  tagline: string;
  /** Short intro paragraph under the tagline */
  description: string;
  /** Optional tiles shown under the description, e.g. the series' goals */
  goals?: BlogSeriesGoal[];
  /** Optional line after the goals */
  closing?: string;
  /** Teaser for the next entry; shown while the series is ongoing */
  upNext?: string;
  posts: BlogPost[];
}

export const MEDIUM_PROFILE_URL = 'https://medium.com/@pathmikaweerarathna';

/*
 * To publish a new post: append it to the series' `posts` array.
 * Order does not matter; the page sorts by entry and part (newest first).
 */
export const blogSeries: BlogSeries[] = [
  {
    id: 'garden-diary',
    name: 'Garden Diary',
    emoji: '🌱',
    status: 'ongoing',
    tagline: 'From 5 years in tech to my first home farm, from the first seed to the first harvest.',
    description: "I'm growing in three ways at once:",
    goals: [
      { icon: 'code', title: 'Tech career', text: 'Projects that keep building my skills' },
      { icon: 'study', title: "Master's degree", text: 'Continuing my MSc in Artificial Intelligence' },
      { icon: 'farm', title: 'Farming', text: "Something I've always wanted to try" },
    ],
    closing:
      "I'm a complete beginner in agriculture, so I'm sharing the whole journey from Sri Lanka's wet zone.",
    posts: [
      {
        entry: 1,
        part: 1,
        totalParts: 3,
        title: 'From 5 Years in Tech to My First Home Farm',
        highlights: [
          "Why I'm starting a home farm during my career break",
          'How my first day of research went',
          'Advice from my parents and in-laws',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-1-from-5-years-in-tech-to-my-first-home-farm-part-1-5a9fd5f80461',
        tags: ['Career Break', 'Learning in Public'],
      },
      {
        entry: 1,
        part: 2,
        totalParts: 3,
        title: 'Soil, Raised Beds, and Choosing My Crops',
        highlights: [
          'Testing soil pH with vinegar and baking soda',
          "Why raised beds matter in Sri Lanka's wet zone",
          'Choosing my first crops',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-1-soil-raised-beds-and-choosing-my-crops-part-2-5c6c98d3e494',
        tags: ['Soil Health'],
      },
      {
        entry: 1,
        part: 3,
        totalParts: 3,
        title: "Pests, Saving Water, and Where I'll Buy My Seeds",
        highlights: [
          'Natural pest control',
          'Cheap ways to save water',
          'Where to buy seeds near Gonapola',
          'Next step: my first seedling nursery',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-1-pests-saving-water-and-where-ill-buy-my-seeds-part-3-924a018b9c7d',
        tags: ['Organic Farming'],
      },
      {
        entry: 2,
        part: 1,
        totalParts: 3,
        title: 'Rain, Research, and Reading the Market',
        highlights: [
          'Rain kept me indoors, so Day 2 became a research day',
          'Picking seed varieties',
          'Checking real vegetable prices at Dambulla market',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-2-1-3-rain-research-and-reading-the-market-6e7c953df217',
        tags: ['Market Research'],
      },
      {
        entry: 2,
        part: 2,
        totalParts: 3,
        title: 'The Seed Shopping Trip',
        highlights: [
          'A visit to the Agrarian Service Centre',
          'A full seed-shopping trip to Horana',
          '13 crops for Rs. 9,640, with one item still missing',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-2-2-3-the-seed-shopping-trip-28fc840cc07a',
        tags: ['Seeds'],
      },
      {
        entry: 2,
        part: 3,
        totalParts: 3,
        title: "Building the Nursery Shelter, and What's Next",
        highlights: [
          'Built a nursery shade house with my father-in-law',
          'Stopped only when the mosquitoes won',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-2-3-3-building-the-nursery-shelter-and-whats-next-f87eda0bd648',
        date: '2026-09-25',
        tags: ['DIY', 'Nursery'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*XiwUlCLoH7lcrs1304ZDKA.jpeg',
      },
      {
        entry: 3,
        part: 1,
        totalParts: 2,
        title: 'Fixing the Roof, and a Few Things I Needed to Check First',
        highlights: [
          'Fixed a leaky nursery roof',
          'Checked whether I need fungicide (not yet)',
          'Learned the right time to sow seeds',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-3-1-2-fixing-the-roof-and-a-few-things-i-needed-to-check-first-51810a608f63',
        date: '2026-09-26',
        tags: ['Nursery'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*JgUXIumY01hd79sWjijAhQ.jpeg',
      },
      {
        entry: 3,
        part: 2,
        totalParts: 2,
        title: 'A Long Night, Four Crops, and Nearly 1,000 Seeds',
        highlights: [
          "A Master's lecture, then 2 hours of hand-sowing",
          'Nearly 1,000 seeds: 4 crops now in the nursery',
          'Tomato and capsicum are still waiting',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-3-2-2-a-long-night-four-crops-and-nearly-1-000-seeds-9b9a55516c1d',
        date: '2026-09-26',
        tags: ['Seed Starting'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*gGilrFbwNcRxiKjXhOtflw.jpeg',
      },
      {
        entry: 4,
        title: 'Skipping the Expensive Seeds, and a New Excavator Plan',
        highlights: [
          'Skipping the expensive seeds',
          'A new plan for the excavator',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-4-skipping-the-expensive-seeds-and-a-new-excavator-plan-db5577cdfdd6',
        date: '2026-09-27',
        tags: ['Seeds', 'Land Preparation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*B1dgnPi3Y4RAtvfJgLm12w.jpeg',
      },
      {
        entry: 5,
        part: 1,
        totalParts: 2,
        title: 'A Fallen Tray, a New Shade, and Waiting on the Excavator',
        highlights: [
          'A cat knocked over a seed tray',
          'Built a sun shade for the nursery',
          'The excavator finally confirmed its arrival',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-5-1-2-a-fallen-tray-a-new-shade-and-waiting-on-the-excavator-0d09bc5c3cae',
        date: '2026-10-01',
        tags: ['Nursery'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*WoLSIFVpZhQWFsea9rLnmQ.jpeg',
      },
      {
        entry: 5,
        part: 2,
        totalParts: 2,
        title: 'The Land Just Got Much Bigger',
        highlights: [
          'Plot twist: our back land is actually 1 acre',
          '7 hours of clearing, 90 perches done',
          'A smarter plan: fewer crops, more of each',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-5-2-2-the-land-just-got-much-bigger-4757d400db85',
        date: '2026-10-01',
        tags: ['Land Preparation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*WiIy5uIyApYnbFrpU2eU0w.jpeg',
      },
      {
        entry: 6,
        part: 1,
        totalParts: 2,
        title: 'Digging Into Diseases and Drip Lines',
        highlights: [
          'Researched diseases crop by crop',
          'Worked out an irrigation plan for an acre of land',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-6-1-2-digging-into-diseases-and-drip-lines-94868a7828dd',
        date: '2026-10-03',
        tags: ['Irrigation', 'Plant Health'],
      },
      {
        entry: 6,
        part: 2,
        totalParts: 2,
        title: 'What Two Farm Visits Taught Us',
        highlights: [
          'Visited a commercial chili farm with 13,000 planned plants',
          'Then a brinjal grower nearby',
          'Decided to scale back to half an acre, with cassava on the rest',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-6-2-2-what-two-farm-visits-taught-us-544a86c97a2c',
        date: '2026-10-03',
        tags: ['Farm Visits'],
      },
      {
        entry: 7,
        title: 'The Excavator Work Is Done, and So Are the ROI Predictions and Plan for the Worst',
        highlights: [
          'Ran the real numbers: ROI and a worst-case harvest',
          "Weighed what it means for my parents' time",
          'Scaled back: cloth fencing instead of insect nets, simpler irrigation',
          'Excavator work finished, land fully cleared',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-7-the-excavator-work-is-done-and-so-are-the-roi-predictions-and-plan-for-the-worst-b62609c00f47',
        date: '2026-10-04',
        tags: ['Planning', 'Land Preparation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*rQZ5NVvqNgT1a2ZJGY9zrQ.jpeg',
      },
      {
        entry: 8,
        title: 'Manure, Dolomite, and a Family Decision About Fencing',
        highlights: [
          'Stocked up on dolomite and chicken manure',
          'Cleared the last banana trees',
          'The first tiny seedlings are starting to show',
          'A chain-link fence for the land, a family decision years in the making',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-8-manure-dolomite-and-a-family-decision-about-fencing-7c4cd1f91eb1',
        date: '2026-10-05',
        tags: ['Soil Health', 'Family'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*KrWGLP_FScdB5XQppD3yjA.jpeg',
      },
      {
        entry: 9,
        part: 1,
        totalParts: 2,
        title: 'Dolomite Goes Down, and the Rain Has Other Plan',
        highlights: [
          'Dolomite spread across the land',
          'The rain had other plans for the tractor',
          'Tried (unsuccessfully) to pick up some anthurium plants',
          'Finally got proper shoes for farm work',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-9-1-2-dolomite-goes-down-and-the-rain-has-other-plan-7526cec30612',
        date: '2026-10-08',
        tags: ['Land Preparation', 'Soil Health'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*6bQsCnqtSV7UjVnHKUxLIw.jpeg',
      },
      {
        entry: 9,
        part: 2,
        totalParts: 2,
        title: 'Ploughing Begins, and the First Seedlings Break Through',
        highlights: [
          'Ploughing started today',
          'Hit a mechanical snag',
          'The nursery is finally showing real growth',
          'Tiny seedlings pushing through after days of waiting',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-9-2-2-ploughing-begins-and-the-first-seedlings-break-through-464dea7100d0',
        date: '2026-10-08',
        tags: ['Land Preparation', 'Nursery'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*OUje8IVB8FcxQTb7SGHq2Q.jpeg',
      },
      {
        entry: 10,
        part: 1,
        totalParts: 2,
        title: 'The Land Is Ploughed, and the Beds Have a Real Design',
        highlights: [
          'Plough work is done',
          'Locked in a bed design: 37 beds across two zones, plus a cassava zone',
          'First real seedling order: 1,500 chili and 500 brinjal plants',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-10-1-2-the-land-is-ploughed-and-the-beds-have-a-real-design-efe5da89b72d',
        date: '2026-10-09',
        tags: ['Land Preparation', 'Planning'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*vOQSrlllaTVa60k96XuLyA.jpeg',
      },
      {
        entry: 10,
        part: 2,
        totalParts: 2,
        title: 'Choosing Red Over Green, and the Cassava Sticks Arrive',
        highlights: [
          'Chose red fencing cloth over green, after some pest-control research',
          'The cassava sticks got delivered',
          'Mulch sheets are sorted',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-10-2-2-choosing-red-over-green-and-the-cassava-sticks-arrive-94dbbe364781',
        date: '2026-10-09',
        tags: ['Pest Control', 'Land Preparation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*_QPx5UvchORYLlTIVT5vSw.jpeg',
      },
      {
        entry: 11,
        part: 1,
        totalParts: 2,
        title: 'Cassava Beds Take Shape, and Zone A Gets Marked Out',
        highlights: [
          'Both fathers put in a full day on the cassava beds',
          'Zone A finally got its margins marked out with nylon thread',
          'Sprayed Captan on the nursery trays as a precaution',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-11-1-2-cassava-beds-take-shape-and-zone-a-gets-marked-out-000b1a143fbf',
        date: '2026-10-10',
        tags: ['Land Preparation', 'Family'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*eb2gnRDLzUg8wlaXjk9G5g.jpeg',
      },
      {
        entry: 11,
        part: 2,
        totalParts: 2,
        title: 'A Mulch Puncher, Some Anthuriums, and the First Irrigation Numbers',
        highlights: [
          'Picked up a mulch sheet puncher',
          'Finally got our anthurium order',
          'Worked out real numbers for the irrigation setup',
          'Planning is turning into buying now',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-11-2-2-a-mulch-puncher-some-anthuriums-and-the-first-irrigation-numbers-3ff626d031ab',
        date: '2026-10-10',
        tags: ['Irrigation', 'Planning'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*upyv6dg94WtfFeknt_dKNA.jpeg',
      },
      {
        entry: 12,
        part: 1,
        totalParts: 2,
        title: 'A Quiet Day, Then a Drain Line and a New Bed Count',
        highlights: [
          'A quiet rest day, then a long one',
          'Drain lines dug, and Zone A remarked to fit more beds',
          'Bought drip tape',
          'Rain cut the day short',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-12-1-2-a-quiet-day-then-a-drain-line-and-a-new-bed-count-32364ca07412',
        date: '2026-10-12',
        tags: ['Land Preparation', 'Irrigation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*rduRPbDG-0YuXy44cwbqQQ.jpeg',
      },
      {
        entry: 12,
        part: 2,
        totalParts: 2,
        title: 'Mapping Out Exactly How Many Plants We Need',
        highlights: [
          'Worked out exactly how many chili and brinjal plants we need, bed by bed',
          'Ran worst-case, normal, and best-case income estimates',
          'Keeping those numbers to myself for now',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-12-2-2-mapping-out-exactly-how-many-plants-we-need-b4d4725270bb',
        date: '2026-10-12',
        tags: ['Planning'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*DQKwNSHgnjgBCIiydsxFQA.png',
      },
      {
        entry: 13,
        title: 'Posts Go Into Zone A, and the Design Gets Refined Again',
        highlights: [
          'Posts went into Zone A, marked out at 10-foot gaps',
          'Sowed 415 more chili seeds',
          'Measured Zone B and refined the farm design again with real measurements',
          'Rain shut things down for the day',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-13-posts-go-into-zone-a-and-the-design-gets-refined-again-cb662e15b49c',
        date: '2026-10-13',
        tags: ['Land Preparation', 'Seed Starting'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*MMaBnqqi_4pqWOpxxdcqtQ.jpeg',
      },
      {
        entry: 14,
        part: 1,
        totalParts: 2,
        title: 'Bamboo for Zone B, a 3-Degree Correction, and a Call to the Coconut Board',
        highlights: [
          "Marked Zone B's margins",
          'Caught a 3-degree rotation in the bed layout and fixed the design',
          'Started digging coconut tree holes',
          'Learned how to request coconut plants from the government',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-14-bamboo-for-zone-b-a-3-degree-correction-and-a-call-to-the-coconut-board-d2849a713fc9',
        date: '2026-10-15',
        tags: ['Land Preparation', 'Coconut Farming'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*U2Q17x7q-9xX0URZVId6Pg.jpeg',
      },
      {
        entry: 14,
        part: 2,
        totalParts: 2,
        title: 'Twenty More Coconut Holes, Then the Rain Wins Again',
        highlights: [
          'Twenty more coconut holes dug before the rain shut things down again',
          'About 30 holes left, with drain lines and beds still ahead',
          'Our helper has gone home until the weather turns',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-14-2-2-twenty-more-coconut-holes-then-the-rain-wins-again-9b8102790354',
        date: '2026-10-15',
        tags: ['Coconut Farming', 'Land Preparation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*6050oe7bt6Oexg1IosaHBQ.jpeg',
      },
      {
        entry: 15,
        part: 1,
        totalParts: 2,
        title: "Zone B's Drain Lines Begin, and We Count 56 Coconut Holes",
        highlights: [
          "Started digging Zone B's drain lines",
          'Counted 56 coconut tree holes still needed',
          "A small nursery setback: some seeds haven't sprouted yet",
          'Replacement plants are already on order',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-15-1-2-zone-bs-drain-lines-begin-and-we-count-56-coconut-holes-16343871f4b0',
        date: '2026-10-17',
        tags: ['Land Preparation', 'Coconut Farming'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*983hF7e6LIKqLAT_7FJHeA.jpeg',
      },
      {
        entry: 15,
        part: 2,
        totalParts: 2,
        title: 'A Layer of Coconut Husk, and Eighteen Holes Left to Dig',
        highlights: [
          'Learned why coconut husks go into planting holes',
          'Dug 13 more holes alongside my wife',
          'Down to the last 18 holes',
          'Cassava planting starts next',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-15-2-2-a-layer-of-coconut-husk-and-eighteen-holes-left-to-dig-83127f4c6dc9',
        date: '2026-10-17',
        tags: ['Coconut Farming', 'Family'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*EKLsW3-H3pTQamtP1PrXKA.jpeg',
      },
      {
        entry: 16,
        title: 'The Whole Family Plants Cassava, Bed by Bed',
        highlights: [
          'The whole family turned out to help',
          'Planted cassava stem cuttings across two and a half beds',
          'Dug more coconut holes',
          'Planning to bring in more hired help when needed',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-16-the-whole-family-plants-cassava-bed-by-bed-576c61f58853',
        date: '2026-10-18',
        tags: ['Planting', 'Family'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*sBYnEKrke3vsfuWnwcp4YQ.jpeg',
      },
      {
        entry: 17,
        title: 'Approvals, Irrigation Gear, and Twenty-One Beds in Zone A',
        highlights: [
          'Filed our coconut plant request and got it approved',
          'Brought home irrigation pipes, fittings, and a 1000L tank',
          'Took a forced rest day, then got 21 beds ready in Zone A',
          'Cassava cuttings arrive next',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-17-approvals-irrigation-gear-and-twenty-one-beds-in-zone-a-68a2de9518e6',
        date: '2026-10-21',
        tags: ['Irrigation', 'Land Preparation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*HmzT7knYfTgGGIgMqtEoqQ.jpeg',
      },
      {
        entry: 18,
        title: 'Rain Loses a Day, Then Zone C Gets Its Cassava',
        highlights: [
          'Lost a day to rain while waiting on cassava cuttings',
          "Finished planting all of Zone C's cassava in one afternoon",
          'Now chasing down fencing mesh for the next step',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-18-rain-loses-a-day-then-zone-c-gets-its-cassava-5518c3706c72',
        date: '2026-10-24',
        tags: ['Planting'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*Hu2GIWDxVW-rDP1e5e7UBg.jpeg',
      },
      {
        entry: 19,
        title: 'Rain, Mesh Rolls, and the First Line of Clothing Fence',
        highlights: [
          'A rain-slowed stretch gave way to real progress',
          'Bought 16 rolls of green mesh',
          'Spotted the first cassava leaves coming up in Zone C',
          'Pulled the first line of clothing fence around Zones A and B',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-19-rain-mesh-rolls-and-the-first-line-of-clothing-fence-b68955bd3261',
        date: '2026-10-29',
        tags: ['Land Preparation', 'Planting'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*6Ho-_tUtIBnEAO7WBZTDsg.jpeg',
      },
      {
        entry: 20,
        title: "Zone A's Beds Are Done, and the Design Gets a Full Rework",
        highlights: [
          "All 29 of Zone A's beds are done",
          'Zone B is underway',
          "Reworked the full farm and irrigation design into version 5 to match what's on the ground",
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-20-zone-as-beds-are-done-and-the-design-gets-a-full-rework-0646b6b336cd',
        date: '2026-10-30',
        tags: ['Land Preparation', 'Planning'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*5HPasPsmvqg6PDCE-7xBjQ.jpeg',
      },
      {
        entry: 21,
        title: 'Mulch Goes Down, and the Chilli Order Grows to 2,000',
        highlights: [
          'Covered the first 10 beds with mulch and drip tape',
          "Kept pushing through Zone A and Zone B's bed prep",
          'Grew the plant order to 2,000 chilli, 500 brinjal, and 50 Kochchi plants',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-21-mulch-goes-down-and-the-chilli-order-grows-to-2-000-c6269df3815a',
        date: '2026-11-01',
        tags: ['Land Preparation', 'Irrigation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*rQAmMwm93DdDzyDWJrIkMQ.jpeg',
      },
      {
        entry: 22,
        part: 1,
        totalParts: 2,
        title: "Zone A's Drip Tape Is Down, and 3,000 Plants Arrive",
        highlights: [
          'Zone A is fully covered with drip tape and mulch',
          'Our full plant order (3,000 pots) arrived',
          'Stocked up on 40 more bags of chicken manure for Zone B',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-22-1-2-zone-as-drip-tape-is-down-and-3-000-plants-arrive-bdaf5fe25c74',
        date: '2026-11-07',
        tags: ['Irrigation', 'Soil Health'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*ZUG29wOEwr3eT4Ph0iLZRQ.jpeg',
      },
      {
        entry: 22,
        part: 2,
        totalParts: 2,
        title: 'A Planting Date Is Set, and the Irrigation Design Gets an Update',
        highlights: [
          'Fixed the water tank valve and strengthened the fence',
          'Took a forced rest day',
          'Settled on November 12th to start planting',
          'Updated the full irrigation design',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-22-2-2-a-planting-date-is-set-and-the-irrigation-design-gets-an-update-379a4cf10661',
        date: '2026-11-07',
        tags: ['Irrigation', 'Planning'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*Vf6XmHJHhxD5IpqFS1HFpA.jpeg',
      },
      {
        entry: 23,
        part: 1,
        totalParts: 2,
        title: 'The Control Head Goes Together, and Water Reaches Both Zones',
        highlights: [
          'Built and mounted the irrigation control head',
          'Ran pipe lines across Zone A and Zone B',
          'VA1, VA2 and Zone B each have their own valve',
          'One connection left: linking the drip tapes',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-23-1-2-the-control-head-goes-together-and-water-reaches-both-zones-6aeb708a19b9',
        date: '2026-11-10',
        tags: ['Irrigation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*mOAGNpE5PDdKtkhQj0NK_w.jpeg',
      },
      {
        entry: 23,
        part: 2,
        totalParts: 2,
        title: 'Testing the System, and Chasing Down a Few Leaks',
        highlights: [
          'Tested the full irrigation setup, Venturi included, and it worked',
          'Found and fixed a small leak',
          'The 1-inch alkathene pipe was not gripping the grommets as tightly as expected',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-23-2-2-testing-the-system-and-chasing-down-a-few-leaks-f47d9223760b',
        date: '2026-11-10',
        tags: ['Irrigation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*USXAf1rjIAp1IcLaA6qqNg.jpeg',
      },
      {
        entry: 24,
        part: 1,
        totalParts: 2,
        title: 'Grommets, Rain, and the First Chili Plants Go In',
        highlights: [
          'Finished the irrigation fittings',
          'The whole family came together to plant our first chili and brinjal crops',
          'Around 830 chili plants and 20 brinjal plants in the ground by the end of the day',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-24-1-2-grommets-rain-and-the-first-chili-plants-go-in-3cf65931f5e5',
        date: '2026-11-14',
        tags: ['Planting', 'Irrigation', 'Family'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*jGuFEDfb2ptm_3CoLAgJJQ.jpeg',
      },
      {
        entry: 24,
        part: 2,
        totalParts: 2,
        title: 'Zone VA2 Is Fully Planted',
        highlights: [
          'Finished the last chili holes',
          "Fitted VA1's drip tapes",
          'Closed out our first complete planting zone',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-24-2-2-zone-va2-is-fully-planted-89a97f8dbab2',
        date: '2026-11-14',
        tags: ['Planting', 'Irrigation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*HIgaK8EvjIFjtV110BtXzQ.jpeg',
      },
      {
        entry: 25,
        title: 'Six Pairs of Hands, and Almost All the Chili Plants Go In',
        highlights: [
          'All six of us worked together today',
          'Nearly finished our chili planting and completed all 50 Kochchi plants',
          'Now at almost 2,000 chili plants, 51 Kochchi, and 20 brinjal in the ground',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-25-six-pairs-of-hands-and-almost-all-the-chili-plants-go-in-1972bbf85035',
        date: '2026-11-14',
        tags: ['Planting', 'Family'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*jr7SKiWGz6iOkmyRIfQ1FA.jpeg',
      },
      {
        entry: 26,
        title: 'Rain, Drain Lines, and 210 Brinjal Plants in Zone B',
        highlights: [
          'Fixed a drip tape leak and pushed through a bit of rain',
          'The whole family planted around 210 brinjal plants in Zone B',
          'Still need to track down more mulch for the last few beds',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-26-rain-drain-lines-and-210-brinjal-plants-in-zone-b-20f49b5c613a',
        date: '2026-11-15',
        tags: ['Planting', 'Irrigation', 'Family'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*EFBHuSUYZXY1BbuQcmuvtw.jpeg',
      },
      {
        entry: 27,
        title: '65 Coconut Plants Arrive, and the Fence Gets Its Final Line',
        highlights: [
          'Picked up more mulch and fencing cloth',
          "Finished Zone A's fence",
          'Received 65 coconut plants from the government',
          'Planting day is set for Friday, November 20th',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-27-65-coconut-plants-arrive-and-the-fence-gets-its-final-line-f06ee7d6b0b5',
        date: '2026-11-18',
        tags: ['Coconut Farming', 'DIY', 'Planning'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*J2WyyiM47ZZHDIC0KO4_TA.jpeg',
      },
      {
        entry: 28,
        part: 1,
        totalParts: 2,
        title: "Zone B's Last Brinjal Goes In, and Coconut Planting Begins",
        highlights: [
          'Zone B is fully planted, closed out with nearly 40 more brinjal plants',
          'Started planting our coconut trees across the farm',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-28-1-2-zone-bs-last-brinjal-goes-in-and-coconut-planting-begins-17568b135659',
        date: '2026-11-21',
        tags: ['Planting', 'Coconut Farming'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*HDGq6BscT7KlarTt91LO4g.jpeg',
      },
      {
        entry: 28,
        part: 2,
        totalParts: 2,
        title: 'Mesh, Sewing Thread, and Replacing Faded Plants',
        highlights: [
          'Brought in help for the iron mesh fence',
          "Finished prepping Zone A's last beds",
          'Started sewing the cloth joins',
          'Went bed by bed replacing faded chili plants',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-28-2-2-mesh-sewing-thread-and-replacing-faded-plants-4e077d031153',
        date: '2026-11-21',
        tags: ['DIY', 'Plant Health'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*9zdQoPdnf_gMt_v9HpBs0A.jpeg',
      },
      {
        entry: 29,
        part: 1,
        totalParts: 2,
        title: "Zone B's Last Beds Get Planted",
        highlights: [
          'Sprayed plant starter across Zone A',
          'Fixed a broken puncher with a wooden stick',
          'Finished planting all of Zone B',
          'Only a few beds left before both zones are complete',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-29-1-2-zone-bs-last-beds-get-planted-55cf172bcb9e',
        date: '2026-11-27',
        tags: ['Planting', 'Plant Health'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*QmMvcEyb0xyeQVMIt8GLHQ.jpeg',
      },
      {
        entry: 29,
        part: 2,
        totalParts: 2,
        title: 'Every Bed in Both Zones Is Finally Planted',
        highlights: [
          'Milestone reached: every bed in Zone A and Zone B is fully planted',
          'Took a step back for a few days for my studies',
          'The green mesh fence work carried on without me',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-29-2-2-every-bed-in-both-zones-is-finally-planted-4b3f2c62adec',
        date: '2026-11-27',
        tags: ['Planting', 'DIY'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*SUSpJ8uNxFMzum3DDuVHEg.jpeg',
      },
      {
        entry: 30,
        title: 'Zone B Gets Its Feed, and a Plan for Sturdier Doors',
        highlights: [
          "Finished feeding both zones with Albert's solution",
          'Sealed up drip tape leaks with new O-rings',
          'Settled on a sturdier wooden design for the zone doors',
          'Juggled MSc lectures and signing on a new job offer',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/garden-diary-30-zone-b-gets-its-feed-and-a-plan-for-sturdier-doors-0f21edc36a79',
        date: '2026-12-03',
        tags: ['Plant Health', 'Irrigation'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*Fr4Ci-F-bEWeNZNzRsmERQ.jpeg',
      },
    ],
  },
  {
    id: 'dev-journal',
    name: 'Dev Journal',
    emoji: '💻',
    status: 'ongoing',
    numbered: false,
    tagline: 'Notes on what I build and learn as a software engineer.',
    description:
      'Personal projects, engineering deep dives, and lessons from my MSc in Artificial Intelligence, written up as I go.',
    posts: [
      {
        entry: 1,
        title: "Backpressure Doesn't Stop at the Socket",
        highlights: [
          'Server: keep only the latest value when Binance outpaces the broadcast',
          'Network: skip updates, then disconnect phones on weak connections',
          'Phone: apply one update per frame to protect the JS thread',
          'Screen: pausing hidden tabs took the app from 15-19 FPS back to 60 FPS',
        ],
        url: 'https://medium.com/@pathmikaweerarathna/backpressure-doesnt-stop-at-the-socket-8978e1e8c879',
        date: '2026-10-16',
        tags: ['React Native', 'Node.js', 'WebSockets', 'Performance'],
        cover: 'https://cdn-images-1.medium.com/max/1024/1*rbvVFQ8HitfTLTs6VMXNuw.png',
      },
    ],
  },
];
