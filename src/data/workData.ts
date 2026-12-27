/** Which Work section a video sits in. */
export type VideoCategory = 'commercial' | 'story'

export type VideoItem = {
  videoId: string
  title: string
  note: string
  ratio: string
  thumbnail?: string
  /** 'commercial' for brand and spec ads, 'story' for short films and personal stories. */
  category: VideoCategory
}

/**
 * The two video sections on both Work pages, in display order. Each video's
 * `category` decides which section it appears in; order inside a section
 * follows the order of the list below.
 */
export const workSections: {
  key: VideoCategory
  slug: string
  label: string
  line: string
  /**
   * 'slider': all of the section's 9:16 reels (main list, then extras) sit in
   * one "Reels" slider, which keeps the page short. 'grid': the reels sit in
   * the reel grid and any extras get their own "More reels" slider.
   */
  reels: 'slider' | 'grid'
}[] = [
  {
    key: 'commercial',
    slug: 'commercials',
    label: 'Commercials',
    line: 'Brand films and ads, for clients and on spec.',
    reels: 'slider',
  },
  {
    key: 'story',
    slug: 'short-stories',
    label: 'Short Stories',
    line: 'Stories I wrote and directed because I wanted to see them exist.',
    reels: 'grid',
  },
]

export type GallerySlide = {
  type: 'image' | 'video'
  src?: string
  videoId?: string
  ratio?: string
}

export type ImageItem = {
  src: string | null
  title: string
  note: string
  ratio: string
  gallery?: (string | GallerySlide)[]
  hasVideo?: boolean
}

/**
 * 11 concept posters collection for the first 9:16 image gallery tile.
 */
export const posterImages: string[] = [
  '/assets/posters/1.jpeg',
  '/assets/posters/2.jpeg',
  '/assets/posters/3.jpeg',
  '/assets/posters/4.jpg',
  '/assets/posters/5.jpg',
  '/assets/posters/6.jpg',
  '/assets/posters/7.jpg',
  '/assets/posters/8.jpeg',
  '/assets/posters/9.jpg',
  '/assets/posters/10.jpg',
  '/assets/posters/11.jpg',
]

/**
 * 10 brand concept campaign images for the Do Chamach gallery tile.
 */
export const dochamachImages: string[] = [
  '/assets/dochamach/1.jpg',
  '/assets/dochamach/2.jpg',
  '/assets/dochamach/3.jpg',
  '/assets/dochamach/4.jpg',
  '/assets/dochamach/5.jpg',
  '/assets/dochamach/6.jpg',
  '/assets/dochamach/7.jpg',
  '/assets/dochamach/8.jpg',
  '/assets/dochamach/9.jpg',
  '/assets/dochamach/10.jpg',
]

/**
 * 6 slides (5 images + 1 video) mixed campaign gallery for Fomin tile.
 */
export const fominSlides: GallerySlide[] = [
  { type: 'image', src: '/assets/fomin/1.jpg' },
  { type: 'image', src: '/assets/fomin/2.jpg' },
  { type: 'image', src: '/assets/fomin/3.jpg' },
  { type: 'image', src: '/assets/fomin/4.jpg' },
  { type: 'image', src: '/assets/fomin/5.jpg' },
  { type: 'video', videoId: 'KKFiURDwEiY', ratio: '9/16' },
]

/**
 * 12 food brand social & menu design images for the Doner Almani gallery tile.
 */
export const doneralmaniImages: string[] = [
  '/assets/doneralmani/4.jpeg',
  '/assets/doneralmani/2.jpeg',
  '/assets/doneralmani/3.jpeg',
  '/assets/doneralmani/1.jpeg',
  '/assets/doneralmani/5.jpeg',
  '/assets/doneralmani/6.jpeg',
  '/assets/doneralmani/7.jpg',
  '/assets/doneralmani/8.jpeg',
  '/assets/doneralmani/9.jpg',
  '/assets/doneralmani/10.jpg',
  '/assets/doneralmani/11.jpeg',
  '/assets/doneralmani/12.jpg',
]

/**
 * 4 real estate property visual images for the Anatomy of a Home gallery tile.
 */
export const anatomyImages: string[] = [
  '/assets/anatomy/1.jpg',
  '/assets/anatomy/2.jpg',
  '/assets/anatomy/3.jpg',
  '/assets/anatomy/4.jpg',
]

