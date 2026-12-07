var SAMPLE_URL = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
var TITLES = [
  { id: "sample-movie", name: "Sample Movie", year: 2024, episodes: 1 }
];
function toTitle(t) {
  return AnimeTitle({
    id: t.id,
    russianName: t.name,
    englishName: t.name,
    originalName: t.name,
    year: t.year,

    type: "movie",
    episodeCount: t.episodes,
    posterUrl: null,
    status: "released",
    description: "Test title",
    genres: []
  });
}
function findTitle(id) {
  for (var i = 0; i < TITLES.length; i++) {
    if (TITLES[i].id === String(id)) return TITLES[i];
  }
  return TITLES[0];
}
var Provider = {
  search: function (requestJson) {
    var req = JSON.parse(requestJson);
    var q = String(req.query || "").toLowerCase();
    var out = [];
    for (var i = 0; i < TITLES.length; i++) {
      if (!q || TITLES[i].name.toLowerCase().indexOf(q) >= 0) out.push(toTitle(TITLES[i]));
    }
    return out;
  },
  latest: function (limit) {
    var n = Math.min(Math.max(limit || 20, 1), 50);
    var out = [];
    for (var i = 0; i < TITLES.length && i < n; i++) out.push(toTitle(TITLES[i]));
    return out;
  },
  getSettings: function () {
    return { sortOptions: [{ id: "year", title: "Year" }], filters: [] };
  },
  getById: function (id) { return toTitle(findTitle(id)); },
  getPlaybackGroups: function (titleId) {
    var t = findTitle(titleId);
    var eps = [];
    for (var i = 1; i <= t.episodes; i++) eps.push({ id: String(i), number: i, title: "Episode " + i });
    return [{ id: String(titleId), title: "Sample", episodes: eps, qualityLabel: null }];
  },
  getPlayerLinks: function (titleId, groupId, episodeId) {
    return [{
      url: SAMPLE_URL,
      type: "DIRECT_MP4",
      quality: "480p",
      headers: {},
      playerName: "Sample",
      translation: "HardSub",
      segments: [],
      videoId: null,
      subtitles: []
    }];
  }
};