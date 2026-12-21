import { IMG } from "./assets/images";

/* ============================================================================
   CONTENT SOURCE OF TRUTH — all copy, links and imagery below are taken from
   janeleder.net (and Jane's verified public profiles). Nothing here is invented:
   where a field is unknown it is `null` and the UI renders an honest state.
   This file maps 1:1 to repeatable Kadence/WordPress blocks in a future build.
   ========================================================================== */

export const SITE = {
  name: "Jane Leder",
  role: "Author · Podcaster · Blogger",
  tagline: "Award-Winning Author & Podcast Host",
  email: "j.leder@comcast.net",
  base: "https://janeleder.net/",
  photoCreditHome: "Jane Leder photo © Jackie Jasperson Photography",
  photoCreditOutside: "Photo © Frances Iacuzzi Photography",
  photoCreditSweater: "Photo © Jackie Jasperson Photography",
  photoCreditHat: "Photo © Frances Iacuzzi Photography",
};

/* Real photographs published on janeleder.net, with generated fallbacks. */
export const PHOTOS = {
  outside: {
    src: "https://janeleder.net/wp-content/uploads/2025/10/jane_leader_outside.jpg",
    fallback: IMG.janePortrait,
    credit: SITE.photoCreditOutside,
    alt: "Jane Leder photographed outside",
  },
  sweater: {
    src: "https://janeleder.net/wp-content/uploads/2025/10/jane_leader_black_sweater.jpg",
    fallback: IMG.janePortrait,
    credit: SITE.photoCreditSweater,
    alt: "Jane Leder in a black sweater",
  },
  hat: {
    src: "https://janeleder.net/wp-content/uploads/2025/10/jane_leader_in_hat.jpg",
    fallback: IMG.desk,
    credit: SITE.photoCreditHat,
    alt: "Jane Leder wearing a hat",
  },
};

export const SOCIAL = [
  { label: "Instagram", handle: "@janemleder", href: "https://www.instagram.com/janemleder/" },
  { label: "Facebook", handle: "Jane Leder", href: "https://www.facebook.com/jane.leder.14" },
  { label: "LinkedIn", handle: "Jane Mersky Leder", href: "https://www.linkedin.com/in/janemerskylederauthor/" },
];

export const PODCAST = {
  title: "Older Women & Friends",
  subtitle: "Stories of Aging Well",
  longTitle: "Older Women & Friends: Real Women. Real Experts. Real Talk About Older Women Aging Well.",
  intro:
    "A podcast celebrating the wisdom, resilience, experiences, and perspectives of older women navigating life after 50.",
  about: [
    "What does it really mean to grow older as a woman?",
    "Forget the stereotypes. Older Women & Friends is a podcast about the real experiences of women in their 60s, 70s, 80s, and beyond, and the many unexpected possibilities that come with getting older.",
    "Host Jane Leder talks with fascinating women and leading experts about the subjects that matter throughout later life: healthy aging, longevity, relationships, friendship, ageism, money, body image, sexuality, grief, loss, reinvention, purpose, independence, and finding meaning as life changes.",
    "Jane brings a unique perspective to these conversations because she is experiencing this stage of life herself. She began podcasting at 77 and is now 81. She continues to learn, question, and explore alongside her listeners.",
  ],
  closingLine: "Because growing older is not the end of the story. It's another beginning.",
  links: {
    apple: "https://podcasts.apple.com/us/podcast/older-women-friends/id1655008259",
    amazon: "https://music.amazon.ca/podcasts/ed1adf41-95fa-4da6-976d-007cb8cdb29a/older-women-friends",
    site: "https://janeleder.net/podcast/",
  },
};

export const THEMES = [
  "Aging Well",
  "Identity & Purpose",
  "Longevity & Healthspan",
  "Relationships & Connection",
  "Personal Growth",
  "Women's Experiences",
];

export type Episode = {
  id: string;
  title: string;
  guest: string;
  role?: string;
  date: string | null;
  dateISO?: string;
  duration?: string;
  description: string;
  bullets?: string[];
  href: string;
  audio: string | null; // verified enclosure URL — null means no embedded file exists
  theme: string;
};

const EP = "https://janeleder.net/podcast/";