/**
 * 11 spec campaign images for the e.l.f. Beauty gallery tile.
 */
export const elfImages: string[] = [
  '/assets/elf/1.jpg',
  '/assets/elf/4.jpg',
  '/assets/elf/6.jpg',
  '/assets/elf/7.jpg',
  '/assets/elf/5.jpg',
  '/assets/elf/2.jpg',
  '/assets/elf/8.jpg',
  '/assets/elf/9.jpg',
  '/assets/elf/10.jpg',
  '/assets/elf/11.jpg',
  '/assets/elf/3.jpg',
]

/**
 * Shared images collection — 6 items accessible via Video/Images toggle on both Work pages.
 */
export const sharedImages: ImageItem[] = [
  {
    src: posterImages[0],
    title: 'Poster Series',
    note: 'Concept Posters, 11 Frames',
    ratio: '9/16',
    gallery: posterImages,
  },
  {
    src: '/assets/fomin/1.jpg',
    title: 'Fomin',
    note: 'Cooling Comfort, Product Campaign',
    ratio: '4/5',
    gallery: fominSlides,
    hasVideo: true,
  },
  {
    src: anatomyImages[1],
    title: 'Anatomy of a Home',
    note: 'Real Estate, Property Visuals',
    ratio: '16/9',
    gallery: anatomyImages,
  },
  {
    src: '/assets/elf/3.jpg',
    title: 'Nothing to Fix',
    note: 'e.l.f. Beauty, Spec Campaign',
    ratio: '9/16',
    gallery: elfImages,
  },
  {
    src: dochamachImages[0],
    title: 'Do Chamach',
    note: 'Igloo Ice Cream, Brand Concept Campaign',
    ratio: '4/5',
    gallery: dochamachImages,
  },
  {
    src: doneralmaniImages[0],
    title: 'Doner Almani',
    note: 'Food Brand, Social & Ad Creatives',
    ratio: '4/5',
    gallery: doneralmaniImages,
  },
]

/**
 * Main Work video collection — 11 videos for /work (Page 1).
 */
