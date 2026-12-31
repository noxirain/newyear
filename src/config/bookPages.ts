export interface QuoteBlock {
  text: string;
  source: string;
}

export interface NumberedLesson {
  number: string;
  heading: string;
  lines: string[];
}

export interface MonthWish {
  month: string;
  wish: string;
}

export interface OpenWhenCard {
  prompt: string;
  message: string;
}

export interface ChapterMeta {
  chapterNumber: number;
  title: string;
  firstPageIndex: number;
}

export type BookPageData =
  | {
      kind: "stanzas";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart?: boolean;
      quote?: QuoteBlock;
      stanzas: string[][];
    }
  | {
      kind: "lessons";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart?: boolean;
      quote?: QuoteBlock;
      introStanzas?: string[][];
      lessons: NumberedLesson[];
      outroStanzas?: string[][];
    }
  | {
      kind: "duas";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart: true;
      quote: QuoteBlock;
      introStanza: string[];
      duas: string[][];
    }
  | {
      kind: "months";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart: true;
      wishes: MonthWish[];
    }
  | {
      kind: "open-when";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart: true;
      cards: OpenWhenCard[];
    };

export const BOOK_PAGES: BookPageData[] = [
  // =========================================================================
  // CHAPTER 1: Before We Begin
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 1,
    chapterTitle: "Before We Begin",
    isChapterStart: true,
    stanzas: [
      ["Dear Sharfa Ma'am,"],
      [
        "Some words are easy to say.",
        "We say them every day, without thinking.",
        "\"Good morning.\" \"How are you?\" \"Thank you.\"",
      ],
      [
        "But some words are different.",
        "They stay quiet in the heart for a long time.",
        "They wait for the right day.",
        "They wait for a little courage.",
      ],
      [
        "Today is a new year.",
        "So I thought, maybe this is the right day.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 1,
    chapterTitle: "Before We Begin",
    stanzas: [
      [
        "I am not very good at writing.",
        "I do not know big and difficult words.",
        "Maybe some lines will be very simple.",
        "But every line is true, and every line is mine to give.",
      ],
      [
        "So please read slowly.",
        "There is no hurry.",
        "This little book was made only for you.",
      ],
      [
        "I thought about how to give you this.",
        "A message gets lost under other messages.",
        "Spoken words come out in the wrong order,",
        "at least when I am the one speaking.",
      ],
      [
        "A book waits.",
        "It does not interrupt you.",
        "You can open it on a busy day or a quiet night,",
        "read one page, and come back for the next.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 1,
    chapterTitle: "Before We Begin",
    stanzas: [
      [
        "Some pages are about what I have felt.",
        "Some are about what I have seen in you.",
        "Some are small pieces of advice,",
        "and some are prayers.",
      ],
      [
        "Take what feels right to you.",
        "Leave what does not.",
      ],
      [
        "You will not find perfect English here.",
        "You will not find a poet either.",
      ],
      [
        "You will find someone who sat down,",
        "thought about what is good in another person,",
        "and tried to put it into words",
        "before the chance slipped away.",
      ],
      [
        "People often wait for a big reason",
        "to tell someone they matter.",
        "A farewell. A hard day. A goodbye.",
      ],
      [
        "I did not want to wait for any of those.",
        "An ordinary day is a fine day for gratitude,",
        "and the first day of a year is even better.",
      ],
      ["So turn the page whenever you are ready."],
    ],
  },

  // =========================================================================
  // CHAPTER 2: The First Time
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 2,
    chapterTitle: "The First Time",
    isChapterStart: true,
    stanzas: [
      [
        "I am not someone who opens up easily.",
        "I keep many things inside me.",
        "I think a lot and say a little.",
        "Many times I want to speak, and then I stop.",
        "I think, \"Will they understand? Will they laugh? Will they care?\"",
        "And so I stay quiet.",
      ],
      [
        "But with you, something was different.",
        "I did not notice it on the first day.",
        "It came slowly, like morning comes.",
        "First a little light, then a little more,",
        "and then suddenly the whole sky is bright.",
      ],
      [
        "For the first time, I felt comfortable.",
        "For the first time, I talked so much with someone.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 2,
    chapterTitle: "The First Time",
    stanzas: [
      [
        "I did not have to plan every sentence.",
        "I did not have to act like someone else.",
        "I could say a small thing, and it was heard.",
        "I could say a silly thing, and it was okay.",
        "I could just be me.",
      ],
      [
        "For some people, talking is nothing.",
        "For me, it is a very big thing.",
        "It means my heart felt safe.",
        "And a safe place is not easy to find.",
      ],
      [
        "Before this, my talks were mostly short.",
        "\"Yes.\" \"No.\" \"I am fine.\"",
        "Three small doors, and all of them closed.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 2,
    chapterTitle: "The First Time",
    stanzas: [
      [
        "With you, the answers became longer.",
        "One topic became two, and two became many.",
        "Sometimes the talk was about something important.",
        "Sometimes it was about nothing at all.",
        "Even the \"nothing\" felt nice.",
      ],
      [
        "I did not know I had so many words.",
        "Maybe they were always there,",
        "waiting for someone who would not hurry them.",
      ],
      [
        "So if I talk too much,",
        "now you know the reason.",
        "A person who was quiet for long",
        "has a lot saved up.",
      ],
      [
        "Thank you for your patience.",
        "Thank you for not making me feel strange.",
        "You may not remember those moments.",
        "I do.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 3: Your Nature
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 3,
    chapterTitle: "Your Nature",
    isChapterStart: true,
    quote: {
      text: "How far that little candle throws his beams!\nSo shines a good deed in a naughty world.",
      source: "William Shakespeare, The Merchant of Venice",
    },
    stanzas: [
      [
        "If someone asks me what is special about you,",
        "I will not talk about big things.",
        "I will talk about the small ones.",
      ],
      [
        "You have a kind heart.",
        "The quiet kind, that helps without making noise.",
        "It does not ask for claps.",
        "It does not keep a count.",
      ],
      [
        "You see good in people,",
        "sometimes even before they show it.",
      ],
      [
        "You speak with care.",
        "You know that words can heal,",
        "and words can also hurt.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 3,
    chapterTitle: "Your Nature",
    stanzas: [
      [
        "You listen.",
        "Not only to reply, but to understand.",
        "And when someone is truly heard,",
        "their heart becomes a little lighter.",
      ],
      [
        "You are soft, but soft does not mean small.",
        "It takes strength to stay gentle",
        "in a world that is often hard.",
      ],
      [
        "The world has many loud people.",
        "It has many clever people.",
        "It needs more good people, like you.",
      ],
      [
        "Please do not let anyone make you think",
        "that your kindness is a weakness.",
        "It is one of the best things about you.",
      ],
      [
        "There is a simplicity in you.",
        "You do not need to act big to be noticed.",
        "You can be plain and still be special.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 3,
    chapterTitle: "Your Nature",
    stanzas: [
      [
        "When someone is in trouble,",
        "your heart moves before your mind makes a list of reasons.",
      ],
      [
        "You give people a chance.",
        "You forgive more easily than many.",
        "You would rather think well of someone",
        "than think badly and be wrong.",
      ],
      [
        "Good manners are easy when others are watching.",
        "Real nature shows in ordinary moments:",
        "in the tone used when one is tired,",
        "in patience when something is asked twice,",
        "in how a small person is treated.",
      ],
      [
        "This is the part of you I wanted to write about.",
        "Faces change with time.",
        "Clothes and styles change every season.",
        "A good nature grows deeper with the years.",
        "It is the kind of thing",
        "people remember long after they forget everything else.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 4: My Respect
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 4,
    chapterTitle: "My Respect",
    isChapterStart: true,
    stanzas: [
      [
        "Respect is not only standing up,",
        "or saying \"Ma'am\" before and after.",
      ],
      [
        "Real respect lives in small places.",
        "It is in how I speak to you.",
        "It is in how I speak about you when you are not there.",
        "It is in understanding your limits,",
        "your time, your silence and your choice.",
      ],
      [
        "My respect for you was not asked for.",
        "You did not have to demand it.",
        "Your behaviour earned it, day by day.",
      ],
      [
        "I may make mistakes.",
        "I may not always say things the right way.",
        "If any word of mine has ever hurt you,",
        "I am truly sorry.",
        "It was never what my heart wanted.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 4,
    chapterTitle: "My Respect",
    stanzas: [
      [
        "One thing I can promise:",
        "my wish for you will always be a good one.",
        "Near or far, busy or free,",
        "I will think of you with respect.",
      ],
      [
        "Respect also means giving space.",
        "I do not need an answer to every message.",
        "I do not need your time when you have none to give.",
        "Your family, your work and your rest come first,",
        "and that is how it should be.",
      ],
      [
        "Respect means that your \"no\" is safe with me.",
        "You will never have to explain it twice.",
      ],
      [
        "It means I will not share what you told me in trust.",
        "What was said softly stays softly with me.",
      ],
      [
        "It means that if we do not agree,",
        "I will still speak gently.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 4,
    chapterTitle: "My Respect",
    stanzas: [
      [
        "Some people respect others",
        "only while they are getting something.",
        "I want mine to be the kind",
        "that stays the same on every day.",
      ],
      [
        "I also respect the things I do not know about you.",
        "Every person carries stories",
        "that others never hear,",
        "worries they hide behind a normal face,",
        "efforts that nobody claps for.",
      ],
      [
        "So I will not pretend",
        "that I understand everything about your life.",
        "I will only remember",
        "that you are a whole person,",
        "with your own choices and your own road.",
      ],
      ["And those choices are yours to make."],
    ],
  },

  // =========================================================================
  // CHAPTER 5: How Lucky I Am
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 5,
    chapterTitle: "How Lucky I Am",
    isChapterStart: true,
    stanzas: [
      [
        "We meet so many people in life.",
        "Some pass like cars on a road.",
        "We see them, and then we forget.",
      ],
      ["Some stay for a while and teach us a lesson."],
      [
        "And a few, very few,",
        "come like a soft breeze on a hot day.",
        "They do not make noise.",
        "They do not change everything at once.",
        "But because of them, we breathe a little easier.",
      ],
      ["You are one of those few for me."],
      [
        "I did not plan to meet someone like you.",
        "Some good things are not planned by us.",
        "They are written by the One who plans best.",
      ],
      [
        "Because of you, I learned",
        "that it is okay to speak.",
        "That not every ear is closed.",
        "That good people are still here.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 5,
    chapterTitle: "How Lucky I Am",
    stanzas: [
      [
        "How lucky I am.",
        "Not because life became perfect,",
        "but because in this imperfect life,",
        "I met a person with a clean heart.",
      ],
      ["Alhamdulillah for that."],
      [
        "Luck is a strange thing.",
        "People look for it in money,",
        "in marks, in big chances.",
      ],
      ["I found some of mine in a conversation."],
      [
        "To have one person you can speak to",
        "without fear of being laughed at",
        "is a blessing many people are still waiting for.",
      ],
      [
        "I do not want to hold this blessing too tightly.",
        "A bird in a closed fist cannot sing.",
        "You have your own life and your own people,",
        "and I am happy that you do.",
      ],
      [
        "I only want to be thankful while I can say it.",
        "We often understand the value of a person very late.",
        "We say the best words when the chance is gone.",
        "I did not want to do that.",
      ],
      [
        "So I am saying it today, simply:",
        "I am glad that our paths crossed.",
        "Whatever comes next,",
        "that will remain a good part of my story.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 6: One Honest Thing
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 6,
    chapterTitle: "One Honest Thing",
    isChapterStart: true,
    quote: {
      text: "Love all, trust a few, do wrong to none.",
      source: "William Shakespeare, All's Well That Ends Well",
    },
    stanzas: [
      [
        "Ma'am, a person who wishes you well",
        "will not only say sweet things.",
        "So let me say one honest thing, softly.",
      ],
      [
        "I feel you need to grow a little stronger",
        "for the world we live in today.",
      ],
      [
        "You are very simple.",
        "You are very innocent.",
        "These are beautiful things in a heart.",
        "But today's world does not always",
        "treat them with care.",
      ],
      [
        "You believe people quickly.",
        "You think, \"I mean no harm, so they also mean no harm.\"",
        "But it is not always so.",
        "Some people see a simple heart",
        "and think it is easy to use.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 6,
    chapterTitle: "One Honest Thing",
    stanzas: [
      [
        "Being mature does not mean becoming cold.",
        "It does not mean being rude,",
        "or doubting every person.",
      ],
      [
        "It means to stop and think before you believe.",
        "To understand what someone wants.",
        "To say \"No\" without feeling guilty.",
        "To keep some things only to yourself.",
      ],
      [
        "Do not lose your innocence.",
        "Only let wisdom walk beside it,",
        "like a friend who holds your hand",
        "on a crowded road.",
      ],
      [
        "I may be wrong.",
        "You know your life better than I do.",
        "If I am wrong, forgive me.",
        "I say it only because I care about your peace.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 6,
    chapterTitle: "One Honest Thing",
    stanzas: [
      [
        "Think of a house with a warm lamp inside.",
        "The lamp is your simple heart.",
        "Nobody is asking you to put out the lamp.",
      ],
      [
        "I am only saying: keep a door.",
        "Look who is knocking before you open it.",
      ],
      [
        "Growing up in this way takes time.",
        "You will not change in one day, and you need not.",
        "The next time something is asked of you,",
        "just pause and say, \"Let me think about it.\"",
        "That one sentence can protect you many times.",
      ],
      [
        "Then ask yourself three things.",
        "What does this person want?",
        "What can happen if I say yes?",
        "Would I be comfortable telling my family about this?",
      ],
      [
        "If the answers trouble you, step back.",
        "You are not being unkind.",
        "You are being careful with something precious,",
        "and that something is you.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 7: Little Lessons, With Care
  // =========================================================================
  {
    kind: "lessons",
    chapterNumber: 7,
    chapterTitle: "Little Lessons, With Care",
    isChapterStart: true,
    quote: {
      text: "Tie your camel, and then trust in Allah.",
      source: "Hadith, Tirmidhi",
    },
    introStanzas: [
      [
        "This chapter is not to teach you like a teacher.",
        "You already know many things.",
        "It is only care, written as advice.",
      ],
      [
        "You are kind, so you may think everyone is kind like you.",
        "But hearts are not all the same.",
        "Some people come to give.",
        "Some people come only to take.",
        "From outside, both may look alike.",
      ],
      ["So please remember these things."],
    ],
    lessons: [
      {
        number: "1",
        heading: "Go slow with trust.",
        lines: [
          "Trust is like a key. Do not give it on the first meeting.",
          "Let time show who the person really is.",
        ],
      },
      {
        number: "2",
        heading: "Watch actions, not only words.",
        lines: [
          "Anyone can speak sweetly.",
          "See what they do when they get nothing from you.",
        ],
      },
      {
        number: "3",
        heading: "Notice who respects your \"No\".",
        lines: [
          "A good person may feel sad, but will understand.",
          "A wrong person will push, or make you feel guilty.",
        ],
      },
    ],
  },
  {
    kind: "lessons",
    chapterNumber: 7,
    chapterTitle: "Little Lessons, With Care",
    lessons: [
      {
        number: "4",
        heading: "\"No\" is a full answer.",
        lines: [
          "You can say it politely.",
          "You do not need to explain for one hour.",
        ],
      },
      {
        number: "5",
        heading: "Keep some things private.",
        lines: [
          "Your pain, your family matters, your plans.",
          "Share them only with those who have proved they care.",
        ],
      },
      {
        number: "6",
        heading: "Be careful with too much praise and too much hurry.",
        lines: [
          "If someone is pushing you to decide quickly, stop.",
          "Good things can wait for you to think.",
        ],
      },
      {
        number: "7",
        heading: "Listen to the small voice inside.",
        lines: [
          "If something feels wrong, do not ignore it.",
          "Step back first, and understand later.",
        ],
      },
    ],
  },
  {
    kind: "lessons",
    chapterNumber: 7,
    chapterTitle: "Little Lessons, With Care",
    lessons: [
      {
        number: "8",
        heading: "Be careful with money and personal details.",
        lines: [
          "Never share passwords or OTP.",
          "Check twice, even when the request looks urgent.",
        ],
      },
      {
        number: "9",
        heading: "Ask for advice.",
        lines: [
          "Before a big decision, talk to family",
          "or someone who has truly stood by you.",
        ],
      },
      {
        number: "10",
        heading: "Do not blame your own heart.",
        lines: [
          "If someone cheats your trust, the fault is theirs.",
          "Learn the lesson, but do not become hard.",
        ],
      },
      {
        number: "11",
        heading: "Take care of yourself too.",
        lines: [
          "Rest. Eat well. Say what you feel.",
          "You cannot pour from an empty cup.",
        ],
      },
    ],
    outroStanzas: [
      [
        "Keep your kindness.",
        "Just give it a door,",
        "and you decide who comes in.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 8: My Duas For You (Interactive one-by-one glowing duas)
  // =========================================================================
  {
    kind: "duas",
    chapterNumber: 8,
    chapterTitle: "My Duas For You",
    isChapterStart: true,
    quote: {
      text: "In the remembrance of Allah do hearts find rest.",
      source: "Quran 13:28, meaning",
    },
    introStanza: [
      "I cannot give you the world.",
      "But I can raise my hands and ask",
      "the One who owns it all.",
    ],
    duas: [
      [
        "May Allah keep you safe from every harm,",
        "the ones you can see and the ones you cannot. Ameen.",
      ],
      [
        "May He protect you from fake smiles,",
        "false words and wrong intentions. Ameen.",
      ],
      [
        "May He give you the wisdom",
        "to know who is true and who is not. Ameen.",
      ],
      [
        "May your heart stay soft,",
        "and may no one take advantage of it. Ameen.",
      ],
      [
        "May the tears you never showed anyone",
        "be answered with a joy you never expected. Ameen.",
      ],
      [
        "May your worries become small,",
        "and your sabr become strong. Ameen.",
      ],
      [
        "May He give you good health,",
        "in your body and in your mind. Ameen.",
      ],
      [
        "May your parents and loved ones",
        "stay safe, healthy and happy. Ameen.",
      ],
      [
        "May your home be full of peace,",
        "and your days full of barakah. Ameen.",
      ],
      [
        "May your hard work bring you honour,",
        "and your dreams find their way. Ameen.",
      ],
      [
        "May every door that is good for you open,",
        "and every door that can hurt you stay closed. Ameen.",
      ],
      [
        "May the people around you",
        "value you the way you deserve. Ameen.",
      ],
      [
        "May you smile without a reason,",
        "and sleep without a worry. Ameen.",
      ],
      [
        "And when you feel alone,",
        "may you feel that Allah is near. Ameen.",
      ],
      [
        "May He bless your time,",
        "so that the important things find their place. Ameen.",
      ],
      [
        "May He put true words on your tongue",
        "and calm in your decisions. Ameen.",
      ],
      [
        "May He guard you from envy",
        "and from harm that hides behind friendliness. Ameen.",
      ],
      [
        "May you never be forced",
        "to stay where you are not valued. Ameen.",
      ],
      [
        "May your knowledge grow,",
        "and may it make your life easier. Ameen.",
      ],
      ["May your provision be halal and plenty. Ameen."],
      [
        "May your old age be honoured,",
        "and your youth be well spent. Ameen.",
      ],
      [
        "May He forgive what we do not even remember,",
        "and accept the good we thought was too small. Ameen.",
      ],
      [
        "And may He give you good in this world,",
        "good in the next,",
        "and protect you from the Fire. Ameen.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 9: Your Worth
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 9,
    chapterTitle: "Your Worth",
    isChapterStart: true,
    quote: {
      text: "This above all: to thine own self be true.",
      source: "William Shakespeare, Hamlet",
    },
    stanzas: [
      [
        "Some days you may feel you are not enough.",
        "Please hear this clearly.",
      ],
      [
        "Your worth is not decided",
        "by who calls you, or who forgets you.",
        "It does not go down",
        "because someone could not see it.",
      ],
      [
        "You do not have to please everyone.",
        "Even the sun is too warm for some",
        "and too far for others.",
      ],
      [
        "Choose to be at peace with yourself first.",
        "The right people will not ask you",
        "to become small so they can feel big.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 9,
    chapterTitle: "Your Worth",
    stanzas: [
      [
        "Sometimes a kind person counts her worth",
        "by how useful she is to others.",
        "How much she helped. How much she adjusted.",
      ],
      [
        "But you are not only what you do for people.",
        "You matter on the day you are tired.",
        "You matter on the day you cannot help anyone.",
      ],
      [
        "Do not compare your life with what others show.",
        "People show their festivals, not their long nights.",
        "Your road has its own speed.",
      ],
      [
        "When someone praises you, you may simply say \"Thank you.\"",
        "When someone speaks unfairly, you do not have to carry it home.",
        "Ask first: \"Is this true?\"",
        "If it is, learn from it.",
        "If it is not, put it down.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 9,
    chapterTitle: "Your Worth",
    stanzas: [
      [
        "And when you make a mistake,",
        "talk to yourself the way you would talk",
        "to someone you love.",
      ],
      [
        "Think of a gold coin that falls in the dust.",
        "It may not shine for a while.",
        "It is still gold.",
      ],
      [
        "You may have days",
        "when nobody says a kind word.",
        "Your good deeds on such days still count.",
      ],
      [
        "Do not beg for a place in anyone's life.",
        "You can offer care, you can offer time,",
        "but you should not have to lose your dignity",
        "to keep a person near.",
      ],
      [
        "Stand straight. Speak clearly.",
        "It is alright if your voice shakes a little.",
        "A shaking voice that tells the truth",
        "is still a brave voice.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 10: Good People Also Exist
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 10,
    chapterTitle: "Good People Also Exist",
    isChapterStart: true,
    quote: {
      text: "No act of kindness, no matter how small, is ever wasted.",
      source: "Aesop",
    },
    stanzas: [
      [
        "I told you to be careful.",
        "I do not want you to become afraid.",
      ],
      [
        "So here is how a good person often looks.",
        "They are the same in front of you and behind you.",
        "They do not make you feel small for not knowing something.",
        "They say sorry when they are wrong.",
        "They are happy when you do well.",
        "They give you time, and they do not force an answer.",
      ],
      [
        "When you find such people, value them.",
        "A few true people are better than a big crowd.",
      ],
      [
        "A good person does not ask you",
        "to hide them from your family.",
        "They do not get upset",
        "because you have other people in your life.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 10,
    chapterTitle: "Good People Also Exist",
    stanzas: [
      [
        "When they help, they do not remind you of it again and again.",
        "When they disagree, they do not insult.",
        "When you are quiet, they do not punish you with silence.",
      ],
      [
        "Their words and their work match,",
        "not for one week, but for a long time.",
      ],
      [
        "You will not find many such people.",
        "That is alright.",
        "A lamp or two is enough to cross a dark room.",
      ],
      [
        "And keep this in your pocket:",
        "if you feel peaceful after meeting someone, notice it.",
        "If you feel small, confused or afraid again and again,",
        "notice that too.",
      ],
      [
        "Give good people a little of your effort too.",
        "Ask how they are.",
        "Remember what matters to them.",
        "Thank them while they are near.",
      ],
      [
        "Friendship and respect are like a garden.",
        "They do not need grand things every day.",
        "They need a little water, often.",
      ],
      [
        "And be patient: a good person can also",
        "have a bad mood or say a clumsy thing.",
        "One mistake is not a whole character.",
        "Look at the pattern, over time.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 11: On Hard Days
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 11,
    chapterTitle: "On Hard Days",
    isChapterStart: true,
    quote: {
      text: "Indeed, with hardship comes ease.",
      source: "Quran 94:6, meaning",
    },
    stanzas: [
      ["Hard days will come. They come to everyone."],
      [
        "On such a day, do not solve your whole life.",
        "Solve only the next small thing.",
        "Drink some water. Offer your prayer.",
        "Call one person you trust.",
      ],
      [
        "It is okay to cry.",
        "It is okay to be slow.",
        "A tired heart is not a weak heart.",
      ],
      [
        "Do not make a forever decision",
        "on a one day feeling.",
        "Sleep first. Look again in the morning.",
      ],
      [
        "Some days the trouble is loud.",
        "Some days there is no clear reason,",
        "only a heaviness you cannot name.",
      ],
      ["Both are real."],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 11,
    chapterTitle: "On Hard Days",
    stanzas: [
      [
        "Put the phone away for a while.",
        "Open a window. Take a slow walk.",
        "Write what is inside you on paper,",
        "even if the sentences are broken.",
        "Paper does not judge.",
      ],
      [
        "Say your dua in your own simple words.",
        "You do not need perfect language",
        "to be heard by the One who knows the heart.",
      ],
      [
        "Let someone help you.",
        "You have been there for others.",
        "It is not a burden to let them be there for you.",
      ],
      [
        "And if the heaviness stays for many days,",
        "please tell your family or a doctor.",
        "Asking for help is a wise thing to do.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 11,
    chapterTitle: "On Hard Days",
    stanzas: [
      [
        "The night can feel very long,",
        "but it has never stopped the morning.",
      ],
      [
        "Later, when the day has passed,",
        "look back without blaming yourself.",
        "Ask what helped, even a little.",
      ],
      ["Was it a person? A prayer? Sleep? Silence?"],
      [
        "Keep that answer somewhere.",
        "It is your own small medicine box for the next time.",
      ],
      [
        "And remember the other days too.",
        "Sadness has a habit of saying",
        "\"It was always like this.\"",
        "It was not. You have laughed before.",
        "There were mornings that felt light.",
        "Such mornings can come again.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 12: Your Own Dreams
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 12,
    chapterTitle: "Your Own Dreams",
    isChapterStart: true,
    quote: {
      text: "Hope is the thing with feathers\nThat perches in the soul.",
      source: "Emily Dickinson",
    },
    stanzas: [
      [
        "You may care so much for others",
        "that your own wishes wait in a corner.",
      ],
      [
        "Ask yourself sometimes:",
        "What do I want to learn?",
        "Where do I want to go?",
        "What makes me forget the clock?",
      ],
      [
        "Start small.",
        "One page, one class, one step.",
        "A dream does not need noise.",
        "It only needs you to come back to it.",
      ],
      [
        "Maybe you had a wish as a child",
        "that you stopped talking about.",
        "Maybe there is a skill you keep saying",
        "you will learn \"one day.\"",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 12,
    chapterTitle: "Your Own Dreams",
    stanzas: [
      [
        "One day is shy. It does not come alone.",
        "Give it a date.",
        "Give it fifteen minutes.",
      ],
      [
        "Your first try may not be good.",
        "That is what first tries are for.",
        "A tree does not feel ashamed",
        "of being a small plant.",
      ],
      [
        "Some people may say,",
        "\"Why now? What is the need?\"",
        "You do not have to convince all of them.",
      ],
      [
        "And if a dream changes, let it change.",
        "You are growing too.",
      ],
      [
        "When you reach even a little part of it,",
        "celebrate. Do not say \"It was nothing.\"",
        "It was something. You did it.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 12,
    chapterTitle: "Your Own Dreams",
    stanzas: [
      [
        "Keep a small notebook for it.",
        "Write what you want, why you want it,",
        "and one step you can take this week.",
      ],
      [
        "Some weeks you will miss the step.",
        "Do not tear the page. Just begin again.",
      ],
      [
        "Look for people who have walked that road.",
        "Learn from them, ask them questions,",
        "but do not feel you must copy their life.",
      ],
      [
        "Your dream may be quiet:",
        "to learn something well,",
        "to stand on your own feet,",
        "to make your parents proud,",
        "to have a peaceful home.",
      ],
      [
        "A quiet dream is still a big dream",
        "if it is truly yours.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 13: Twelve Wishes for 2027 (Month-by-month interactive view)
  // =========================================================================
  {
    kind: "months",
    chapterNumber: 13,
    chapterTitle: "Twelve Wishes for 2027",
    isChapterStart: true,
    wishes: [
      { month: "January", wish: "a calm beginning." },
      { month: "February", wish: "one good news you were not waiting for." },
      { month: "March", wish: "the courage to say what you feel." },
      { month: "April", wish: "something new that you learn." },
      { month: "May", wish: "rest, without feeling guilty about it." },
      { month: "June", wish: "cool rain after a heavy time." },
      { month: "July", wish: "a long, happy talk with your loved ones." },
      { month: "August", wish: "freedom from one old worry." },
      { month: "September", wish: "a small win that is fully yours." },
      { month: "October", wish: "clear answers where you feel confused." },
      { month: "November", wish: "warmth, at home and in the heart." },
      { month: "December", wish: "you look back and say, \"Alhamdulillah, I have grown.\"" },
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 13,
    chapterTitle: "Twelve Wishes for 2027",
    stanzas: [
      [
        "And between these twelve,",
        "I wish you the small things no calendar writes down.",
      ],
      [
        "A cup of tea that is still hot when you drink it.",
        "A message that makes your day lighter.",
        "A task that ends sooner than you expected.",
        "A laugh so sudden that you forget your worry.",
      ],
      [
        "If some month is not kind,",
        "do not call the whole year bad.",
        "A year has many pages.",
        "One torn page does not spoil the book.",
      ],
      [
        "If some plan fails,",
        "may a better road show itself.",
      ],
      [
        "And if some wish here comes true,",
        "you do not need to tell me.",
        "It is enough that it happened.",
      ],
      [
        "When Ramadan arrives this year,",
        "may it soften what became hard",
        "and give you time with the Quran and with dua.",
      ],
      [
        "When Eid comes,",
        "may your joy be shared around a full table.",
      ],
      [
        "When the weather changes,",
        "may your health stay with you.",
      ],
      [
        "When people change,",
        "may you have the calm to accept it",
        "and the sense to protect your peace.",
      ],
      [
        "And when the last night of December comes,",
        "may you not count only what you missed.",
        "Count who stayed. Count what you learned.",
        "Count the times you thought you could not,",
        "and then you did.",
      ],
    ],
  },

  // =========================================================================
  // CHAPTER 14: Open When You Need It (Tap-to-open cards)
  // =========================================================================
  {
    kind: "open-when",
    chapterNumber: 14,
    chapterTitle: "Open When You Need It",
    isChapterStart: true,
    cards: [
      {
        prompt: "When you feel sad",
        message: "This feeling is a visitor. It will not live here forever.",
      },
      {
        prompt: "When you doubt yourself",
        message: "Remember one difficult thing you already crossed. You did that.",
      },
      {
        prompt: "When someone breaks your trust",
        message: "Their action shows their character. It does not measure yours.",
      },
      {
        prompt: "When you are angry",
        message: "Wait before you reply. A late reply is better than a lasting regret.",
      },
      {
        prompt: "When you are happy",
        message: "Stay in it. Do not search for what may go wrong.",
      },
      {
        prompt: "When you cannot sleep",
        message:
          "The night makes every problem look bigger. Leave it for daylight. Breathe slowly and remember Allah.",
      },
      {
        prompt: "When you miss someone",
        message:
          "Missing is love with nowhere to sit. Make a dua for them, and if it is right, send a greeting.",
      },
      {
        prompt: "When you feel left behind",
        message:
          "A flower that opens late is still a flower. You are not in a race with anyone.",
      },
      {
        prompt: "When you have to make a big choice",
        message:
          "Write the good and the hard side by side. Pray Istikhara. Ask someone wise. Then walk without rushing.",
      },
      {
        prompt: "When you made a mistake",
        message:
          "Say sorry where it is needed. Repair what you can. Then let yourself move forward.",
      },
      {
        prompt: "When everyone needs something from you",
        message: "You are allowed to say, \"Not today.\" Rest is also a duty to yourself.",
      },
      {
        prompt: "When someone speaks badly about you",
        message:
          "You cannot control every tongue. You can control your own conduct. Let it speak for you over time.",
      },
      {
        prompt: "When you feel afraid",
        message:
          "Name the fear. Ask what is in your control. Do that part, and place the rest with Allah.",
      },
      {
        prompt: "When your good is not noticed",
        message:
          "It was not lost. Not every reward comes with applause, or on the same day.",
      },
      {
        prompt: "When you have to trust again",
        message:
          "You may open the door slowly. Being hurt once does not mean everyone will hurt you.",
      },
      {
        prompt: "When you forget how far you have come",
        message:
          "Think of yourself a year ago. Something you worry about less today is proof that you have grown.",
      },
    ],
  },

  // =========================================================================
  // CHAPTER 15: Last Page
  // =========================================================================
  {
    kind: "stanzas",
    chapterNumber: 15,
    chapterTitle: "Last Page",
    isChapterStart: true,
    stanzas: [
      [
        "We have come to the last page.",
        "But a good wish has no last page.",
      ],
      [
        "Maybe you will read this once and close it.",
        "Maybe one day, when you feel low,",
        "you will open it again.",
      ],
      [
        "If that day comes, remember this:",
        "you are a good person.",
        "Your kindness was not wasted.",
        "It reached someone. It mattered.",
      ],
      [
        "I do not ask for anything back.",
        "No big reply, no promise.",
        "I only wanted you to know.",
      ],
      [
        "The old year is leaving.",
        "May it take your tiredness with it.",
        "The new year is coming.",
        "May it bring you peace, step by step.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 15,
    chapterTitle: "Last Page",
    stanzas: [
      [
        "If I could leave only a few things with you,",
        "they would be these.",
      ],
      [
        "That you were seen.",
        "That you are respected.",
        "That you should keep your heart kind",
        "and your eyes open.",
      ],
      [
        "I do not know what this year will bring,",
        "for you or for me.",
        "Nobody knows.",
        "People get busy. Places change.",
        "Days that felt ordinary",
        "slowly become memories.",
      ],
      [
        "But what was good does not become untrue.",
        "The comfort I felt was real.",
        "The talks were real.",
        "My gratitude is real.",
      ],
    ],
  },
  {
    kind: "stanzas",
    chapterNumber: 15,
    chapterTitle: "Last Page",
    stanzas: [
      [
        "So wherever life takes you,",
        "walk with your head high and your heart calm.",
        "Choose your people with care.",
        "Keep your prayers close.",
        "Keep a little time for yourself.",
      ],
      [
        "And if one day someone makes you doubt your goodness,",
        "let this page quietly disagree with them.",
      ],
      [
        "Before you close this book,",
        "do one small thing for me, only if you wish.",
        "Think of one quality in yourself that you like.",
        "Just one.",
        "Hold it for a moment.",
        "You spend so much care on others.",
        "This moment is for you.",
      ],
      [
        "Happy New Year, Sharfa Ma'am.",
        "May 2027 be gentle with you.",
      ],
      [
        "With respect and duas,",
        "Aryan",
      ],
    ],
  },
];

export const CHAPTER_INDEX: ChapterMeta[] = BOOK_PAGES.reduce<ChapterMeta[]>(
  (acc, page, idx) => {
    if (page.isChapterStart) {
      acc.push({
        chapterNumber: page.chapterNumber,
        title: page.chapterTitle,
        firstPageIndex: idx,
      });
    }
    return acc;
  },
  []
);
