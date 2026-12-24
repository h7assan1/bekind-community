/*
  Roblox account link: a switched-off placeholder.

  Today it only remembers a UserId in the visitor's own browser. It sends nothing and
  shows no balance.

  To connect it later:
    1. Build a small server of your own. It holds the Roblox Open Cloud key and reads
       the DataStore. The key must never be in this folder.
    2. The server must confirm that the visitor owns the account (Roblox sign-in with
       OAuth 2.0). A UserId is public, so a typed number proves nothing.
    3. In data.js set robloxLink.enabled to true and endpoint to the server's address.
       The server answers GET <endpoint>?userId=123 with { "name": "...", "points": 0 }.
*/
window.BKRobloxLink = (function () {
  "use strict";
  const KEY = "bk-roblox-userid";
  const settings = (window.BK_DATA && window.BK_DATA.robloxLink) || {};

  // A browser can refuse storage, for example in private windows.
  function store(action) {
    try { return action(window.localStorage); } catch (error) { return null; }
  }

  return {
    isEnabled: function () {
      return settings.enabled === true && /^https:\/\//.test(settings.endpoint || "");
    },
    isValidId: function (text) {
      return /^[1-9]\d{0,15}$/.test(text);
    },
    getSavedId: function () {
      const id = store(function (s) { return s.getItem(KEY); }) || "";
      return this.isValidId(id) ? id : "";
    },
    // Returns false if the browser did not keep it.
    saveId: function (id) {
      return this.isValidId(id) && store(function (s) { s.setItem(KEY, id); return true; }) === true;
    },
    forgetId: function () {
      store(function (s) { s.removeItem(KEY); });
    },
    // Gives { name, points }, or null while the link is switched off.
    fetchProfile: async function (id) {
      if (!this.isEnabled() || !this.isValidId(id)) return null;
      const address = new URL(settings.endpoint);
      address.searchParams.set("userId", id);
      const answer = await fetch(address, { credentials: "include" });
      if (!answer.ok) throw new Error("Profile lookup failed: " + answer.status);
      const data = await answer.json();
      const points = Number(data.points);
      return { name: String(data.name || ""), points: Number.isFinite(points) ? points : null };
    }
  };
})();