export const EPISODES: Episode[] = [
  {
    id: "tracey-gendron",
    title: "60 Is Not The New 50; 70 Is Not The New 60 — Redefining Aging Well",
    guest: "Dr. Tracey Gendron",
    role: "Gerontologist · author of Aging Unmasked: Exploring Ageism and How to End It",
    date: "April 2, 2026",
    dateISO: "2026-04-02",
    description:
      "In this thought-provoking episode, host Jane Leder sits down with renowned gerontologist Tracey Gendron to ask what it really means to age well — and why the numbers on our birthdays are the least interesting part of the story.",
    bullets: [
      "Why aging is about growth, development, and lifelong learning",
      "How older women can embrace their age with confidence and authenticity",
      "The surprising psychological benefits of growing older, including the “positivity effect.”",
      "Why meaningful friendships and intergenerational relationships matter throughout the lifespan",
    ],
    href: EP,
    audio: null,
    theme: "Aging Well",
  },
  {
    id: "kerry-byrne",
    title: "Grandparent Encouragement Officer (GEO): Creating Beautiful Connections with Grandchildren",
    guest: "Kerry Byrne, PhD",
    role: "Founder of The Long Distance Grandparent",
    date: null,
    description:
      "What can grandparents do to foster a strong relationship? Kerry Byrne is a researcher, collaborator, and entrepreneur in aging, care, and connection. She outlines many things a grandparent can do to nurture a relationship that is beneficial for everyone — among them the over-arching importance of a grandchild feeling seen, heard, and listened to.",
    bullets: [
      "Even if it seems as if a grandchild is not listening, she is.",
      "The stories grandparents share — facing challenges, floundering, then succeeding — matter for generations to come.",
      "Ways to build a bond across any distance.",
    ],
    href: EP,
    audio: null,
    theme: "Relationships & Connection",
  },
  {
    id: "clare-beckton",
    title: "Rewirement, Not Retirement",
    guest: "Clare Beckton",
    role: "Reinvention coach · reinventimpossible.com",
    date: null,
    description:
      "A conversation about returning to who you actually are — the work of peeling back the layers of expectation and arriving at an authentic self you can carry into every room.",
    bullets: [
      "“I tell women all the time that embracing one's authentic self in life takes time. It is like peeling multiple layers of an onion.”",
      "“You want to be the same person, no matter where you are.”",
    ],
    href: EP,
    audio: null,
    theme: "Identity & Purpose",
  },
  {
    id: "judy-norton",
    title: "Reinvention & Creativity: Judy Norton on Life Beyond The Waltons",
    guest: "Judy Norton",
    role: "Actress, writer, producer, director, singer",
    date: "August 6, 2026",
    dateISO: "2026-08-06",
    description:
      "Jane sits down with actress, writer, producer, director, singer and lifelong creative Judy Norton, best known for portraying Mary Ellen Walton on The Waltons. Together they explore how creativity, resilience and a willingness to reinvent yourself can lead to a meaningful and fulfilling life at every age.",
    href: EP,
    audio: null,
    theme: "Personal Growth",
  },
  {
    id: "evelyn-kelly",
    title: "Good Grief",
    guest: "Evelyn Kelly",
    role: "Author, world traveller, professor emeritus of genetics",
    date: "July 25, 2026",
    dateISO: "2026-07-25",
    description:
      "Evelyn, 91, challenges many of society's assumptions about aging. She explains why curiosity, lifelong learning, resilience and purpose matter far more than the number of candles on a birthday cake — and what it truly means to live a vibrant, purposeful life at every age.",
    href: EP,
    audio: null,
    theme: "Aging Well",
  },
  {
    id: "diane-heiler",
    title: "Widowhood and Grief: Diane Heiler on Healing and Finding Joy Again",
    guest: "Diane Heiler",
    role: "Author of A Widow's Fire",
    date: "July 9, 2026",
    dateISO: "2026-07-09",
    description:
      "Diane speaks openly about anticipatory grief, caregiver burnout and the overwhelming loneliness that followed her husband's passing — and reveals how journaling, poetry and self-reflection became powerful tools for healing.",
    href: EP,
    audio: null,
    theme: "Women's Experiences",
  },
  {
    id: "erika-andersen",
    title: "Aging Well After 60: Erika Andersen on Crafting Your Best Later Life",
    guest: "Erika Andersen",
    role: "Bestselling author and leadership expert",
    date: "June 25, 2026",
    dateISO: "2026-06-25",
    description:
      "Drawing from her book The New Old: Crafting Your Best Later Life, Erika shares a practical roadmap for aging well, finding purpose, embracing change, and staying engaged, curious and fulfilled in later life.",
    href: EP,
    audio: null,
    theme: "Aging Well",
  },
  {
    id: "diane-gilman",
    title: "From Fashion Maven to Pro-Aging Advocate w/ the “Queen of Jeans” Diane Gilman",
    guest: "Diane Gilman",
    role: "Fashion designer, entrepreneur, pro-aging advocate",
    date: "June 11, 2026",
    dateISO: "2026-06-11",
    description:
      "Known worldwide as the Queen of Jeans, Diane Gilman transformed the fashion industry after age 60 by designing jeans specifically for middle-aged women, eventually selling nearly 25 million pairs worldwide — but this episode isn't just about fashion.",
    href: EP,
    audio: null,
    theme: "Identity & Purpose",
  },
  {
    id: "regina-mccann-hess",
    title: "Financial Independence for Women Over 50: Retirement, Divorce Recovery & Aging Well",
    guest: "Regina McCann Hess",
    role: "Wealth management expert · author of Super Woman Wealth",
    date: "May 14, 2026",
    dateISO: "2026-05-14",
    description:
      "What happens when women over 50 are forced to take control of their finances after divorce, retirement, caregiving or the loss of a partner? Jane and Regina discuss financial independence, retirement planning, divorce recovery and building lasting money confidence.",
    href: EP,
    audio: null,
    theme: "Women's Experiences",
  },
  {
    id: "becky-whetstone",
    title: "Gray Divorce & Second Chances: Why Older Women Are Redefining Love After 50",
    guest: "Dr. Becky Whetstone",
    role: "Licensed marriage and family therapist",
    date: "April 16, 2026",
    dateISO: "2026-04-16",
    description:
      "Jane explores one of the fastest-growing social trends today — gray divorce — and why more older women are choosing to redefine love, relationships and personal fulfillment after 50, with two decades of clinical experience and lived experience alike.",
    href: EP,
    audio: null,
    theme: "Relationships & Connection",
  },
  {
    id: "kathleen-nadeau",
    title: "What If the Struggle Finally Has a Name? ADHD Across a Woman's Lifespan",
    guest: "Dr. Kathleen Nadeau",
    role: "Clinical psychologist and pioneer in ADHD research for girls and women",
    date: null,
    description:
      "Kathleen shares her own experience growing up with ADHD before she understood what was happening — and what it means when some of the challenges you've struggled with for years finally have a name.",
    href: EP,
    audio: null,
    theme: "Personal Growth",
  },
  {
    id: "eva-kennedy",
    title: "Remembering Who You Are: Purpose After a Career That Defined You",
    guest: "Eva Kennedy",
    role: "Empowerment speaker, leadership professional and life coach",
    date: null,
    description:
      "Eva spent 29 years building a career at Allstate, becoming the company's first Black director of the claims department. Major life transitions forced her to ask an unexpected question: “What is my purpose?” — and to build a new chapter around helping women reconnect with themselves.",
    href: EP,
    audio: null,
    theme: "Identity & Purpose",
  },
  {
    id: "sharon-rose",
    title: "Aging in Place: Building Communities That Grow Old Well",
    guest: "Sharon Rose",
    role: "Social gerontologist",
    date: null,
    description:
      "A conversation about aging in place, age-friendly communities and intergenerational relationships — and how the places we live either help us flourish or quietly work against us.",
    href: EP,
    audio: null,
    theme: "Longevity & Healthspan",
  },
  {
    id: "machan-taylor",
    title: "Finding Your Voice: Machan Taylor on a Life in Music",
    guest: "Machan Taylor",
    role: "Japanese American singer, vocal teacher and author",
    date: null,
    description:
      "What does it take to keep growing, reinventing yourself and finding your voice as you move through life? Machan shares her story of growing up Japanese American after being born in postwar Japan, and a career that took her from Japan and New Jersey to stages around the world.",
    href: EP,
    audio: null,
    theme: "Personal Growth",
  },
  {
    id: "tricia-nelson",
    title: "“I Always Had About Five Different Sizes of Pants in My Closet”",
    guest: "Tricia Nelson",
    role: "Recovered binge eater and emotional eating expert",
    date: null,
    description:
      "Jane and Tricia discuss how emotional eating develops and why dieting alone often fails to address it — a candid conversation about food, feelings and what actually helps.",
    href: EP,
    audio: null,
    theme: "Longevity & Healthspan",
  },
];

