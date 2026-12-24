/*
  BE KIND COMMUNITY (BK) HUB: EVERYTHING YOU EDIT IS IN THIS FILE

  - Save this file, then refresh the page.
  - Every text has two versions: en (English) and ar (Arabic).
  - To add a project, an announcement or a picture: copy one block { ... }, paste it
    below with a comma between them, and change the text.
*/
window.BK_DATA = {

  // ---------------------------------------------------------------- Links
  channels: [
    {
      name: "Discord",
      handle: { en: "Be Kind Community", ar: "بيكايند كوميونيتي" },
      url: "https://discord.gg/WFPx966UGk",
      button: { en: "Join the Discord", ar: "انضم إلى ديسكورد" }
    },
    {
      name: "TikTok",
      handle: { en: "Be Kind Community", ar: "بيكايند كوميونيتي" },
      url: "https://www.tiktok.com/@be_kind905",
      button: { en: "Follow on TikTok", ar: "تابعنا على تيك توك" }
    }
  ],

  // ---------------------------------------------------- The main project
  flagship: {
    name: { en: "Be Kind Hangout", ar: "Be Kind Hangout" },
    platform: { en: "Roblox", ar: "روبلوكس" },
    status: { en: "Play now", ar: "العب الآن" },

    // Put the Roblox game link between the quotes when the game is public.
    // While it is empty, the page shows no Play button.
    playUrl: "https://www.roblox.com/games/98825613978730",

    facts: [
      { number: "16", label: { en: "players", ar: "لاعبًا" } },
      { number: "27", label: { en: "games", ar: "لعبة" } },
      { number: "10", label: { en: "rides", ar: "ألعاب ترفيهية" } },
      { number: "16", label: { en: "jobs", ar: "وظيفة" } }
    ]
  },

  // ------------------------------------------------- Pictures and videos
  // Put your files in the "media" folder.
  //   Picture: { type: "image", src: "media/my-shot.jpg", ... }
  //   Video:   { type: "video", src: "media/my-clip.mp4", poster: "media/my-shot.jpg", ... }
  // source: "preview"  = picture drawn from the map file, before Studio screenshots
  //         "game"     = real screenshot or clip from Roblox
  //         "blender"  = Blender render
  // The first one is shown first in the game card.
  media: [
    {
      type: "image", src: "media/bk-land.jpg", source: "preview",
      title: { en: "BK Land", ar: "ملاهي BK" },
      text: { en: "A big wheel, a coaster and a pirate ship.", ar: "العجلة الكبيرة وقطار الرعد وسفينة القراصنة." }
    },
    {
      type: "image", src: "media/games-city.jpg", source: "preview",
      title: { en: "Games City", ar: "مدينة الألعاب" },
      text: { en: "Nine large arenas on one boulevard.", ar: "تسع ساحات كبيرة على شارع واحد." }
    },
    {
      type: "image", src: "media/martyrs-square.jpg", source: "preview",
      title: { en: "Martyrs' Square", ar: "ميدان الشهداء" },
      text: { en: "The Red Castle and a fountain to sit beside.", ar: "السرايا الحمراء ونافورة للجلوس حولها." }
    },
    {
      type: "image", src: "media/corniche.jpg", source: "preview",
      title: { en: "The corniche", ar: "الكورنيش" },
      text: { en: "Benghazi Lighthouse and the bridge to Farwa Island.", ar: "منارة بنغازي والجسر إلى جزيرة فروة." }
    },
    {
      type: "image", src: "media/sabratha.jpg", source: "preview",
      title: { en: "Sabratha Theatre", ar: "مسرح صبراتة" },
      text: { en: "Three floors of columns, as in the Roman original.", ar: "ثلاثة طوابق من الأعمدة، كما في المسرح الروماني الأصلي." }
    },
    {
      type: "image", src: "media/acacus.jpg", source: "preview",
      title: { en: "Acacus Mountains", ar: "جبال أكاكوس" },
      text: { en: "Rock arches, dunes and a camel ride.", ar: "أقواس صخرية وكثبان رملية وجولة على ظهر الجمل." }
    },
    {
      type: "image", src: "media/green-mountain.jpg", source: "preview",
      title: { en: "Green Mountain", ar: "الجبل الأخضر" },
      text: { en: "A waterfall, cypress trees and a view of the sea.", ar: "شلال وأشجار سرو وإطلالة على البحر." }
    }
  ],

  // --------------------------------------------------- Upcoming releases
  // url is optional. Leave it as "" for no link.
  projects: [
    {
      name: { en: "Next BK project", ar: "مشروع BK القادم" },
      status: { en: "To be announced", ar: "يُعلن عنه لاحقًا" },
      url: ""
    },
    {
      name: { en: "Share your idea", ar: "شاركنا فكرتك" },
      status: { en: "On Discord", ar: "على ديسكورد" },
      url: "https://discord.gg/WFPx966UGk"
    }
  ],

  // ------------------------------------------------------- Announcements
  // Newest first. date is year-month-day. The page shows the title and date of the first two.
  // url is optional, for example a Discord or TikTok post.
  announcements: [
    {
      date: "2026-12-24",
      title: { en: "Be Kind Hangout is live on Roblox", ar: "‏Be Kind Hangout متاحة الآن على روبلوكس" }
    },
    {
      date: "2026-12-24",
      title: { en: "The Be Kind Community hub is here", ar: "موقع بيكايند كوميونيتي بين أيديكم" }
    }
  ],

  // -------------------------------------------------- Roblox account link
  // Off until a safe server exists. See roblox-link.js before you change this.
  // Never write an Open Cloud key in this folder: everyone can read these files.
  robloxLink: {
    enabled: false,
    endpoint: ""
  }
};
