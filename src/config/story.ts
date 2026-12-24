export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  title: string;
  theme: "light" | "parchment" | "night";
}

export interface WishItem {
  number: string;
  title: string;
  paragraphs: string[];
}

export interface MemoryMoment {
  id: "library" | "file" | "gate" | "pathway" | "campus" | "station" | "train";
  step: string;
  title: string;
  caption: string;
}

export const STORY_CHAPTERS: ChapterMeta[] = [
  {
    id: "book-opening",
    number: "Prologue",
    label: "Opening Page",
    title: "A Little Light, A New Beginning",
    theme: "parchment",
  },
  {
    id: "chapter-1",
    number: "Chapter I",
    label: "Morning Light",
    title: "Some People Feel Like Morning Light",
    theme: "light",
  },
  {
    id: "chapter-2",
    number: "Chapter II",
    label: "Two Ordinary Days",
    title: "Two Ordinary Days, One Beautiful Memory",
    theme: "parchment",
  },
  {
    id: "chapter-3",
    number: "Chapter III",
    label: "Quiet Strength",
    title: "The Strength Behind Your Quiet Nature",
    theme: "light",
  },
  {
    id: "chapter-4",
    number: "Chapter IV",
    label: "Across Distance",
    title: "Even Across Distance, Good Wishes Travel",
    theme: "night",
  },
  {
    id: "chapter-5",
    number: "Chapter V",
    label: "Your 2027",
    title: "May 2027 Be Kind to You",
    theme: "light",
  },
  {
    id: "chapter-6",
    number: "Chapter VI",
    label: "Be Kind to Yourself",
    title: "Remember to Be Kind to Yourself",
    theme: "parchment",
  },
  {
    id: "duas",
    number: "Duas",
    label: "Sincere Duas",
    title: "A Few Sincere Duas for Your New Year",
    theme: "night",
  },
  {
    id: "final-letter",
    number: "Letter",
    label: "Final Letter",
    title: "Before This Little Story Ends...",
    theme: "parchment",
  },
  {
    id: "celebration",
    number: "2027",
    label: "New Beginning",
    title: "Happy New Year 2027",
    theme: "night",
  },
];

