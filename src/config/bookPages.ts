export type BookPageData =
  | {
      kind: "cover";
      title: string;
      subtitle: string;
      recipient: string;
      year: string;
      author: string;
    }
  | {
      kind: "epigraph";
      quote: string;
      caption: string;
    }
  | {
      kind: "dedication";
      eyebrow: string;
      lines: string[];
      signature: string;
    }
  | {
      kind: "chapter";
      pageNumber: string;
      chapterNumber: string;
      title: string;
      quote?: string;
      paragraphs: string[];
      dropCap?: boolean;
      tags?: string[];
      closingNote?: string;
    }
  | {
      kind: "pillars";
      pageNumber: string;
      chapterNumber: string;
      title: string;
      items: { label: string; detail: string }[];
      footerNote?: string;
    }
  | {
      kind: "wishes";
      pageNumber: string;
      chapterNumber: string;
      title: string;
      wishes: { number: string; title: string; text: string }[];
    }
  | {
      kind: "reminders";
      pageNumber: string;
      chapterNumber: string;
      title: string;
      intro?: string;
      items: string[];
    }
  | {
      kind: "letter";
      pageNumber: string;
      salutation?: string;
      paragraphs: string[];
      boldLine?: string;
      signOff?: string;
      author?: string;
    }
  | {
      kind: "closing";
      year: string;
      lines: string[];
      headline: string;
      subline: string;
    }
  | {
      kind: "back-cover";
      year: string;
      note: string;
    };