/* ── Books ────────────────────────────────────────────────────────────────── */
export type Book = {
  id: string;
  title: string;
  subtitle: string;
  publisher: string;
  year: string;
  blurb: string;
  note?: string;
  href: string | null;
  spine: string;
  tint: string;
  ink: string;
};

export const BOOKS: Book[] = [
  {
    id: "dead-serious",
    title: "Dead Serious",
    subtitle: "Breaking the Cycle of Teen Suicide",
    publisher: "Atheneum, 1987 · Bublish, Inc., 2018 (second edition)",
    year: "1987",
    blurb:
      "Jane's first “big” book, written in an attempt to understand her brother's suicide. Originally published as Dead Serious: A Book For Teenagers About Teen Suicide, it was named a “YSAD Best Book for Young Adults.” The second edition, with a revised subtitle, reached #1 on Amazon's Best Sellers List in Teen & Young Adult Nonfiction on Suicide Social Issues.",
    note: "An award-winning book about teen suicide, available online and in hundreds of libraries across the country.",
    href: "https://janeleder.net/about-jane/",
    spine: "#354A3D",
    tint: "#F3F0E7",
    ink: "#F3F0E7",
  },
  {
    id: "sibling-connection",
    title: "The Sibling Connection",
    subtitle: "How Siblings Shape Our Lives",
    publisher: "St. Martin's Press, 1991 · Ballantine Books, 1994 · revised edition 2015",
    year: "1991",
    blurb:
      "Published originally as Brothers & Sisters: How They Shape Our Lives, this book takes a hard look at our sibling connections from childhood through old age. A revised edition, The Sibling Connection: How Siblings Shape Our Lives, followed in 2015.",
    note: "Written after Jane could not write her way through her brother's death — so she came at it from a different perspective.",
    href: "https://www.amazon.com/dp/B017E04JBO",
    spine: "#8B9B82",
    tint: "#FAF8F2",
    ink: "#354A3D",
  },
  {
    id: "thanks-for-the-memories",
    title: "Thanks For The Memories",
    subtitle: "Love, Sex, and World War II",
    publisher: "Praeger Publishers, 2006 · Potomac Books, Inc., 2009",
    year: "2006",
    blurb:
      "Born out of a post-Thanksgiving conversation between Jane's mother and her first cousin by marriage. The women swapped stories about their lives “in country,” while their husbands were either training stateside or overseas — four years that revolutionized relationships between and among the sexes.",
    href: "https://www.amazon.com/Thanks-Memories-Love-Sex-World/dp/1597972770/",
    spine: "#B6A994",
    tint: "#354A3D",
    ink: "#F3F0E7",
  },
];

