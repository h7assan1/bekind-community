/* Draws the page from data.js. You do not need to change this file to add content. */
(function () {
  "use strict";
  const DATA = window.BK_DATA;
  const LINK = window.BKRobloxLink;
  const LANGUAGE_KEY = "bk-language";

  const TEXT = {
    en: {
      title: "Be Kind Community", skip: "Skip to content", places: "Places in the city", hint: "Drag to spin",
      heroTitle: "Be Kind Community", heroText: "A city built for good company", explore: "Explore", play: "Play on Roblox", nextTitle: "Next from BK",
      linkTitle: "Roblox account", linkLabel: "Roblox UserId", linkSave: "Save", linkRemove: "Remove",
      notConnected: "Not connected", saved: "Not connected. UserId {id} is saved in this browser.",
      connected: "Connected: {name}", points: "{points} points", failed: "Not connected. The server did not answer, try again later.",
      help: "Account linking is not available yet. Your UserId stays in this browser only.",
      wrong: "A UserId has only digits, for example 123456789.",
      refused: "This browser blocked saving. Try a window that is not private.",
      footer: "Be Kind Community is independent. It is not run or endorsed by Roblox, Discord or TikTok.",
      preview: "Preview image from the map file", game: "From the game", blender: "Blender render"
    },
    ar: {
      title: "بيكايند كوميونيتي", skip: "انتقل إلى المحتوى", places: "أماكن في المدينة", hint: "اسحب لتدوير الشعار",
      heroTitle: "بيكايند كوميونيتي", heroText: "مدينة بُنيت للرفقة الطيبة", explore: "استكشف", play: "العب على روبلوكس", nextTitle: "الجديد من BK",
      linkTitle: "حساب روبلوكس", linkLabel: "رقم UserId في روبلوكس", linkSave: "حفظ", linkRemove: "إزالة",
      notConnected: "غير متصل", saved: "غير متصل. الرقم {id} محفوظ في هذا المتصفح.",
      connected: "متصل: {name}", points: "النقاط: {points}", failed: "غير متصل. لم يستجب الخادم، حاول مرة أخرى لاحقًا.",
      help: "ربط الحساب غير متاح بعد. يبقى رقمك في هذا المتصفح فقط.",
      wrong: "يتكوّن الرقم من أرقام فقط، مثل 123456789.",
      refused: "منع المتصفح الحفظ. جرّب نافذة غير خاصة.",
      footer: "بيكايند كوميونيتي مجتمع مستقل، لا تديره ولا تدعمه Roblox أو Discord أو TikTok.",
      preview: "صورة معاينة من ملف الخريطة", game: "من داخل اللعبة", blender: "تصميم Blender"
    }
  };

  // Logos from Simple Icons (CC0), by the channel's name in data.js.
  const LOGOS = {
    Discord: "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
    TikTok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
  };

  const get = function (id) { return document.getElementById(id); };
  let language = "en";
  let shown = 0; // the place in the big card
  let helpKey = "help";

  function word(key) { return TEXT[language][key]; }
  function local(value) { return value ? value[language] || value.en || "" : ""; }

  // Text always goes in as text, so nothing in data.js can become code.
  function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function isWebAddress(url) { return /^https:\/\//.test(url || ""); }

  function anchor(className, text, url) {
    const link = make("a", className, text);
    link.href = url;
    if (isWebAddress(url)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    return link;
  }

  function drawFixedText() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = word("title");
    document.querySelectorAll("[data-t]").forEach(function (element) {
      element.textContent = word(element.dataset.t);
    });
    document.querySelectorAll("[data-t-label]").forEach(function (element) {
      element.setAttribute("aria-label", word(element.dataset.tLabel));
    });
    const button = get("language");
    button.textContent = language === "ar" ? "English" : "العربية";
    button.lang = language === "ar" ? "en" : "ar";
    get("hero-action").textContent = word("explore");
  }

  // ------------------------------------------------------- The game card
  function drawGame() {
    const game = DATA.flagship;
    get("game-name").textContent = local(game.name);
    get("game-platform").textContent = local(game.platform);
    get("game-status").textContent = local(game.status);
    get("game-play").replaceChildren.apply(get("game-play"),
      isWebAddress(game.playUrl) ? [anchor("button", word("play"), game.playUrl)] : []);
    get("facts").replaceChildren.apply(get("facts"), game.facts.map(function (fact) {
      const part = make("span");
      part.append(make("b", "", fact.number), " " + local(fact.label));
      return part;
    }));
  }

  function drawPlace() {
    const item = DATA.media[shown];
    if (!item) return;
    get("place-name").textContent = local(item.title) + ":";
    get("place-text").textContent = local(item.text);
    get("source").textContent = word(item.source) || "";
    get("places").querySelectorAll("button").forEach(function (button, index) {
      button.setAttribute("aria-pressed", String(index === shown));
    });
    const view = make(item.type === "video" ? "video" : "img");
    if (item.type === "video") {
      view.muted = view.loop = view.playsInline = true;
      view.autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      view.controls = !view.autoplay;
      if (item.poster) view.poster = item.poster;
      view.setAttribute("aria-label", local(item.title));
    } else {
      view.alt = local(item.title);
    }
    view.src = item.src;
    // The new picture fades in over the old one, and then the old one goes.
    const old = Array.from(get("view").children);
    get("view").append(view);
    view.addEventListener("animationend", function () { old.forEach(function (one) { one.remove(); }); });
    setTimeout(function () { old.forEach(function (one) { one.remove(); }); }, 900);
  }

  function drawPlaces() {
    get("places").replaceChildren.apply(get("places"), DATA.media.map(function (item, index) {
      const button = make("button");
      button.type = "button";
      button.setAttribute("aria-label", local(item.title));
      button.title = local(item.title);
      const image = make("img");
      image.alt = "";
      image.src = item.type === "video" ? item.poster || "" : item.src;
      button.append(image);
      button.addEventListener("click", function () {
        if (shown === index) return;
        shown = index;
        drawPlace();
      });
      return button;
    }));
  }

  // --------------------------------------------------- Discord and TikTok
  function logo(name) {
    const space = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(space, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(space, "path");
    path.setAttribute("d", LOGOS[name] || "M7 17 17 7M9 5h10v10h-3V10L8 18l-2-2 8-8H9z");
    svg.append(path);
    return svg;
  }

  function drawChannels() {
    get("channels").replaceChildren.apply(get("channels"), DATA.channels.map(function (channel) {
      const card = anchor("card channel", "", channel.url);
      card.dataset.tilt = "11";
      const text = make("div");
      text.append(make("h2", "", local(channel.button)), make("p", "", local(channel.handle)));
      card.append(logo(channel.name), text);
      return card;
    }));
    document.querySelectorAll("[data-tilt]").forEach(tilt);
  }

  // The card leans towards the pointer and a red light follows it.
  function tilt(card) {
    if (card.tilts || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    card.tilts = true;
    const most = Number(card.dataset.tilt);
    const now = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
    let moving = false, before = 0;
    function step(time) {
      const ease = 1 - Math.exp(-Math.min(time - before, 50) / 90);
      before = time;
      now.x += (goal.x - now.x) * ease;
      now.y += (goal.y - now.y) * ease;
      card.style.setProperty("--rx", now.x.toFixed(2) + "deg");
      card.style.setProperty("--ry", now.y.toFixed(2) + "deg");
      moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > .01;
      if (moving) requestAnimationFrame(step);
    }
    function go(x, y) {
      goal.x = x;
      goal.y = y;
      if (moving) return;
      moving = true;
      before = performance.now();
      requestAnimationFrame(step);
    }
    card.addEventListener("pointermove", function (event) {
      if (event.pointerType !== "mouse") return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      go((.5 - y) * 2 * most, (x - .5) * 2 * most);
    });
    card.addEventListener("pointerleave", function () { go(0, 0); });
  }

  // ------------------------------------------------- News and next projects
  function drawUpdates() {
    // Western digits in both languages, as in the game.
    const format = new Intl.DateTimeFormat(language === "ar" ? "ar-LY-u-nu-latn" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
    const news = DATA.announcements.slice(0, 2).map(function (item) {
      const date = new Date(item.date + "T00:00:00Z");
      return { name: local(item.title), side: isNaN(date) ? item.date : format.format(date), url: item.url };
    });
    const projects = DATA.projects.map(function (item) {
      return { name: local(item.name), side: local(item.status), url: item.url };
    });
    get("updates").replaceChildren.apply(get("updates"), news.concat(projects).map(function (item) {
      const row = make("li");
      row.append(isWebAddress(item.url) ? anchor("", item.name, item.url) : make("strong", "", item.name), make("span", "", item.side));
      return row;
    }));
  }

  function drawLink() {
    const id = LINK.getSavedId();
    get("link-status").textContent = id ? word("saved").replace("{id}", id) : word("notConnected");
    get("link-remove").hidden = !id;
    get("link-form").classList.remove("connected");
    get("link-help").textContent = word(helpKey);
    get("user-id").setAttribute("aria-invalid", String(helpKey === "wrong"));
    if (!id || !LINK.isEnabled()) return;
    LINK.fetchProfile(id).then(function (profile) {
      if (!profile || LINK.getSavedId() !== id) return;
      const points = profile.points === null ? "" : " · " + word("points").replace("{points}", String(profile.points));
      get("link-status").textContent = word("connected").replace("{name}", profile.name || id) + points;
      get("link-form").classList.add("connected");
    }).catch(function () {
      if (LINK.getSavedId() === id) get("link-status").textContent = word("failed");
    });
  }

  function draw() {
    drawFixedText();
    drawGame();
    drawPlaces();
    drawPlace();
    drawChannels();
    drawUpdates();
    drawLink();
  }

  function firstLanguage() {
    const asked = new URLSearchParams(location.search).get("lang");
    if (TEXT[asked]) return asked;
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      if (TEXT[saved]) return saved;
    } catch (error) { /* storage is refused: go on without it */ }
    return /^ar/i.test(navigator.language || "") ? "ar" : "en";
  }

  get("language").addEventListener("click", function () {
    language = language === "ar" ? "en" : "ar";
    try { localStorage.setItem(LANGUAGE_KEY, language); } catch (error) { /* not kept */ }
    draw();
  });

  get("link-form").addEventListener("submit", function (event) {
    event.preventDefault();
    // Arabic keyboards can type ٠١٢ or ۰۱۲.
    const id = get("user-id").value.trim()
      .replace(/[٠-٩]/g, function (digit) { return String(digit.charCodeAt(0) - 0x660); })
      .replace(/[۰-۹]/g, function (digit) { return String(digit.charCodeAt(0) - 0x6f0); });
    helpKey = !LINK.isValidId(id) ? "wrong" : LINK.saveId(id) ? "help" : "refused";
    if (helpKey === "help") get("user-id").value = "";
    drawLink();
    if (helpKey === "wrong") get("user-id").focus();
  });

  get("link-remove").addEventListener("click", function () {
    LINK.forgetId();
    helpKey = "help";
    drawLink();
    get("user-id").focus();
  });

  language = firstLanguage();
  draw();
})();
