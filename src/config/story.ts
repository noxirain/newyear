export interface ChapterMeta {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  surface: "dark" | "ivory";
}

export interface WishItem {
  number: string;
  title: string;
  text: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "chapter-1",
    number: "01",
    shortTitle: "Quiet Strength",
    title: "A Quiet Kind of Strength",
    surface: "ivory",
  },
  {
    id: "chapter-2",
    number: "02",
    shortTitle: "Thoughtful Intelligence",
    title: "Intelligence That Speaks Through Actions",
    surface: "dark",
  },
  {
    id: "chapter-3",
    number: "03",
    shortTitle: "Being Genuine",
    title: "The Beauty of Being Genuine",
    surface: "ivory",
  },
  {
    id: "chapter-4",
    number: "04",
    shortTitle: "From a Distance",
    title: "Even From a Distance",
    surface: "dark",
  },
  {
    id: "chapter-5",
    number: "05",
    shortTitle: "Possibilities",
    title: "A New Year Full of Possibilities",
    surface: "ivory",
  },
  {
    id: "chapter-6",
    number: "06",
    shortTitle: "Gentle Reminders",
    title: "A Few Gentle Reminders",
    surface: "ivory",
  },
  {
    id: "final-chapter",
    number: "07",
    shortTitle: "A Wish From Aryan",
    title: "A Little Wish From Aryan",
    surface: "dark",
  },
];