/* ── Eighty & Me (blog) ───────────────────────────────────────────────────── */
export type Article = {
  id: string;
  title: string;
  date: string;
  dateISO: string;
  topic: string;
  excerpt: string;
  href: string;
  image: string;
};

export const ARTICLES: Article[] = [
  {
    id: "rightsizing",
    title: "“Use It Or Lose It” — Rightsizing",
    date: "December 1, 2025",
    dateISO: "2025-12-01",
    topic: "Home & Change",
    excerpt:
      "My mother must have been in her sixties when she gathered my younger sister and me in the dining room and sat us down. There on the oak table that was purchased with a reimbursement check for my mother's stolen …",
    href: "https://janeleder.net/use-it-or-lose-it-rightsizing/",
    image: "https://janeleder.net/wp-content/uploads/2025/12/people-7201305_1280-1-1.jpg",
  },
  {
    id: "same-person",
    title: "Are You The Same Person You Were As A Child?",
    date: "October 20, 2025",
    dateISO: "2025-10-20",
    topic: "Memoir",
    excerpt:
      "For my seventy-fifth birthday, my younger sister presented me with one of the best birthday gifts I've ever received. She'd spent hours going through a stack of 8-millimeter home movies that had been filmed by our father in the late …",
    href: "https://janeleder.net/are-you-the-same-person-you-were-as-a-child/",
    image: "https://janeleder.net/wp-content/uploads/2025/10/younge_jane.jpg",
  },
  {
    id: "geo",
    title: "Grandparent Encouragement Officer",
    date: "December 2, 2024",
    dateISO: "2024-12-02",
    topic: "Family",
    excerpt:
      "Are you a grandparent who will spend time with your grandchildren, particularly around the holidays? If not, how will you share and engage with your grandchildren from a distance at any time of year? There are 47 million grandparents in …",
    href: "https://janeleder.net/grandparent-encouragement-officer/",
    image: "https://janeleder.net/wp-content/uploads/2025/10/smiling-woman.jpg",
  },
  {
    id: "sleeping-pills",
    title: "Sleeping Pills: Bad News for Women",
    date: "November 18, 2024",
    dateISO: "2024-11-18",
    topic: "Health",
    excerpt:
      "Prescribed sleeping pills should be taken for no more than two to three weeks. Yet studies show that 14% of women report taking a sleeping pill every night. As we know, once women and men — though particularly women — become addicted …",
    href: "https://janeleder.net/sleeping-pills-bad-news-for-women/",
    image: "https://janeleder.net/wp-content/uploads/2025/10/pills.jpg",
  },
  {
    id: "aging-sideways",
    title: "“Aging Sideways”",
    date: "November 4, 2024",
    dateISO: "2024-11-04",
    topic: "Society",
    excerpt:
      "Did you know that sometime between 2030 and 2035 it will be the first time in American history that more people will be 65+ than people 18 years and younger? Crazy! Gerontologist Jeanette Leardi is one of the favorite guests …",
    href: "https://janeleder.net/aging-sideways/",
    image: "https://janeleder.net/wp-content/uploads/2025/10/aging_sideways.jpg",
  },
  {
    id: "pelvic-floor",
    title: "Your Pelvic Floor",
    date: "October 8, 2024",
    dateISO: "2024-10-08",
    topic: "Health",
    excerpt:
      "If you're like me, your yoga instructor or physical therapist has said something about tightening your pelvic floor. And if you're like me, you weren't exactly sure where your pelvic floor resides — somewhere down there — or the functions it …",
    href: "https://janeleder.net/your-pelvic-floor/",
    image: "https://janeleder.net/wp-content/uploads/2025/10/urinary_system_anatomy.jpg",
  },
];