export const STORY_CONTENT = {
  intro: {
    eyebrow: "A little something, made with respect and warm wishes.",
    envelopePreview: "For Sharfa Ma’am",
    belowText: "Before 2027 begins, I wanted to leave you with a few words.",
    ctaButton: "Open your little story",
    skipLabel: "Skip introduction",
    letterGreeting: "Dear Sharfa Ma’am,",
    letterBody: [
      "As 2026 gently makes way for a new year, I put together a quiet little keepsake for you.",
      "Nothing grand, nothing complicated — just a few remembered moments, sincere appreciation, and warm duas for the year ahead.",
    ],
  },
  bookOpening: {
    coverLineTop: "A LITTLE LIGHT",
    coverLineMain: "A NEW BEGINNING",
    coverDedication: "A New Year Letter for Sharfa Ma’am",
    coverYear: "2027",
    firstPageParagraphs: [
      "Not every meaningful story begins with a grand moment.",
      "Some begin with an ordinary day, a simple conversation, and a kindness that stays in memory much longer than expected.",
    ],
    prompt: "Turn the page. There is a little more I’d like to say.",
  },
  chapterOne: {
    openingQuote:
      "Some people bring calm into a room without ever asking for attention.",
    paragraphs: [
      "There are people whose presence does not need a grand introduction.",
      "They are remembered through the way they speak, the way they listen, and the little things they do without expecting anyone to notice.",
      "Sharfa Ma’am, I think you are one of those people.",
      "One thing I genuinely appreciate about you is your sincerity.",
      "There is something meaningful about people who do not feel the need to pretend to be someone else. People who communicate naturally, respect others and carry themselves with quiet confidence.",
      "From our limited conversations, I have noticed that you have a thoughtful way of responding. You do not need to make every conversation extraordinary. Sometimes a simple, sensible response is enough to leave a good impression.",
      "I also appreciate the way you seem to approach responsibilities.",
      "Life is not always straightforward. There are situations that require patience, decisions that require maturity, and moments when remaining calm is more valuable than reacting immediately.",
      "These are qualities worth appreciating.",
      "I hope you never underestimate the value of these small characteristics.",
      "Because intelligence is not only about knowing many things. Sometimes it is about understanding situations, choosing words carefully, respecting different perspectives and knowing when to listen.",
      "And sincerity?",
      "Sincerity is something that people may not always express openly, but they remember it.",
    ],
    closingQuote: "Quiet character often leaves the loudest impression.",
  },
  chapterTwo: {
    openingQuote:
      "Sometimes, ordinary moments become meaningful simply because of the people we share them with.",
    paragraphs: [
      "I still remember those two days at college.",
      "It was after we had already completed our college journey. Like many students, I had returned to campus to complete some formalities and collect my certificates.",
      "That morning, I had gone to the library for my no-dues form.",
      "After finishing the work, I walked outside with my file in my hand.",
      "Near the college gate, I noticed you standing with your file, asking the guard whether the concerned teacher had arrived.",
      "The teacher had not arrived yet.",
      "I paused for a moment and wondered whether you were also there for the same work.",
      "So I gathered a little courage and approached you.",
      "I asked whether you also needed your no-dues form signed.",
      "It was a very simple conversation.",
      "Nothing extraordinary happened.",
      "But sometimes, a small conversation is enough to make two strangers feel a little less unfamiliar.",
      "We started looking for the concerned person, moving between offices, asking questions and trying to understand how the remaining work could be completed.",
      "Unfortunately, the formalities could not be completed that day.",
      "Before leaving, you took my phone number and mentioned that we could inform each other if we found the teacher.",
      "The next day, we met again.",
      "This time, you had come with your sister.",
      "Together, we continued the remaining work, collected the necessary signatures and finally completed the formalities.",
      "A task that had seemed difficult the previous day was now finished.",
      "After everything was completed, I accompanied you to the railway station so you could return home.",
      "It was a normal goodbye.",
      "No dramatic conversation. No extraordinary moment.",
      "Just a respectful farewell.",
      "But that was the last time we met in person.",
      "Sometimes, we do not realise the importance of an ordinary day until it becomes a memory.",
      "And perhaps that is why I remember those two days.",
      "Not because something extraordinary happened, but because the simplicity of those moments made them memorable.",
    ],
    closingQuote:
      "Some memories are not made of extraordinary events. They are made of ordinary moments that stay with us.",
    timeline: [
      {
        id: "library",
        step: "01",
        title: "An Old College Library",
        caption: "Morning quiet, a signed no-dues form, and the last formalities of campus life.",
      },
      {
        id: "file",
        step: "02",
        title: "A File & Signed Papers",
        caption: "Carrying folders of paperwork between counters, hoping everything would align.",
      },
      {
        id: "gate",
        step: "03",
        title: "The Quiet College Gate",
        caption: "Asking the guard whether the concerned teacher had arrived — where a simple conversation began.",
      },
      {
        id: "pathway",
        step: "04",
        title: "Between College Offices",
        caption: "Walking the familiar campus pathways, checking one department after another.",
      },
      {
        id: "campus",
        step: "05",
        title: "The Following Afternoon",
        caption: "Returning the next day with your sister, gathering the remaining signatures together.",
      },
      {
        id: "station",
        step: "06",
        title: "The Railway Station",
        caption: "Walking towards the platform once all the documents were finally in hand.",
      },
      {
        id: "train",
        step: "07",
        title: "A Departing Train",
        caption: "A simple, respectful goodbye that quietly turned into a lasting memory.",
      },
    ] as MemoryMoment[],
  },
  chapterThree: {
    openingQuote:
      "Strength is not always about being the strongest voice in the room. Sometimes it is about knowing how to remain thoughtful when life becomes difficult.",
    paragraphs: [
      "One thing I have come to appreciate is that strength does not always look like confidence displayed openly.",
      "Sometimes, it looks like patience.",
      "Sometimes, it looks like taking responsibility without making a show of it.",
      "Sometimes, it is simply the ability to deal with an unexpected situation without losing one’s sense of balance.",
      "I believe these quieter qualities deserve appreciation.",
      "You seem to have a thoughtful approach towards things.",
      "There is value in someone who considers their responsibilities, understands boundaries, respects others and does not rush unnecessarily into every situation.",
      "I also hope you continue developing the qualities that make you who you are.",
      "Keep asking questions.",
      "Keep learning.",
      "Keep exploring new opportunities.",
      "Never feel that you have to stop growing simply because you have already achieved something.",
      "And remember, being thoughtful does not mean you must always have the perfect answer.",
      "Being responsible does not mean carrying everything alone.",
      "Being patient does not mean ignoring your own needs.",
      "Give yourself room to learn, make mistakes, reconsider decisions and begin again.",
      "I hope you become even more confident in your own abilities as time goes on.",
    ],
    closingQuote:
      "May your patience remain your strength, and may your confidence grow with every new chapter.",
  },
  chapterFour: {
    paragraphs: [
      "One thing I sometimes wish were different is the distance.",
      "Life has taken us into different places, and I am not physically nearby.",
      "I cannot always be present to share a moment, offer a helping hand, or personally wish you well when something important happens.",
      "We do not meet regularly, and most of our communication happens through occasional messages or phone calls.",
      "But I wanted to create something small instead of allowing distance to become a reason to leave these good wishes unexpressed.",
      "This little experience is my way of sending you a few thoughtful words from wherever I am.",
      "It is not a grand gift.",
      "It is not something that requires anything in return.",
      "It is simply a small attempt to make you smile, remind you that your good qualities are appreciated and wish you a beautiful year ahead.",
      "Sometimes, we cannot be present in someone’s everyday life, but we can still genuinely hope that their days are becoming better.",
      "And that is exactly what I wish for you.",
      "May the distance never make you feel that people cannot sincerely wish you well.",
    ],
    closingQuote:
      "Distance may separate places, but sincere good wishes do not need a nearby address.",
  },
  chapterFive: {
    opening: [
      "A new year is not a promise that everything will suddenly become easy.",
      "It is another opportunity to begin with hope, make better choices, learn new things and move a little closer to the life we want.",
      "And for you, I genuinely hope 2027 brings many beautiful opportunities.",
    ],
    wishes: [
      {
        number: "01",
        title: "Your dreams and ambitions",
        paragraphs: [
          "I hope the efforts you are putting into your goals slowly turn into achievements.",
          "May the doors you have been waiting for open at the right time.",
          "May you find opportunities that recognise your abilities and allow you to grow.",
        ],
      },
      {
        number: "02",
        title: "Your teaching career aspirations",
        paragraphs: [
          "I remember you mentioning your preparation for a state government teaching position.",
          "I genuinely hope 2027 brings encouraging progress in that direction.",
          "May your preparation become stronger, your understanding deeper and your confidence greater.",
          "I hope you get an opportunity to do the work you genuinely wish to do.",
          "And if the journey takes longer than expected, I hope you never mistake a delay for failure.",
        ],
      },
      {
        number: "03",
        title: "Your confidence",
        paragraphs: [
          "May you believe in your abilities even on the days when results are not immediately visible.",
          "Do not compare your journey unnecessarily with someone else’s.",
          "Your timeline is your own.",
        ],
      },
      {
        number: "04",
        title: "Your peace",
        paragraphs: [
          "I hope you find time for yourself.",
          "Time to rest. Time to think. Time to enjoy small things without constantly worrying about the next responsibility.",
          "You deserve peaceful days too.",
        ],
      },
      {
        number: "05",
        title: "Your family",
        paragraphs: [
          "May your family remain happy, healthy and surrounded by peace.",
          "May your home be filled with understanding, kindness and beautiful moments.",
        ],
      },
      {
        number: "06",
        title: "Your personal growth",
        paragraphs: [
          "May you discover new interests, develop new skills, explore new possibilities and become more confident in expressing your thoughts.",
          "May every experience teach you something valuable.",
        ],
      },
      {
        number: "07",
        title: "Unexpected happiness",
        paragraphs: [
          "And finally, I hope life surprises you with beautiful things you were not even expecting.",
          "Some opportunities. Some good news. Some unexpected reasons to smile.",
          "Some moments that remind you how beautiful life can be.",
        ],
      },
    ] as WishItem[],
    closingQuote:
      "May the things you quietly pray for become beautiful parts of your reality.",
  },
  chapterSix: {
    paragraphs: [
      "There is something else I would like to wish for you in the coming year.",
      "I hope you always remain considerate towards others, but never forget to be considerate towards yourself.",
      "You do not always need to have everything figured out.",
      "You do not always need to be strong.",
      "You do not need to make every decision perfectly.",
      "Sometimes, taking a break is also productive.",
      "Sometimes, changing your mind is also a sign of growth.",
      "Sometimes, accepting that something is difficult is more courageous than pretending that everything is easy.",
      "I hope you learn to celebrate your smaller achievements instead of waiting only for the biggest milestones.",
      "I hope you give yourself credit for the effort that nobody else sees.",
      "I hope you never underestimate how far patience and consistency can take you.",
      "And most importantly, I hope you never feel pressured to become someone else just to meet somebody else’s expectations.",
      "Keep improving, keep learning, but do it at your own pace.",
      "You deserve the same kindness you offer to the people around you.",
    ],
    closingQuote:
      "Grow at your own pace. Even the most beautiful gardens do not bloom overnight.",
  },
  duas: {
    heading: "A Few Sincere Duas for Your New Year",
    arabicGreeting: "كُلُّ عَامٍ وَأَنْتِ بِخَيْرٍ",
    arabicMeaning: "Wishing you well every year.",
    lines: [
      "May Allah bless your new year with peace, happiness and countless reasons to be grateful.",
      "May Allah make your difficult paths easier and guide you towards what is best for you.",
      "May He bless your efforts, strengthen your patience and grant you success in the things you are working towards.",
      "May your knowledge increase, your understanding deepen and your confidence grow.",
      "May your family remain protected, happy and healthy.",
      "May your home always be filled with peace, love and barakah.",
      "May Allah protect you from unnecessary worries, disappointments and difficulties.",
      "May He grant you opportunities that are good for your present and your future.",
      "May every sincere dua find its way towards an answer that is best for you.",
      "And may you always find reasons to smile, even on ordinary days.",
    ],
    ameen: "Ameen.",
    greeting: "Happy New Year 2027, Sharfa Ma’am.",
  },
  finalLetter: {
    title: "Before This Little Story Ends...",
    salutation: "Sharfa Ma’am,",
    paragraphs: [
      "As 2026 comes to an end, I simply wanted to wish you something more meaningful than a routine New Year greeting.",
      "I wanted to say that I genuinely appreciate the kind of person you seem to be.",
      "Our interactions have never been about meeting every day or having endless conversations. They have mostly been small exchanges, occasional calls and a few memories from college.",
      "Still, some qualities are easy to notice even through limited interactions.",
      "Your sincerity, thoughtful nature, calm communication and the way you approach things are qualities I genuinely respect.",
      "I hope you continue to grow without losing the simplicity that makes you who you are.",
      "I hope you achieve the things you have been working towards.",
      "I hope you find the right opportunities, meet good people, discover new possibilities and experience many moments of happiness.",
      "I also hope that whenever life becomes a little difficult, you remember that every phase is temporary and every new day offers another opportunity.",
      "Please keep taking care of yourself.",
      "Do not forget to appreciate your own efforts.",
      "And never underestimate the value of the person you are becoming.",
      "I wish you everything you genuinely want from life, and even more beautiful things that you may not have imagined yet.",
      "I know I am not physically nearby, and I cannot personally be present for every occasion. So I thought I would send these little words instead.",
      "This small creation is just my humble attempt to make you smile and let you begin the new year with a little warmth.",
      "No expectations, no grand words, just genuine respect and good wishes.",
      "May 2027 be gentle with you.",
      "May your efforts bring success.",
      "May your heart remain peaceful.",
      "And may Allah bless every step of your journey.",
    ],
    boldGreeting: "Happy New Year 2027, Sharfa Ma’am.",
    closingLine: "With respect and sincere duas,",
  },
  celebration: {
    toasts: [
      "Here is to new beginnings.",
      "Here is to beautiful opportunities.",
      "Here is to answered duas.",
      "Here is to a year filled with peace, growth and happiness.",
    ],
    headline: "HAPPY NEW YEAR 2027",
    recipient: "Sharfa Ma’am",
    wish: "May this year bring you everything your heart sincerely wishes for.",
    ameen: "Ameen.",
    readAgain: "Read This Little Letter Again",
    backToStart: "Back to the beginning",
  },
} as const;
