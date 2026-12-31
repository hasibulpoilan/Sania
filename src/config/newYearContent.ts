// Centralized Content & Animation Configuration for Sania Naz's Happy New Year 2027 Surprise
// Edit any wording, image path, slide order, or animation timing here before deployment.

export type LittleThingsSlideId = "notices" | "effort" | "moments" | "answer";
export type PromisesSlideId = "proposal" | "tech-promise" | "promise";
export type FinaleSlideId = "thank-you" | "question";

export const NEW_YEAR_CONTENT = {
  meta: {
    title: "For Naz — My Last Moment of 2026, My First Moment of 2027 ✨",
    description: "A midnight New Year 2027 surprise crafted for Sania Naz.",
    recipientName: "Sania Naz",
    nickname: "Naz",
    timezone: "Asia/Kolkata",
  },

  assets: {
    heroPortrait: "/assets/new-year/sania-maroon-saree.jpg",
    funnyFinalePhoto: "/assets/new-year/sania-funny-tongue.jpg",
    // All uploaded personal photos used across Little Moments & the Final Photo Collage
    collagePhotos: [
      {
        src: "/assets/new-year/sania-maroon-saree.jpg",
        alt: "Sania in maroon embroidered saree",
      },
      {
        src: "/assets/new-year/sania-striped-sweater.jpg",
        alt: "Sania in black and white striped sweater",
      },
      {
        src: "/assets/new-year/sania-yellow-kurti.jpg",
        alt: "Sania in mustard yellow kurti with glasses",
      },
      {
        src: "/assets/new-year/sania-bangles-candid.jpg",
        alt: "Sania with oxidized bangles and jhumka",
      },
      {
        src: "/assets/new-year/sania-nail-polish.jpg",
        alt: "Pretty blush nail polish",
      },
      {
        src: "/assets/new-year/sania-peekaboo-call.jpg",
        alt: "Playful video call peekaboo smile",
      },
      {
        src: "/assets/new-year/sania-roses-candid.jpg",
        alt: "Sania holding red roses",
      },
      {
        src: "/assets/new-year/sania-funny-tongue.jpg",
        alt: "Cute funny video call moment",
      },
    ],
    // Background song (Baarish - uploaded WhatsApp MP3 audio)
    musicUrl: "/assets/new-year/new-year-theme.mp3",
    // Final surprise video with its own music
    finaleVideo: "/assets/new-year/sania-finale-video.mp4",
  },

  timings: {
    openingLineDelayMs: 1100,
    particleAssemblyMs: 4600,
    particleHoldMs: 0,
    particlePureHoldMs: 0,
    crossfadeMs: 1700,
    musicAutoStartDelayMs: 2000,
    musicFadeStartVolume: 0.04,
    musicFadeTargetVolume: 0.72,
    musicFadeInMs: 6500,
  },

  opening: {
    themeBanner: "My Last Moment of 2026, My First Moment of 2027 — You.",
    lines: [
      "Before 2026 ends...",
      "I want to tell you something.",
      "Naz, this one is for you.",
    ],
    ctaLabel: "Open Your Surprise",
    skipLabel: "Skip Intro",
  },

  portrait: {
    skipLabel: "Skip Animation",
    mosaicPhrase: "I LOVE YOU SANIA ♥ ",
    orbitPhrases: ["I LOVE YOU SANIA", "I ♥ YOU", "I LOVE YOU"] as const,
    caption: "And somehow, you became my favorite part of 2026.",
    shayariOne: {
      eyebrow: "Chand",
      lines: [
        "Itni acchi kyu lagti ho,",
        "koi itna accha kaise ho sakta hai,",
        "tum chand jaisi to bilkul nahi,",
        "haa lekin chand tumhare jaisa bilkul ho sakta hai.",
      ],
    },
    continueLabel: "Continue",
  },

  littleThings: {
    slideOrder: ["notices", "effort", "moments", "answer"] as LittleThingsSlideId[],
    slideNotices: {
      eyebrow: "Little Things About You • I",
      title: "The Little Things I Notice",
      items: [
        "তোমার বারবার lip balm লাগানো।",
        "মাথা ধরলে nose-এ roll-on লাগানো।",
        "চোখে কাজল আর সুন্দর nail polish।",
        "রাতে ঘুমানোর আগে internet বন্ধ করা।",
        "কথা বলতে বলতে ঘুমিয়ে পড়া।",
        "আর তোমার সেই little doll-টাকে কোলে নিয়ে আমাকে রাগানো! 🥺😂",
        "আর তোমার সেই free midnight snoring concert! 😂❤️",
      ],
      closingLine: "Even your little habits have become my favorite memories.",
    },
    slideEffort: {
      eyebrow: "Little Things About You • II",
      title: "Your Effort",
      paragraphs: [
        "I notice how much effort you make to stay connected with me, even when talking isn't easy at home.",
        "I notice your discipline, your consistency, your dreams and how seriously you take your studies.",
        "I'm proud of the little efforts you make, even the ones nobody sees.",
      ],
    },
    slideMoments: {
      eyebrow: "Little Things About You • III",
      title: "Our Little Moments",
      items: [
        "Tomato & Strawberry 🍅🍓",
        "“Overthink korbe na.”",
        "Random photos throughout the day",
        "কথা বলতে বলতে ঘুমিয়ে পড়া।",
        "তোমার সেই cute আর মজার কথা — “তুমি কাজ না করলে আমাদের আর বাচ্চার কী হবে, কে খাওয়াবে!” 😂❤️",
      ],
      galleryPhotos: [
        {
          src: "/assets/new-year/sania-nail-polish.jpg",
          alt: "Sania's nail polish photo",
          label: "Nail polish moments",
        },
        {
          src: "/assets/new-year/sania-bangles-candid.jpg",
          alt: "Sania in bangles and white kurti",
          label: "Candid eyes",
        },
        {
          src: "/assets/new-year/sania-yellow-kurti.jpg",
          alt: "Sania in mustard yellow kurti",
          label: "Random snaps",
        },
      ],
      closingLine: "With you, even ordinary moments become special.",
    },
    slideAnswer: {
      eyebrow: "Little Things About You • IV",
      title: "One More Thing…",
      lines: [
        "Jaanti ho phir bhi anjaan banti ho,",
        "is tarah mujhe pareshan karti ho,",
        "puchti ho mujhse kya pasand hai mujhe,",
        "jawab khud ho, phir bhi anjaan banti ho.",
      ],
    },
  },

  promises: {
    slideOrder: ["proposal", "tech-promise", "promise"] as PromisesSlideId[],
    partD: {
      eyebrow: "Confession • I",
      title: "Ek Cheez Batani Thi…",
      lines: [
        "Naz, ek cheez batani thi…",
        "Maine dance karna seekh liya hai…",
        "Kyunki main lifetime tumhari ungli par nachna chahta hoon! 😂❤️",
      ],
    },
    techPromise: {
      eyebrow: "Promise • II",
      title: "One Promise",
      lines: [
        "I promise mai puri zindagi tumhari harddisk mai sirf aur sirf achhi memory install karunga,",
        "512GB RAM ka kasam tumhe kabhi bhi hang nahi hone dunga,",
        "pyar to duniya karte hai, mai to tumse ‘pair’ karunga! 😄❤️",
      ],
    },
    partE: {
      eyebrow: "Promise • III",
      title: "",
      lines: [
        "I don't want to promise you a perfect relationship.",
        "I want to promise you honest communication, patience, respect and the effort to understand you better.",
        "I want us to support each other's dreams and keep growing, individually and together.",
      ],
    },
  },

  conversation: {
    eyebrow: "Before We Welcome 2027",
    title: "Our Little Conversation",
    introLines: [
      "In 2027, I don't just want to make memories with you.",
      "I want to understand you better, too.",
    ],
    questions: [
      {
        id: "emotional-safety",
        label: "Question I",
        prompt: "Tumi kon dhoroner manusher sathe emotionally safe feel koro?",
        choices: ["Tell me on our next call", "Let's talk about this"],
        confirmation:
          "Kept gently for our next conversation together — nothing is recorded or sent anywhere.",
      },
      {
        id: "trust-expectation",
        label: "Question II",
        prompt:
          "Tumi jokhon kono manusher upor trust korte shuru koro, tokhon tar theke ki ki expect koro?",
        choices: ["Tell me on our next call", "Let's talk about this"],
        confirmation:
          "Kept gently for our next conversation together — nothing is recorded or sent anywhere.",
      },
    ],
    gentleLines: [
      "You don't have to answer everything right now.",
      "Some conversations are more beautiful when we have them together.",
    ],
    continueLabel: "Continue",
  },

  finale: {
    slideOrder: ["thank-you", "question"] as FinaleSlideId[],
    partA: {
      eyebrow: "Our First Moment • Gratitude",
      title: "Thank You, 2026",
      lines: [
        "Thank you, kyunki tumne meri baatein suni.",
        "Thank you, kyunki jab din mushkil the, tumne unhe thoda aasaan bana diya.",
        "Thank you, kyunki 2026 mein tum ek khoobsurat support bankar rahi.",
        "You are one of the most special people I met this year — one of the best people I have ever met.",
      ],
    },
    partF: {
      eyebrow: "Dec 31 (11:59 PM) → Jan 1, 2027 (12:01 AM)",
      midnightNote:
        "Ami tomar sathe Dec 31 11:59 PM theke Jan 1, 2027 12:01 AM kotha bolte chai — jate amar 2026-er perfect ending ar 2027-er perfect start hoi.",
      heading: "Happy New Year, Naz ❤️",
      subheading: 'I wanna start the "First Moment" of this year with "You".',
      question: "Will you start 2027 with me?",
      choices: ["Yes, My Tomato 🍅❤️", "Let's make beautiful memories ✨"],
    },
    celebration: {
      banner: "My Last Moment of 2026, My First Moment of 2027 — You.",
      lines: [
        "My last smile of 2026,",
        "my first smile of 2027…",
        "and you in both.",
      ],
      signOff: "Happy New Year, My Strawberry. 🍓❤️",
      funnyCaption: "My favorite smile forever 😂❤️",
      continueToVideoLabel: "One Last Little Moment ✨",
      replayLabel: "Replay Our Moment",
    },
  },
  finaleVideo: {
    eyebrow: "One Last Moment",
    replayLabel: "Replay Our Moment",
  },
};