export const TOPICS = ["All", ...Array.from(new Set(ARTICLES.map((a) => a.topic)))];

/* ── Biography ────────────────────────────────────────────────────────────── */

export const HOME_INTRO =
  "I've been many things in more than seven decades: a self-assured little girl, a “good girl” (Yes, a “bad” girl too), a student, a teacher, a dancer (well, an aspiring dancer in my next lifetime), a wife and mother, a single parent, a publicist, a TV assistant producer, an author, a blogger, and, most recently, the host of the podcast, “Older Women & Friends: Real Women. Real Experts. Real Talk About Older Women Aging.”";

export const CREATIVITY_QUOTE =
  "Podcasting has sparked my creativity once again and helped make this time of my life one of the most joyous and fulfilling.";

export const TESTIMONIAL = {
  quote:
    "Jane, I love how your conversations spotlight the depth and wisdom of women's lived experience, and how you weave that into themes of authenticity and power. These exchanges aren't just inspiring; they're helping reshape the narrative of what leadership and success look like for women at every stage.",
  name: "Martha Wooten",
  role: "Coach, Wellness and Wealth Advocate",
};

export const ABOUT_BODY = [
  "I wrote my first “big” book, Dead Serious: A Book For Teenagers About Teen Suicide (Atheneum, 1987), in an attempt to understand my brother's suicide. The book was named a “YSAD Best Book for Young Adults.” The second edition, with a revised subtitle, Breaking The Cycle of Teen Suicide (Bublish, Inc., 2018), hit #1 on Amazon's Best Sellers List in “Teen & Young Adult Nonfiction on Suicide Social Issues.”",
  "I thought I could write my way through my brother's death; when I couldn't, I came at it from a different perspective and took a hard look at our sibling connections from childhood through old age and published Brothers & Sisters: How They Shape Our Lives (St. Martin's Press, 1991), (Ballantine Books, 1994). I published a revised edition of The Sibling Connection: How Siblings Shape Our Lives in 2015.",
  "Thanks For The Memories: Love, Sex, and World War II (Praeger Publishers, 2006), (Potomac Books, Inc., 2009) was born out of a post-Thanksgiving conversation between my mother and her first cousin by marriage. The women swapped stories about their lives “in country,” while their husbands were either training stateside or overseas. Those four years revolutionized relationships between and among the sexes.",
  "What am I up to now? I'm hosting the “Older Women & Friends: Real Women. Real Experts. Real Talk About Older Women Aging Well.” podcast to tell the stories of ordinary older women who are doing extraordinary things. Their experiences and lessons learned help provide a roadmap for aging with resilience and joy. So, turn up the volume!",
];