export const mainWorkVideos: VideoItem[] = [
  {
    videoId: 'OGmYTN0-q6U',
    title: 'Dressed for Doing Nothing',
    note: 'Utopia Brands, Bathrobe, Amazon Listing Film',
    ratio: '16/9',
    thumbnail: '/thumbs/utopia-bathrobe.jpg',
    category: 'commercial',
  },
  {
    videoId: 's2u_Iw9g_a0',
    title: 'Throw Everything at It',
    note: 'Utopia Brands, Bamboo Mattress Protector, Amazon Sponsored Ad',
    ratio: '16/9',
    thumbnail: '/thumbs/utopia-bamboo-mattress-protector.jpg',
    category: 'commercial',
  },
  {
    videoId: 'V17p-69EF04',
    title: 'Everything Waits for 11.11',
    note: 'Daraz, 11.11 Sale, Spec Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/V17p-69EF04/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: '0RMtduDUdOE',
    title: 'Where the Long Day Ends',
    note: 'Utopia Brands, Quilted Mattress, Amazon Sponsored Ad',
    ratio: '16/9',
    thumbnail: '/thumbs/utopia-quilted-mattress.jpg',
    category: 'commercial',
  },
  {
    videoId: '_P1JNmNTNK0',
    title: 'Winners Lose More',
    note: 'Personal Concept, Short Film',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/_P1JNmNTNK0/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: 'KLBiubarXFY',
    title: 'A Carnival Film',
    note: 'Personal Concept, Short Film',
    ratio: '9/16',
    thumbnail: 'https://img.youtube.com/vi/KLBiubarXFY/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: 'CPWcV20fmPk',
    title: 'The Sofa Only Sleeps One',
    note: 'Saypets, Orthopedic Dog Bed, Product Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/saypets-orthopedic-dog-bed.jpg',
    category: 'commercial',
  },
  {
    videoId: '2tp0lRnldCg',
    title: 'The Old Mattress Gets to Stay',
    note: 'Utopia Brands, 7-Zone Mattress Topper, Product Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/utopia-7-zone-mattress-topper.jpg',
    category: 'commercial',
  },
  {
    videoId: '52Dcns0JX9k',
    title: 'A Meta Ad',
    note: 'OpenArt AI, Meta Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/openart-meta-ad.jpg',
    category: 'commercial',
  },
  {
    videoId: 'xJFqm9V3RcY',
    title: 'A Launch Hype Reel',
    note: 'UK Brand Website, Launch Hype Reel',
    ratio: '9/16',
    thumbnail: '/thumbs/uk-launch-hype.jpg',
    category: 'commercial',
  },
  {
    videoId: '2c0kI6zEkhg',
    title: 'An Outdoor Pillows Ad',
    note: 'Utopia Brands, Outdoor Pillows, AI UGC Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/outdoor-pillows.jpg',
    category: 'commercial',
  },
  {
    videoId: 'Wey3SNyUJJw',
    title: 'Christmas Starts at Bedtime',
    note: 'Utopia Brands, Bed Pillow, TikTok UGC Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/utopia-christmas-pillow.jpg',
    category: 'commercial',
  },
  {
    videoId: '0nPElLxSHHk',
    title: 'The Cat Claimed It First',
    note: 'Utopia Brands, Gingham Comforter, TikTok UGC Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/utopia-gingham-comforter.jpg',
    category: 'commercial',
  },
  {
    videoId: '1jk_R8VqpVE',
    title: 'Out of the Shower, Into the Warm',
    note: 'Utopia Brands, Plush Fleece Bathrobe, TikTok UGC Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/utopia-fleece-bathrobe.jpg',
    category: 'commercial',
  },
  {
    videoId: 'hDJfkR8eR2s',
    title: 'Her Routine, Restocked',
    note: 'TheSkinFit, Platform Launch Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/theskinfit.jpg',
    category: 'commercial',
  },
  {
    videoId: 'I_5153StFJY',
    title: 'I Asked ChatGPT About You',
    note: 'Personal Concept, UGC',
    ratio: '9/16',
    thumbnail: 'https://img.youtube.com/vi/I_5153StFJY/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: 'DEpcdM3Divc',
    title: 'The Last Listing You Open',
    note: 'Pakistan Properties, Brand Launch Film',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/DEpcdM3Divc/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'ZeVKkwKtJW4',
    title: 'Even the Miseries Are Beautiful',
    note: 'Personal Work, Short Film',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/ZeVKkwKtJW4/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: 'WFrwbl6JVcI',
    title: 'Clocked In, Checked Out',
    note: 'Personal Concept, Comedy Short',
    ratio: '16/9',
    thumbnail: '/thumbs/clocked-in-checked-out.jpg',
    category: 'story',
  },
  {
    videoId: 'crj1sgEz2AI',
    title: "The Lamborghini Doesn't Take It Personally",
    note: 'Personal Concept, Short Film',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/crj1sgEz2AI/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: '0emVRApaPLo',
    title: 'What Your Pillow Has Seen',
    note: 'Utopia Brands, Pillowcases, Amazon Sponsored Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/0emVRApaPLo/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: '76lDopB_nqE',
    title: 'Caught in 4K',
    note: 'Personal Concept, UGC Spec',
    ratio: '9/16',
    thumbnail: 'https://img.youtube.com/vi/76lDopB_nqE/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: '8bfadufmMYo',
    title: 'Pizza in Bed, No Regrets',
    note: 'Utopia Brands, Mattress Protector, Amazon Listing Film',
    ratio: '16/9',
    thumbnail: '/thumbs/utopia-mattress-protector.jpg',
    category: 'commercial',
  },
  {
    videoId: '2MDqA--HfGw',
    title: 'Before the First Step',
    note: 'Utopia Brands, Yolay Baby Walker, Product Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/2MDqA--HfGw/maxresdefault.jpg',
    category: 'commercial',
  },
]

/**
 * More films: shown in the "More" slider at the end of each Work section
 * (Commercials or Short Stories, by category). This used to be a separate
 * /work/more page.
 */