export const STORY = {
  opening: {
    eyebrow: "A New Chapter Begins",
    line: "A little letter, written with appreciation.",
    forLabel: "For Sharfa Ma'am",
    year: "2027",
    author: "Aryan",
    cta: "Open Your Letter",
    skip: "Skip intro",
  },

  chapter1: {
    quote:
      "Some people make an impression without ever trying to be the centre of attention.",
    paragraphs: [
      "There is something genuinely admirable about people who never feel the need to prove themselves.",
      "Sharfa Ma'am, one of the things I appreciate about you is the way you carry yourself. You don't need to be the loudest person in a room to leave an impression.",
      "There is a certain calmness in your communication, a simplicity in your approach, and a sincerity that becomes noticeable even through ordinary conversations.",
      "You make conversations feel easy and respectful — never forced, never hurried. That kind of composure is rarer than most people realise.",
      "What I find especially meaningful is that your personality doesn't seem built around seeking attention. You simply remain yourself, and that itself is a quiet, lasting quality.",
    ],
    closingLine:
      "True presence is not always about being noticed. Sometimes, it is simply about being remembered for how you make others feel.",
    traits: [
      "Sincerity",
      "Calm Presence",
      "Respectful Words",
      "Quiet Confidence",
      "Natural Simplicity",
    ],
  },

  chapter2: {
    quote:
      "Real intelligence is not just about knowing more; it is about understanding better.",
    paragraphs: [
      "One thing I genuinely respect is the way you seem to approach situations with thoughtfulness.",
      "Not every situation requires an immediate reaction. Sometimes it requires listening carefully, understanding what is actually being said, and giving things the time they deserve.",
      "Intelligence is rarely only about facts or academic knowledge. Much of it lives in practical judgement, emotional awareness, patience before speaking, and knowing when silence communicates more than words.",
      "I appreciate your sense of responsibility and your clear awareness of boundaries. Those aren't small traits — they reflect real maturity.",
      "And I hope you continue developing that strength, because there is always something new to learn and another perspective worth understanding, no matter how much we already know.",
    ],
    pillars: [
      {
        label: "Judgement",
        detail: "Taking a breath before reacting, weighing situations clearly.",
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
        detail: "Remaining open to learning, unlearning, and growing further.",
      },
    ],
  },

  chapter3: {
    quote:
      "Being yourself is a quiet strength in a world that constantly asks people to become someone else.",
    paragraphs: [
      "It takes quiet confidence to remain genuine when so much around us encourages performance.",
      "From what I have seen, your words feel sincere rather than rehearsed. You value mutual respect, understand personal boundaries, and treat people with straightforward consideration.",
      "There is reliability in that kind of honesty. You don't need to pretend to be someone else, and you appreciate meaningful, unhurried communication over empty noise.",
      "Of course, no one is meant to be finished or flawless.",
    ],
    balancedNote:
      "Like everyone else, there will always be things to learn, habits to improve, and new perspectives to discover. I hope you never stop growing, questioning yourself, and becoming an even stronger version of who you already are.",
  },

  chapter4: {
    quote:
      "Distance may limit the moments we share, but it doesn't have to diminish the respect we carry.",
    paragraphs: [
      "One thing I sometimes wish were different is the distance.",
      "I am not physically available to you, and I cannot always be around to share ordinary moments, offer help, or simply be present when you need someone.",
      "Life has taken us to different places, and our paths may not always allow us to meet.",
      "Still, I wanted to do something small rather than let another year begin with just an ordinary greeting.",
      "This little experience is my way of sending a thoughtful wish across that distance.",
      "It isn't something extraordinary, and it doesn't need to be.",
      "I simply hope that when you see this, you smile for a moment and feel that someone genuinely wishes good things for you.",
    ],
    closingLine: "Sometimes, the smallest gestures travel further than we can.",
  },

  chapter5: {
    quote:
      "May the coming year bring you closer to everything you have quietly been working towards.",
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
    ] as WishItem[],
    specialHeading: "For Everything You Have Been Hoping For",
    specialParagraphs: [
      "Whatever you are wishing for in your heart, whatever goals you have set quietly for yourself, and whatever dreams you haven't shared with anyone yet — I genuinely hope this year takes you closer to them.",
      "I hope you receive opportunities you once thought were far away.",
      "I hope your efforts are rewarded.",
      "I hope you find answers to the questions that have been on your mind.",
      "And most importantly, I hope you never lose the confidence to pursue the life you want.",
    ],
  },

  chapter6: {
    intro:
      "One small thing I would wish for you this year is that you become a little kinder to yourself.",
    leadParagraphs: [
      "You don't have to figure everything out immediately.",
      "You don't have to be strong every single day.",
      "You are allowed to pause, rethink, change directions, and start again.",
      "Keep your standards, protect your peace, and never forget that your own happiness deserves attention too.",
    ],
    reminders: [
      "Don't put unnecessary pressure on yourself.",
      "Don't compare your journey with someone else's.",
      "Give yourself credit for the progress you make.",
      "Learn to say no when necessary.",
      "Make time for your own happiness.",
      "Never feel guilty for taking a break.",
      "Continue learning and improving.",
      "Trust your judgement while staying open to new perspectives.",
      "Remember that growth does not need to be visible every day.",
    ],
  },

  finalChapter: {
    salutation: "Sharfa Ma'am,",
    paragraphs: [
      "I don't know what this year will bring, and none of us can predict exactly how the coming months will unfold.",
      "But I sincerely hope that 2027 becomes a beautiful chapter in your life.",
      "I hope you get everything you have been working towards, everything you have been waiting for, and even some wonderful things you haven't imagined yet.",
      "Keep your sincerity. Keep your curiosity. Keep your thoughtful nature. Keep learning, growing, and becoming the person you want to be.",
      "And whenever life feels a little overwhelming, remember that you don't have to have everything figured out at once.",
      "I may not be physically present because of the distance, but through this small effort, I simply wanted to send a little happiness your way.",
      "This is not a grand gift. Just a few words, some thoughts, and a genuine wish from my side.",
      "Thank you for being the person you are.",
      "Wishing you a wonderful, peaceful, successful, and truly beautiful 2027.",
    ],
    boldLine: "Happy New Year, Sharfa Ma'am.",
    signOff: "With respect and warm wishes,",
    author: "Aryan",
  },

  closing: {
    year: "2027",
    lines: [
      "A year of possibilities.",
      "A year of growth.",
      "A year of happiness.",
    ],
    headline: "Happy New Year, Sharfa Ma'am.",
    subline: "A little wish, from Aryan.",
    restart: "Read from the beginning",
  },
} as const;