export const BACKSTORY = [
  "Some of my friends tell me that I talk too much. They suggest the “25 Words or Less” mantra. But words are what keep me alive and thriving.",
  "So, how about I string a few sentences together and see if there are a few aha moments?",
];

export const TIMELINE = [
  {
    folio: "01",
    era: "The early chapters",
    title: "Student, teacher, dancer — and a “good girl” (mostly)",
    body: "A self-assured little girl who grew into a student, a teacher, an aspiring dancer, a wife and mother, and a single parent. The University of Michigan is where the formal education happened; the rest was learned on the job.",
  },
  {
    folio: "02",
    era: "Working life",
    title: "Publicist, TV assistant producer, freelance journalist",
    body: "From April 1981 onward: freelance journalist and author with a focus on the complexities of relationships big and small — feature articles, videos and a radio documentary covering a mother and son, a camp wife during WWII, employees and their bosses, a prisoner of war, women and addiction.",
  },
  {
    folio: "03",
    era: "1987",
    title: "Dead Serious — writing toward a question that had no answer",
    body: "Written to understand her brother's suicide and named a YSAD Best Book for Young Adults. The second edition later reached #1 on Amazon in Teen & Young Adult Nonfiction on Suicide Social Issues.",
  },
  {
    folio: "04",
    era: "1991 — 2015",
    title: "Siblings, and the war at home",
    body: "Brothers & Sisters: How They Shape Our Lives (St. Martin's Press, 1991; Ballantine, 1994), revised as The Sibling Connection in 2015 — followed by Thanks For The Memories: Love, Sex, and World War II (Praeger, 2006; Potomac Books, 2009).",
  },
  {
    folio: "05",
    era: "The blogging years",
    title: "Seventy & Me, now Eighty & Me",
    body: "A blog about the joys, challenges and issues most important to women 70+ — though younger subscribers are always welcome. Essays on rightsizing, memory, sleep, grandchildren and aging sideways.",
  },
  {
    folio: "06",
    era: "September 2022 — now",
    title: "Host and producer, Older Women & Friends",
    body: "Jane began podcasting at 77 and is now 81. She continues to learn, question and explore alongside her listeners — and considers this chapter one of the most joyous and fulfilling of her life.",
  },
];

export const FUN_FACTS = [
  { icon: "sports", text: "I love to watch sports on TV" },
  { icon: "icecream", text: "I'm non-dairy — except when it comes to ice cream" },
  { icon: "ticket", text: "I went to my first live concert to hear “Little” Stevie Wonder" },
  { icon: "dance", text: "I'm over not having been named “Best Dancer” in high school" },
  { icon: "swiss", text: "I lived in Switzerland for a summer" },
  { icon: "gold", text: "I never wear gold" },
];

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About Jane", to: "/about" },
  {
    label: "Podcast",
    to: "/podcast",
    children: [
      { label: "Older Women & Friends", to: "/podcast" },
      { label: "Episode library", to: "/podcast#episodes" },
      { label: "Listen on Apple Podcasts", href: PODCAST.links.apple },
    ],
  },
  { label: "Eighty & Me", to: "/journal" },
  {
    label: "Books",
    to: "/books",
    children: [
      { label: "Dead Serious", to: "/books#dead-serious" },
      { label: "The Sibling Connection", to: "/books#sibling-connection" },
      { label: "Thanks For The Memories", to: "/books#thanks-for-the-memories" },
    ],
  },
  { label: "Blog", to: "/journal" },
  { label: "Contact", to: "/contact" },
];