export const secondWorkVideos: VideoItem[] = [
  {
    videoId: 'vGgxMBdk0Dg',
    title: 'A Reason to Fly Home',
    note: 'Air Karachi, Spec Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/vGgxMBdk0Dg/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'b4bAVeL8wm8',
    title: 'Spills Meet Their Match',
    note: 'Utopia Brands, Kitchen Bar Mops, UGC',
    ratio: '9/16',
    thumbnail: 'https://img.youtube.com/vi/b4bAVeL8wm8/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'bfF8fyJ__XY',
    title: 'Never Getting Up Again',
    note: 'Utopia Brands, Sherpa Blanket, UGC',
    ratio: '9/16',
    thumbnail: 'https://img.youtube.com/vi/bfF8fyJ__XY/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: '3GHx-cw7EOY',
    title: 'Karachi in June',
    note: 'Personal Concept, 3D Animation',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/3GHx-cw7EOY/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: 'Oy5xxVmnCDA',
    title: 'The Beautiful Game, On Paper',
    note: 'Spec Concept, Paper Stop Motion',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/Oy5xxVmnCDA/maxresdefault.jpg',
    category: 'story',
  },
  {
    videoId: 'Mhh63ur6xL8',
    title: 'Made to Move',
    note: 'Utopia Brands, Athletic Shorts, Fashion UGC',
    ratio: '9/16',
    thumbnail: 'https://img.youtube.com/vi/Mhh63ur6xL8/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: '7dNexrTOCys',
    title: 'Made for the Loop',
    note: 'Loop Coffee, Spec Ad',
    ratio: '9/16',
    thumbnail: 'https://img.youtube.com/vi/7dNexrTOCys/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'Vy3EzZwrGD4',
    title: 'Something in the Water',
    note: 'Spec Ad, OpenArt Halloween Competition',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/Vy3EzZwrGD4/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'LrDN9PQKIEk',
    title: 'She Was There for All of It',
    note: "Utopia Brands, Mother's Day Film",
    ratio: '16/9',
    thumbnail: '/thumbs/mothers-day-film.jpg',
    category: 'commercial',
  },
]

export const videos = mainWorkVideos

/**
 * Parked: taken off the Work pages but kept here until their new spot is
 * decided. Nothing renders this list.
 */
export const parkedVideos: VideoItem[] = [
  {
    videoId: 'JRavp3hUfTM',
    title: 'The Sheet That Actually Fits',
    note: 'Utopia Brands, Deep Pocket Sheet, UGC',
    ratio: '9/16',
    thumbnail: '/assets/thumbnails/lumiere-thumb.jpg',
    category: 'commercial',
  },
  {
    videoId: '-FHNFFoVS6o',
    title: 'Small, Medium, Sunday',
    note: 'Utopia Brands, Cast Iron Skillet Set, UGC Ad',
    ratio: '9/16',
    thumbnail: '/thumbs/utopia-cast-iron-skillets.jpg',
    category: 'commercial',
  },
  {
    videoId: 'BfaJzmyYOHw',
    title: 'Sorted Before the Kettle Boils',
    note: 'Motoreasy, Brand Film',
    ratio: '9/16',
    thumbnail: '/thumbs/motoreasy-9x16.jpg',
    category: 'commercial',
  },
  {
    videoId: 'i7nwOhjaBIs',
    title: 'Warm Enough to Stay In',
    note: 'Utopia Brands, Fleece Blanket, Product Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/i7nwOhjaBIs/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'wYXxiaZo7a4',
    title: 'Fluff It Back to Life',
    note: 'Utopia Brands, Poly Fill Stuffing, Product Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/wYXxiaZo7a4/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'LNqK4FWMOl4',
    title: 'Threads Worth Wearing',
    note: 'Rawan, Fashion Spec',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/LNqK4FWMOl4/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: '8JDTQelI0m0',
    title: 'Small Hands, Sorted',
    note: 'Utopia Brands, Kids Hanger, Product Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/8JDTQelI0m0/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'YFsVyNTbuU4',
    title: 'Every Kitchen Has One',
    note: 'Utopia Brands, Dish Towel, Amazon Film',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/YFsVyNTbuU4/maxresdefault.jpg',
    category: 'commercial',
  },
  {
    videoId: 'Z-ySeKjqCN0',
    title: 'Sink Right In',
    note: 'Utopia Brands, Bolster Pillow, Product Ad',
    ratio: '16/9',
    thumbnail: 'https://img.youtube.com/vi/Z-ySeKjqCN0/maxresdefault.jpg',
    category: 'commercial',
  },
]