export const BOOK_PAGES: BookPageData[] = [
  // 0 — Front Leather Cover
  {
    kind: "cover",
    title: "A Little Letter\nof Appreciation",
    subtitle: "Reflections & Wishes for a New Year",
    recipient: "For Sharfa Ma'am",
    year: "2027",
    author: "By Aryan",
  },

  // 1 — Epigraph
  {
    kind: "epigraph",
    quote:
      "Some people pass through our days like loud announcements. Others stay like calm light — quiet, steady, and deeply remembered.",
    caption: "A Keepsake Volume · 2027",
  },

  // 2 — Dedication
  {
    kind: "dedication",
    eyebrow: "New Year Edition · 2027",
    lines: [
      "Not every thoughtful wish fits comfortably inside a short message.",
      "So I gathered these quiet pages instead — written with respect, honesty, and genuine goodwill for the year waiting ahead of you.",
      "Take your time with them. There is no rush here.",
    ],
    signature: "— Aryan",
  },

  // 3 — Chapter I (1/3)
  {
    kind: "chapter",
    pageNumber: "01",
    chapterNumber: "Chapter I",
    title: "A Quiet Kind of Strength",
    quote:
      "Some people make an impression without ever trying to be the centre of attention.",
    dropCap: true,
    paragraphs: [
      "There is something genuinely admirable about people who never feel the need to prove themselves.",
      "In a world that so often equates volume with confidence, quiet composure can feel almost rare. Yet it is precisely that stillness that stays with people the longest.",
      "When someone is comfortable in their own pace and steady in their values, you notice it right away. There is no urgency to impress, no noise covering up sincerity — only a calm presence that feels reassuring to be around.",
    ],
    closingNote:
      "Quiet character speaks softly, yet it leaves the most lasting echo.",
  },

  // 4 — Chapter I (2/3)
  {
    kind: "chapter",
    pageNumber: "02",
    chapterNumber: "Chapter I · Continued",
    title: "The Way You Carry Yourself",
    paragraphs: [
      "Sharfa Ma'am, one of the things I appreciate most about you is the way you carry yourself — calm, measured, and naturally respectful.",
      "You don't need to be the loudest person in a room to leave an impression. There is a steadiness in your communication and a simplicity in your approach that feels effortless rather than rehearsed.",
      "You make conversations feel comfortable and grounded — never rushed, never forced.",
      "That kind of grace is built from genuine intention rather than habit. People remember how effortless it felt to speak with someone who stayed patient, thoughtful, and consistently polite.",
    ],
  },

  // 5 — Chapter I (3/3)
  {
    kind: "chapter",
    pageNumber: "03",
    chapterNumber: "Chapter I · Reflection",
    title: "Presence Without Noise",
    paragraphs: [
      "What makes that quality especially meaningful is that it doesn't seem built around seeking approval or applause.",
      "You simply remain yourself, and that steadiness quietly earns respect without asking for it.",
      "Anyone can demand attention for a moment, but keeping respect over time requires honesty, consistency, and consideration for the people around you.",
    ],
    tags: ["Sincerity", "Calm Presence", "Respect", "Quiet Confidence", "Simplicity"],
    closingNote:
      "True presence is not always about being noticed. Sometimes, it is simply about being remembered for how you make others feel.",
  },

  // 6 — Chapter II (1/3)
  {
    kind: "chapter",
    pageNumber: "04",
    chapterNumber: "Chapter II",
    title: "Intelligence That Speaks Through Actions",
    quote:
      "Real intelligence is not just about knowing more; it is about understanding better.",
    dropCap: true,
    paragraphs: [
      "One thing I genuinely respect is the way you seem to approach situations with thoughtfulness rather than haste.",
      "Not every question deserves an instant reply, and not every moment calls for an immediate reaction. Real clarity often begins with slowing down long enough to truly understand what matters.",
      "When someone pauses to weigh what is fair, practical, and considerate, their decisions naturally carry more depth. That habit is far rarer — and far more valuable — than quick answers.",
    ],
  },

  // 7 — Chapter II (2/3 — Pillars)
  {
    kind: "pillars",
    pageNumber: "05",
    chapterNumber: "Chapter II · Reflections",
    title: "Qualities Worth Valuing",
    items: [
      {
        label: "Judgement",
        detail: "Taking a breath before reacting and weighing situations with care.",
      },
      {
        label: "Composure",
        detail: "Staying grounded and balanced even when things feel uncertain.",
      },
      {
        label: "Responsibility",
        detail: "Carrying commitments thoughtfully without needing applause.",
      },
      {
        label: "Curiosity",
        detail: "Remaining open to learning and understanding new perspectives.",
      },
    ],
    footerNote:
      "Strength of mind often reveals itself quietly — in how steadily someone navigates ordinary challenges.",
  },

  // 8 — Chapter II (3/3)
  {
    kind: "chapter",
    pageNumber: "06",
    chapterNumber: "Chapter II · Continued",
    title: "Understanding Beyond Knowledge",
    paragraphs: [
      "Knowledge can be collected from books, but discernment is built slowly — through patience, observation, and genuine respect for different points of view.",
      "Your awareness of responsibilities and personal boundaries reflects that kind of maturity.",
      "It takes emotional clarity to know when to step forward, when to hold back, and when a calm word serves better than a long argument.",
      "And I hope you keep nurturing that instinct to learn, because growth never really finishes for thoughtful people.",
    ],
    closingNote:
      "Wisdom grows quietly each time we choose understanding over impatience.",
  },

  // 9 — Chapter III (1/2)
  {
    kind: "chapter",
    pageNumber: "07",
    chapterNumber: "Chapter III",
    title: "The Beauty of Being Genuine",
    quote:
      "Being yourself is a quiet strength in a world that constantly asks people to become someone else.",
    dropCap: true,
    paragraphs: [
      "It takes uncommon ease to remain sincere when so much around us rewards performance.",
      "From what I have seen, your words feel honest rather than rehearsed. There is reliability in someone who speaks plainly, keeps their respect steady, and never pretends to be something they are not.",
      "Sincerity simplifies life for everyone around it. You never have to guess where you stand with someone who communicates with honesty and decency.",
    ],
  },

  // 10 — Chapter III (2/2)
  {
    kind: "chapter",
    pageNumber: "08",
    chapterNumber: "Chapter III · Continued",
    title: "Room to Keep Growing",
    paragraphs: [
      "Authenticity does not mean claiming perfection. In fact, it means the opposite — acknowledging that every one of us is still a work in progress.",
      "Like everyone else, there will always be new habits to build, perspectives to widen, and lessons waiting quietly ahead.",
      "What truly matters is the willingness to stay honest with yourself while moving forward, one thoughtful step at a time.",
      "Being genuine while staying open to growth is one of the finest balances a person can hold.",
    ],
    closingNote:
      "I hope you never stop growing, questioning gently, and becoming an even steadier version of who you already are.",
  },

  // 11 — Chapter IV (NEW — 1/2)
  {
    kind: "chapter",
    pageNumber: "09",
    chapterNumber: "Chapter IV",
    title: "The Art of Listening",
    quote:
      "Most people listen simply to answer. The rare ones listen to understand.",
    dropCap: true,
    paragraphs: [
      "We often underestimate how rare good listening really is.",
      "In ordinary conversations, it is easy to rush toward opinions or advice. It takes far more patience to stay present, hear what someone truly means, and respond with care instead of impatience.",
      "When someone feels genuinely heard, even a brief conversation becomes lighter and more meaningful. That kind of attentiveness cannot be faked.",
    ],
  },

  // 12 — Chapter IV (NEW — 2/2)
  {
    kind: "chapter",
    pageNumber: "10",
    chapterNumber: "Chapter IV · Continued",
    title: "Thoughtful Replies",
    paragraphs: [
      "Even in brief exchanges, a thoughtful response carries warmth that lingers much longer than a hundred hurried words.",
      "That quiet attentiveness is part of why people remember your manner fondly — not because every conversation is dramatic, but because it feels sincere.",
      "There is real reassurance in speaking with someone who respects both your words and your time, and answers with honesty rather than noise.",
    ],
    closingNote:
      "Kindness often sounds remarkably like someone simply taking the time to listen properly.",
  },

  // 13 — Chapter V (NEW — 1/2)
  {
    kind: "chapter",
    pageNumber: "11",
    chapterNumber: "Chapter V",
    title: "Grace in Ordinary Days",
    quote:
      "Character is rarely shaped in grand moments alone. It lives in how we handle ordinary mornings.",
    dropCap: true,
    paragraphs: [
      "Most of life unfolds in quiet routines — responsibilities kept, small promises honoured, patience shown when nobody is keeping score.",
      "There is a steady grace in people who bring respect and thoughtfulness into everyday life, without waiting for special occasions to be kind.",
      "Consistency may not draw headlines, yet it is the foundation on which trust, peace, and quiet self-respect are built.",
    ],
  },

  // 14 — Chapter V (NEW — 2/2)
  {
    kind: "chapter",
    pageNumber: "12",
    chapterNumber: "Chapter V · Continued",
    title: "The Value of Small Things",
    paragraphs: [
      "Years from now, we rarely measure a season by its noise. We remember how calm we felt, which efforts felt honest, and who wished us well sincerely.",
      "Small courtesies, calm replies, and quiet patience shape the atmosphere around us far more than we imagine.",
      "May you never overlook the value of your own quiet consistency — it builds far more than you might realise in the moment.",
    ],
    closingNote:
      "Ordinary days handled with care often turn into the memories we appreciate most.",
  },

  // 15 — Chapter VI (1/2)
  {
    kind: "chapter",
    pageNumber: "13",
    chapterNumber: "Chapter VI",
    title: "Even From a Distance",
    quote:
      "Distance may limit the moments we share, but it doesn't have to diminish the respect we carry.",
    dropCap: true,
    paragraphs: [
      "One thing I sometimes wish were different is the distance.",
      "I am not physically available to you, and I cannot always be around to share ordinary moments, offer help, or simply be present when you need someone.",
      "Life takes people to different places, and our paths do not always make meeting simple. Yet goodwill doesn't disappear just because miles lie in between.",
    ],
  },

  // 16 — Chapter VI (2/2)
  {
    kind: "chapter",
    pageNumber: "14",
    chapterNumber: "Chapter VI · Continued",
    title: "A Thought Sent Across Miles",
    paragraphs: [
      "Still, I wanted to do something small rather than let another year begin with just a passing line.",
      "This little book is my way of sending a thoughtful wish across that distance — nothing grand, nothing expecting anything in return.",
      "I simply hope that as you turn these pages, you smile for a moment and know someone genuinely wishes good things for you.",
      "Wherever this year takes you, sincere respect travels easily without needing a nearby address.",
    ],
    closingNote: "Sometimes, the smallest gestures travel further than we can.",
  },

  // 17 — Chapter VII Wishes 01–05
  {
    kind: "wishes",
    pageNumber: "15",
    chapterNumber: "Chapter VII",
    title: "A New Year of Possibilities",
    wishes: [
      {
        number: "01",
        title: "Personal Happiness",
        text: "May you find happiness in ordinary days, not only in big achievements.",
      },
      {
        number: "02",
        title: "Professional Success",
        text: "May your efforts lead you towards the opportunities and recognition you deserve.",
      },
      {
        number: "03",
        title: "Education & Growth",
        text: "May you continue learning and discovering new possibilities.",
      },
      {
        number: "04",
        title: "Peace of Mind",
        text: "May you find clarity even when life becomes complicated.",
      },
      {
        number: "05",
        title: "Good Health",
        text: "May you have the energy and wellbeing to enjoy everything you achieve.",
      },
    ],
  },

  // 18 — Chapter VII Wishes 06–10
  {
    kind: "wishes",
    pageNumber: "16",
    chapterNumber: "Chapter VII · Continued",
    title: "More Wishes for 2027",
    wishes: [
      {
        number: "06",
        title: "Confidence",
        text: "May you never underestimate your abilities.",
      },
      {
        number: "07",
        title: "Opportunities",
        text: "May unexpected doors open at the right moments.",
      },
      {
        number: "08",
        title: "Financial Independence",
        text: "May your hard work bring stability and freedom.",
      },
      {
        number: "09",
        title: "Meaningful Relationships",
        text: "May you always be surrounded by sincere and respectful people.",
      },
      {
        number: "10",
        title: "Personal Dreams",
        text: "May the things you have been hoping for gradually become reality.",
      },
    ],
  },

  // 19 — Chapter VII Quiet Hope
  {
    kind: "chapter",
    pageNumber: "17",
    chapterNumber: "Chapter VII · A Quiet Hope",
    title: "For Everything You Have Been Hoping For",
    paragraphs: [
      "Whatever you are wishing for in your heart, whatever goals you have set quietly for yourself, and whatever dreams you haven't shared with anyone yet — I genuinely hope 2027 takes you closer to them.",
      "I hope you receive opportunities you once thought were far away.",
      "I hope your steady efforts are rewarded in ways that make you proud, and that the questions on your mind find honest, peaceful answers.",
      "And above all, I hope you always carry the confidence to step toward the life you truly want.",
    ],
    closingNote:
      "May good news find you when you least expect it, and stay longer than you hoped.",
  },

  // 20 — Chapter VIII Reminders (1/2)
  {
    kind: "reminders",
    pageNumber: "18",
    chapterNumber: "Chapter VIII",
    title: "A Few Gentle Reminders",
    intro:
      "One small thing I would wish for you this year is that you become a little kinder to yourself.",
    items: [
      "You don't have to figure everything out immediately.",
      "You don't have to be strong every single day.",
      "You are allowed to pause, rethink, change directions, and start again.",
      "Don't put unnecessary pressure on yourself.",
      "Don't compare your journey with someone else's.",
    ],
  },

  // 21 — Chapter VIII Reminders (2/2)
  {
    kind: "reminders",
    pageNumber: "19",
    chapterNumber: "Chapter VIII · Continued",
    title: "Keep Going Gently",
    items: [
      "Give yourself credit for the progress you make.",
      "Learn to say no when necessary.",
      "Make time for your own happiness.",
      "Never feel guilty for taking a break.",
      "Trust your judgement while staying open to new perspectives.",
      "Remember that growth does not need to be visible every day.",
    ],
  },

  // 22 — Chapter IX (NEW — 1/2)
  {
    kind: "chapter",
    pageNumber: "20",
    chapterNumber: "Chapter IX",
    title: "Looking Forward With Quiet Hope",
    quote:
      "A new year does not ask you to become someone else overnight. It simply offers another blank page.",
    dropCap: true,
    paragraphs: [
      "The turn of a calendar never promises that every single day will be effortless. There will still be mornings that feel uncertain, plans that shift, and lessons that arrive unexpectedly.",
      "Yet there is quiet comfort in beginning again — carrying forward what strengthened you, and gently leaving behind what weighed you down.",
      "Every fresh chapter gives us space to breathe, reconsider gently, and choose what deserves our energy most.",
    ],
  },

  // 23 — Chapter IX (NEW — 2/2)
  {
    kind: "chapter",
    pageNumber: "21",
    chapterNumber: "Chapter IX · Continued",
    title: "At Your Own Pace",
    paragraphs: [
      "May you enter 2027 without feeling hurried by anyone else's timeline. Let your progress be steady, your rest be unhurried, and your confidence deepen naturally.",
      "Some of the finest things in life arrive quietly, right when we keep showing up with patience and sincerity.",
      "Celebrate the small victories along the way — they are proof that you are moving forward even when the road feels long.",
    ],
    closingNote:
      "Here is to a year that feels lighter, clearer, and genuinely yours.",
  },

  // 24 — Chapter X Final Letter (1/2)
  {
    kind: "letter",
    pageNumber: "22",
    salutation: "Sharfa Ma'am,",
    paragraphs: [
      "I don't know what this year will bring, and none of us can predict exactly how the coming months will unfold.",
      "But I sincerely hope that 2027 becomes a beautiful chapter in your life.",
      "I hope you get everything you have been working towards, everything you have been waiting for, and even some wonderful things you haven't imagined yet.",
      "Keep your sincerity. Keep your curiosity. Keep your thoughtful nature. Keep learning, growing, and becoming the person you want to be.",
    ],
  },

  // 25 — Chapter X Final Letter (2/2)
  {
    kind: "letter",
    pageNumber: "23",
    paragraphs: [
      "Whenever life feels a little overwhelming, remember that you don't have to have everything figured out at once.",
      "I may not be physically present because of the distance, but through this small book, I simply wanted to send a little warmth and happiness your way.",
      "This is not a grand gift — just a few pages, honest appreciation, and genuine goodwill from my side. Thank you for being the person you are.",
    ],
    boldLine: "Happy New Year, Sharfa Ma'am.",
    signOff: "With respect and warm wishes,",
    author: "Aryan",
  },

  // 26 — Closing 2027 Spread
  {
    kind: "closing",
    year: "2027",
    lines: [
      "A year of possibilities.",
      "A year of growth.",
      "A year of happiness.",
    ],
    headline: "Happy New Year, Sharfa Ma'am.",
    subline: "A little wish, from Aryan.",
  },

  // 27 — Back Leather Cover
  {
    kind: "back-cover",
    year: "2027",
    note: "Crafted with respect and warm wishes.",
  },
];
