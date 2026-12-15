/* ═══════════════════════════════════════════════════════════════
   ▓▓▓  SITE CONFIGURATION — ADD YOUR STREAMING SITES HERE  ▓▓▓
   ═══════════════════════════════════════════════════════════════

   Each site entry:
   {
     name:  "Display Name",
     tags:  [ "anime" | "movies" | "series" ],   ← one or more
     url:   "https://example.com/{PARAM}/{PARAM}"
   }

   DISPLAY RULES:
   • Anime specialist  → tags has "anime" but NOT all three
   • Movie specialist  → tags has "movies" but NOT all three
   • Series specialist → tags has "series" but NOT all three
   • Generalist        → tags has ALL THREE (shown at bottom always)

   When you open a page, this site shows:
   • ANIME  → anime specialists (file order) → then generalists
   • MOVIE  → movie specialists (file order) → then generalists
   • TV     → series specialists (file order) → then generalists

   ── AVAILABLE {PARAM} TOKENS ────────────────────────────────
   TITLES:
     {TITLE}                "Attack on Titan"
     {TITLE_PLUS}           "Attack+on+Titan"
     {TITLE_SLUG}           "attack-on-titan"
     {TITLE_UNDERSCORE}     "attack_on_titan"
     {TITLE_ROMANJI}        "Shingeki no Kyojin"
     {TITLE_ROMANJI_PLUS}   "Shingeki+no+Kyojin"
     {TITLE_ROMANJI_SLUG}   "shingeki-no-kyojin"
     {YEAR}                 "2013"

   SEASON / EPISODE (TV only):
     {S}  {SS}  {S01}  {SEASON1}  {SEASON_DASH}
     {E}  {EE}  {E01}  {EPISODE1} {EPISODE_DASH}
     {EP_TITLE}  {EP_TITLE_PLUS}  {EP_TITLE_SLUG}  {EP_TITLE_UNDERSCORE}

   NEXT-TO-WATCH (recommended for episode links):
     {NEXT_S}  {NEXT_SS}  {NEXT_S01}
     {NEXT_E}  {NEXT_EE}  {NEXT_E01}

   TYPE STRINGS:
     {TYPE}              "tv" / "anime" / "movie"
     {TYPES}             "shows" / "anime" / "movies"
     {TYPE_SHOW}         "show" / "movie"       (outputs "show" for anime)
     {TYPE_SHOWS}        "shows" / "movies"     (outputs "shows" for anime)
     {TYPE_SERIES_MOVIE} "series" / "movie"     (outputs "series" for anime)
     {TYPE_SERIES_MOVIES}"series" / "movies"
     {TYPE_TV}           "tv" / "movie" / "tv"  (use when site labels anime as "tv")
     {TYPE_SERIES}       "series" / "movie"     (alias for TYPE_SERIES_MOVIE)
     {ANIME_TYPE}        "tv" / "movie" / "ova" / "special"  (anime only)

   CUSTOM TYPE MAPPING (For Edge Cases):
     If a site uses non-standard type strings (e.g., "serial" instead of "tv"),
     you can define a custom mapping inline instead of hardcoding it in JS.

     Syntax: {!TYPE TV='value' ANIME='value' MOVIE='value'}

     Example: {!TYPE TV='serial' ANIME='serial' MOVIE='film'}
     • If current type is TV, outputs "serial"
     • If current type is ANIME, outputs "serial"
     • If current type is MOVIE, outputs "film"

     If a type is omitted from the mapping, it falls back to the default
     type string ("tv", "anime", or "movie").

   CUSTOM ID MAPPING:
     If a site requires different IDs depending on the media type
     (e.g., TMDB for movies/TV, but AniList for anime), you can map them inline.

     Syntax: {!ID TV='param_name' ANIME='param_name' MOVIE='param_name'}

     Example: {!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}
     • If current type is TV, outputs the TMDB ID
     • If current type is ANIME, outputs the ANILIST ID
     • If current type is MOVIE, outputs the TMDB ID

     The values inside the quotes must match the parameter names
     (e.g., "tmdb", "anilist", "imdb", "kitsu", "tvdb", "imdb_mal").

   IDs:
     {SIMKL_ID}  {IMDB}  {TMDB}  {KITSU}
     {ANILIST}   {TVDB}  {TVDB_SLUG}  {TVDB_EP_ID}  {IMDB_MAL}
   ────────────────────────────────────────────────────────── */

const SITES = [

  /* ── ANIME SPECIALISTS ─────────────────────────────────── */

  {
    name: "Miruro",
    tags: ["anime"],
    url: "https://www.miruro.cx/search?query={TITLE_PLUS}&sort=-popularity",
    malsync: true
  },

  {
    name: "RE:ANIME",
    tags: ["anime"],
    url: "https://reanime.cz/search?q={TITLE}",
    malsync: true
  },

  {
    name: "Enma",
    tags: ["anime"],
    url: "https://www.enma.lol/watch/{TITLE_SLUG}-{ANILIST}?ep={NEXT_E}"
  },

  /*{
    name: "Just4Anime",
    tags: ["anime"],
    url: "https://just4anime.online/watch/{ANILIST}?n={NEXT_E}&server=jin&type=sub"
  },*/

  /*{
    name: "Shiroko",
    tags: ["anime"],
    url: "https://shiroko.co/watch?id={ANILIST}&n={NEXT_E}&dub=false&provider=zen"
  },*/

  /*{
    name: "AniKitty",
    tags: ["anime"],
    url: "https://anikitty.moe/anime/watch?anime={ANILIST}&episode=ep-{NEXT_E}"
  },*/

  /*{
    name: "AniKuro",
    tags: ["anime"],
    url: "https://anikuro.ru/watch/{ANILIST}:{NEXT_E}"
  },*/

  {
    name: "AnimeFrenzy",
    tags: ["anime"],
    url: "https://animefrenzy.cc/watch/{IMDB_MAL}/{NEXT_E}"
  },

  /*{
    name: "AniChan",
    tags: ["anime"],
    url: "https://anichan.net/anime/{ANILIST}?ep={NEXT_E}"
  },*/

  {
    name: "AniLast",
    tags: ["anime"],
    url: "https://anilast.xyz/watch/{ANILIST}/{NEXT_E}?anilistId={ANILIST}"
  },

  {
    name: "2dhive",
    tags: ["anime"],
    url: "https://2dhive.com/episode?anime={IMDB_MAL}&ep_num={NEXT_E}"
  },

  {
    name: "AniXo",
    tags: ["anime"],
    url: "https://anixo.live/watch/{ANILIST}?ep={NEXT_E}",
    backups: [
      "https://anixo.cfd/watch/{ANILIST}?ep={NEXT_E}"
    ]
  },

  {
    name: "Zenbu",
    tags: ["anime"],
    url: "https://zen-bu.cc/anime/{ANILIST}/watch/{NEXT_E}"
  },

  {
    name: "WatchAnimeX",
    tags: ["anime"],
    url: "https://watchanimez.me/watch/{ANILIST}?ep={NEXT_E}"
  },

  {
    name: "Itasha",
    tags: ["anime"],
    url: "https://itasha.live/watch/anime/{ANILIST}?ep={NEXT_E}"
  },

  {
    name: "CortexAnime",
    tags: ["anime"],
    url: "https://www.cortanime.eu/watch/{ANILIST}/{NEXT_E}"
  },

  {
    name: "0Neko",
    tags: ["anime"],
    url: "https://0neko.cc/#/watch/{ANILIST}/{NEXT_E}"
  },

  {
    name: "YomeZone",
    tags: ["anime"],
    url: "https://yumezone.live/watch/{ANILIST}/{NEXT_E}"
  },

  {
    name: "Yenime",
    tags: ["anime"],
    url: "https://yenime.net/watch/{IMDB_MAL}/{NEXT_E}"
  },

  /*{
    name: "AnimeTV+",
    tags: ["anime"],
    url: "https://animetvplus.xyz/watch/{TITLE_SLUG}-{IMDB_MAL}/episode-{NEXT_E}"
  },*/

  {
    name: "AniStream",
    tags: ["anime"],
    url: "https://anistream.one/watch/{TITLE_SLUG}-{ANILIST}-episode-{NEXT_E}"
  },

  /*{
    name: "LuffyTV",
    tags: ["anime"],
    url: "https://luffytv.live/watch/{ANILIST}/{TITLE_SLUG}?ep={NEXT_E}"
  },*/

  {
    name: "AniChan",
    tags: ["anime"],
    url: "https://anichan.to/anime/{ANILIST}/{TITLE_SLUG}/{NEXT_E}"
  },

  {
    name: "AnimeDex",
    tags: ["anime"],
    url: "https://animedex.fun/watch/{TITLE_SLUG}-{ANILIST}/ep-{NEXT_E}"
  },

  /*{
    name: "AniClipse",
    tags: ["anime"],
    url: "https://aniclipse.com/watch/{ANILIST}/{TITLE_SLUG}/episode/{NEXT_E}?server=megaplay&type=sub"
  },*/

  /*{
    name: "Luna",
    tags: ["anime"],
    url: "https://luna-stream.me/anime/{TITLE_SLUG}-{ANILIST}/ep{NEXT_E}/sub?host=Zenith"
  },*/

  {
    name: "Sankanime",
    tags: ["anime"],
    url: "https://sankanime.web.id/watch/{TITLE_SLUG}-{ANILIST}?ep={NEXT_E}"
  },

  /*{
    name: "PirateXPlay",
    tags: ["anime"],
    url: "https://piratexplay.cc/episode/{TITLE_SLUG}-season-{NEXT_S}-{TMDB}-{NEXT_S}x{NEXT_E}/"
  },*/

  /*{
    name: "Zanora",
    tags: ["anime"],
    url: "https://zanora.lol/watch/{ANILIST}?ep={NEXT_E}"
  },*/

  {
    name: "ANIME-DUNYA",
    tags: ["anime"],
    url: "https://anime-dunya.com/en/play/{IMDB_MAL}/{NEXT_E}"
  },

  {
    name: "PimpAnime",
    tags: ["anime"],
    url: "https://pimpanime.nl/{TITLE_SLUG}-{ANILIST}/episode-{NEXT_E}"
  },

  {
    name: "Tatakai",
    tags: ["anime"],
    url: "https://tatakai.me/watch/{ANILIST}%3Fep%3D{NEXT_E}"
  },

  {
    name: "Kuroko",
    tags: ["anime"],
    url: "https://kuroko.cc/watch?id={ANILIST}&ep={NEXT_E}"
  },

  /*{
    name: "animeY",
    tags: ["anime"],
    url: "https://animey.to/watch/{TITLE_SLUG}-{ANILIST}?episode={NEXT_E}&server=hikari&lang=sub"
  },*/

  {
    name: "HinataTV",
    tags: ["anime"],
    url: "https://hinatatv.site/watch/{ANILIST}?ep={NEXT_E}"
  },

  {
    name: "KOI",
    tags: ["anime"],
    url: "https://koianime.lol/watch/{ANILIST}-{TITLE_ROMANJI_SLUG}/{NEXT_E}"
  },

  /*{
    name: "Aniclover",
    tags: ["anime"],
    url: "https://aniclover.cc/watch/{ANILIST}/{NEXT_E}"
  },*/

  {
    name: "AniHost",
    tags: ["anime"],
    url: "https://anihosts.xyz/watch/{TITLE_SLUG}-{ANILIST}/{NEXT_E}"
  },

  {
    name: "Anilet",
    tags: ["anime"],
    url: "https://anilet.fi/{TYPE}/{ANILIST}/{TITLE_SLUG}/{NEXT_E}"
  },

  {
    name: "AnimeVyre",
    tags: ["anime"],
    url: "https://animevyre.net/{TYPE}/{ANILIST}/{TITLE_SLUG}/episode/{NEXT_E}"
  },

  {
    name: "JJBA",
    tags: ["anime"],
    url: "https://jjba.lol/watch/{ANILIST}/{NEXT_E}"
  },

  /*{
    name: "AniVibe",
    tags: ["anime"],
    url: "https://anivibe.to/watch/{TITLE_SLUG}-season-{NEXT_S}-episode-{NEXT_E}"
  },*/

  {
    name: "ANIMOTVSLASH",
    tags: ["anime"],
    url: "https://animotvslash.org/{TITLE_SLUG}-episode-{NEXT_E}/"
  },

  {
    name: "Aniwatch",
    tags: ["anime"],
    url: "https://aniwatchtv.ro/{TITLE_SLUG}-episode-{NEXT_E}/"
  },

  /*{
    name: "KotoTV",
    tags: ["anime"],
    url: "https://kototv.to/anime/{TITLE_SLUG}/watch/{NEXT_E}"
  },*/

  {
    name: "KooAnime",
    tags: ["anime"],
    url: "https://kooanime.lol/watch/{TITLE_SLUG}?ep={NEXT_E}&lang=sub&server=HD-2"
  },

  {
    name: "9ime",
    tags: ["anime"],
    url: "https://9ime.live/watch/{TITLE_SLUG}?ep={NEXT_E}"
  },

  {
    name: "Meguanime",
    tags: ["anime"],
    url: "https://meguanime.com/anime/{ANILIST}"
  },

  {
    name: "Animeya",
    tags: ["anime"],
    url: "https://animeya.cc/watch/{TITLE_SLUG}-{ANILIST}"
  },

  {
    name: "AniKairo",
    tags: ["anime"],
    url: "https://anikairo.site.je/watch.php?id={ANILIST}"
  },

  {
    name: "Aniflix",
    tags: ["anime"],
    url: "https://aniflix.uno/{TYPE}/info?id={ANILIST}"
  },

  {
    name: "BAnime",
    tags: ["anime"],
    url: "https://banime.top/anime/{TITLE_SLUG}"
  },

  {
    name: "AnimeWorld",
    tags: ["anime"],
    url: "https://watchanimeworld.one/series/{TITLE_SLUG}/"
  },

  /*{
    name: "AV1please",
    tags: ["anime"],
    url: "https://av1please.com/anime/{TITLE_SLUG}"
  },*/

  /*{
    name: "OniAnime",
    tags: ["anime"],
    url: "https://onianime.eu/catalog?page=1&search={TITLE_PLUS}"
  },*/

  {
    name: "anipm.pk",
    tags: ["anime"],
    url: "https://anipm.pk/anime?q={TITLE}",
    backups: [
      "https://ani.vg/anime?q={TITLE}",
      "https://ani.nz/anime?q={TITLE}"
    ]
  },

  {
    name: "anv",
    tags: ["anime"],
    url: "https://anv.to/browse?q={TITLE}"
  },

  {
    name: "AniLight",
    tags: ["anime"],
    url: "https://anilight.live/browse?q={TITLE_ROMANJI_PLUS}"
  },

  {
    name: "Anikoto",
    tags: ["anime"],
    url: "https://anikoto.cz/filter?keyword={TITLE_PLUS}"
  },

  {
    name: "AnimixPlay",
    tags: ["anime"],
    url: "https://animixplay.fun/?q={TITLE}"
  },

  /*{
    name: "Anime Episode Series",
    tags: ["anime"],
    url: "https://animeepisodeseries.com/?s={TITLE_PLUS}"
  },*/

  {
    name: "aniWave",
    tags: ["anime"],
    url: "https://aniwaves.tv/filter?keyword={TITLE_PLUS}"
  },

  /*{
    name: "KissAnime",
    tags: ["anime"],
    url: "https://kissanime.com.ru/Search/?s={TITLE_PLUS}"
  },*/

  /*{
    name: "animehub",
    tags: ["anime"],
    url: "https://animehub.ac/search/{TITLE_PLUS}"
  },*/

  {
    name: "UniqueStream",
    tags: ["anime"],
    url: "https://anime.uniquestream.net/search?q={TITLE_PLUS}"
  },

  {
    name: "Otakutsu",
    tags: ["anime"],
    url: "https://otakutsu.cc/browse?query={TITLE}"
  },

  /*{
    name: "Animelok",
    tags: ["anime"],
    url: "https://animelok.live/search?keyword={TITLE_PLUS}"
  },*/

  {
    name: "MKissa",
    tags: ["anime"],
    url: "https://mkissa.to/search/anime?sortBy=Latest_Update&sortDirection=-1&query={TITLE_PLUS}&tr=sub&cty=ALL"
  },

  /*{
    name: "zenkai",
    tags: ["anime"],
    url: "https://zenkai.to/filter?keyword={TITLE_PLUS}"
  },*/

  {
    name: "Anizone",
    tags: ["anime"],
    url: "https://anizone.to/anime?search={TITLE_PLUS}"
  },

  /*{
    name: "4Animo",
    tags: ["anime"],
    url: "https://4animo.xyz/search?keyword={TITLE}"
  },*/

  {
    name: "KickAssAnime",
    tags: ["anime"],
    url: "https://kaa.lt/search?q={TITLE}"
  },

  /*{
    name: "AnimeVerse",
    tags: ["anime"],
    url: "https://animeverse.to/search?q={TITLE_PLUS}"
  },*/

  /*{
    name: "AniDB",
    tags: ["anime"],
    url: "https://anidb.app/browse?q={TITLE}"
  },*/

  /*{
    name: "Anify",
    tags: ["anime"],
    url: "https://anify.to/search/?searchtext={TITLE}"
  },*/

  {
    name: "RamenFlix",
    tags: ["anime"],
    url: "https://www.ramenflix.com/search?keyword={TITLE}"
  },

  {
    name: "Animeyubi",
    tags: ["anime"],
    url: "https://animeyubi.com/?search={TITLE_PLUS}"
  },

  /*{
    name: "Anime-Loads",
    tags: ["anime"],
    url: "https://www.anime-loads.org/search?q={TITLE_PLUS}"
  },*/

  {
    name: "Animegers",
    tags: ["anime"],
    url: "https://animegers.com/search?keyword={TITLE_PLUS}"
  },

  {
    name: "PAHENIME",
    tags: ["anime"],
    url: "https://pahenime.com/search?q={TITLE}"
  },

  {
    name: "AniDream",
    tags: ["anime"],
    url: "https://anidream.to/browse?q={TITLE_PLUS}"
  },

  {
    name: "AniClipse",
    tags: ["anime"],
    url: "https://aniclipse.com/search?q={TITLE}"
  },

  {
    name: "WeebTube",
    tags: ["anime"],
    url: "https://weebtube.cc/search?q={TITLE}"
  },

  {
    name: "Aniyan",
    tags: ["anime"],
    url: "https://aniyan.to/search?keyword={TITLE_PLUS}"
  },

  {
    name: "Tsukuyomi",
    tags: ["anime"],
    url: "https://tsukuyomi.tv/search?q={TITLE_PLUS}"
  },

  {
    name: "Anikura",
    tags: ["anime"],
    url: "https://anikura.club/library?q={TITLE}"
  },

  {
    name: "way2anime",
    tags: ["anime"],
    url: "https://anime.way2movies.vip/search?q={TITLE_PLUS}"
  },

  {
    name: "MMani.com",
    tags: ["anime"],
    url: "https://mmani.bluesagenaturals.com/search/?wd={TITLE_PLUS}"
  },

  /* ── MOVIE SPECIALISTS ─────────────────────────────────── */

  /*{
    name: "Fsharetv",
    tags: ["movies"],
    url: "https://fsharetv.cc/w/{TITLE_SLUG}-episode-1-{IMDB}"
  },*/

  {
    name: "Filmo",
    tags: ["movies"],
    url: "https://filmo.to/search?q={TITLE_PLUS}"
  },

  {
    name: "AZMovies",
    tags: ["movies"],
    url: "https://azmovies.to/search?q={TITLE_PLUS}"
  },

  /* ── SERIES SPECIALISTS ────────────────────────────────── */

  {
    name: "NOXX",
    tags: ["series"],
    url: "https://noxx.gg/{TYPE}/{TITLE_SLUG}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "Best Series",
    tags: ["series"],
    url: "https://bstsrs.in/show/{TITLE_SLUG}-s0{NEXT_S}e0{NEXT_E}/season/{NEXT_S}/episode/{NEXT_E}"
  },

  /*{
    name: "FunnierMoments",
    tags: ["series"],
    url: "https://www.funniermoments.net/?s={TITLE_PLUS}"
  },*/

  /*{
    name: "MegaCartoons",
    tags: ["series"],
    url: "https://www.megacartoons.net/?s={TITLE_PLUS}"
  },*/

  /*{
    name: "B98.TV",
    tags: ["series"],
    url: "https://www.b98.tv/?s={TITLE_PLUS}&search=Search"
  },*/

  /*{
    name: "ToonTales",
    tags: ["series"],
    url: "https://www.toontales.net/?s={TITLE_PLUS}&search=Search"
  },*/

  /*{
    name: "SuperCartoons",
    tags: ["series"],
    url: "https://www.supercartoons.net/?s={TITLE_PLUS}&search=Search"
  },*/

  /* ── MOVIES + SERIES (anime not supported) ─────────────── */

  /*{
    name: "FishyStream",
    tags: ["movies", "series"],
    url: "https://master.fishystream-app.pages.dev/watch/{TMDB}?type={TYPE_TV}&season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "Movy",
    tags: ["movies", "series"],
    url: "https://www.movy.sx/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "Kaizoku",
    tags: ["movies", "series"],
    url: "https://kaizoku.site/watch/{TYPE_SHOW}/{TMDB}{!TYPE TV='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&ep=' MOVIE=''}{NEXT_E}"
  },

  /*{
    name: "Abibli",
    tags: ["movies", "series"],
    url: 'https://abibli.com/{!TYPE TV="series" ANIME="series" MOVIE="movie"}/{TITLE_SLUG}-{YEAR}'
  },*/

  {
    name: "YesMovies",
    tags: ["movies", "series"],
    url: "https://ww2.yesmovies.ag/search.html?q={TITLE_PLUS}"
  },

  /*{
    name: "KimCartoon",
    tags: ["movies", "series"],
    url: "https://kimcartoon.si/Search/?s={TITLE}"
  },*/

  {
    name: "StreamingUnity",
    tags: ["movies", "series"],
    url: "https://streamingunity.day/en/search?q={TITLE}"
  },

  /* ── GENERALISTS (all three — shown at bottom always) ──── */

  /*{
    name: "Gaiaflix (support malsync)",
    tags: ["movies", "series", "anime"],
    url: "https://gaiaflix.live/#/watch/{TYPE}/{TMDB}?season={NEXT_S}&episode={NEXT_E}&dub=sub"
  },*/

  /*{
    name: "67movies",
    tags: ["movies", "series", "anime"],
    url: "https://67movies.net/watch/{TYPE}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  {
    name: "hexa",
    tags: ["movies", "series", "anime"],
    url: "https://hexa.su/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "Vumeto",
    tags: ["anime", "movies", "series"],
    url: "https://vumeto.live/#/watch/{!TYPE TV='series' ANIME='anime' MOVIE='movies'}/{TMDB}?type={TYPE_TV}&season={NEXT_S}&episode={NEXT_E}"
  },

  {
    name: "PiePrime",
    tags: ["anime", "movies", "series"],
    url: "https://pieprime.cc{!TYPE TV='' ANIME='/' MOVIE=''}{!TYPE TV='' ANIME='anime' MOVIE=''}/watch/{TITLE_SLUG}-{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}{!TYPE TV='?type=' ANIME='' MOVIE='?type='}{!TYPE TV='tv' ANIME='' MOVIE='movie'}{!TYPE TV='&season=' ANIME='' MOVIE=''}{!ID TV='NEXT_S'}{!TYPE TV='&episode=' ANIME='?ep=' MOVIE=''}{NEXT_E}"
  },

  /*{
    name: "STELLAR",
    tags: ["movies", "series", "anime"],
    url: "https://stellar.gdn/watch/{TYPE}/{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}?s={NEXT_S}&e={NEXT_E}"
  },*/

  {
    name: "ArrowTV",
    tags: ["anime", "movies", "series"],
    url: "https://arrowtv.net/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  {
    name: "7Movies",
    tags: ["anime", "movies", "series"],
    url: "https://7movies.mn/{TYPE_TV}/{TMDB}/watch?season={NEXT_S}&episode={NEXT_E}"
  },

  {
    name: "SweetFox",
    tags: ["anime", "movies", "series"],
    url: "https://sweetfox.st/#watch/{TYPE_TV}/{TMDB}?s={NEXT_S}&e={NEXT_E}"
  },

  {
    name: "MeowTV",
    tags: ["movies", "series", "anime"],
    url: "https://meowtv.ru/play/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "Coreflix",
    tags: ["movies", "series", "anime"],
    url: "https://coreflix.tv/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "Movy",
    tags: ["anime", "movies", "series"],
    url: "https://www.movy.sx/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "Cinejoy",
    tags: ["anime", "movies", "series"],
    url: "https://cinejoy.pk/watch/{TYPE_TV}/{TMDB}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_S}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}"
  },

  /*{
    name: "AniCine",
    tags: ["movies", "series", "anime"],
    url: "https://anicine.xyz/watch/{TYPE}/{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}-{TITLE_SLUG}?s={NEXT_S}&e={NEXT_E}"
  },*/

  /*{
    name: "ZenCine",
    tags: ["movies", "series", "anime"],
    url: "https://zencine.org/{!TYPE TV='series' ANIME='anime' MOVIE='movies'}/{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}?watch=1&season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "FishyStream",
    tags: ["movies", "series", "anime"],
    url: "https://fishystream-app.pages.dev/watch/{TMDB}?type={!TYPE TV='tv' ANIME='tv' MOVIE='movie'}&season={NEXT_S}&episode={NEXT_E}&dub=true"
  },

  {
    name: "ThugTV",
    tags: ["anime", "movies", "series"],
    url: "https://thugtv.st/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}?play=1&s={NEXT_S}&e={NEXT_E}"
  },

  /*{
    name: "FLIKER",
    tags: ["movies", "series", "anime"],
    url: "https://fliker.freebuff.app/watch/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  /*{
    name: "Warflix",
    tags: ["movies", "series", "anime"],
    url: "https://warflix.im/{!TYPE TV='series' ANIME='series' MOVIE='film'}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "Anixtv",
    tags: ["movies", "series", "anime"],
    url: "https://anixx.fun/watch?id={TMDB}&type={TYPE_TV}&season={NEXT_S}&episode={NEXT_E}"
  },

  /*{
    name: "321movies",
    tags: ["movies", "series", "anime"],
    url: "https://321movies.xyz/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}/player"
  },*/

  {
    name: "Redflix",
    tags: ["anime", "movies", "series"],
    url: "https://redflix.ac/play?id={TMDB}&type={TYPE_TV}&season={NEXT_S}&episode={NEXT_E}"
  },

  /*{
    name: "FluxTV",
    tags: ["movies", "series", "anime"],
    url: "https://fluxtv.cc/#/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}?server=fluxtv-main"
  },*/

  /*{
    name: "Flnk",
    tags: ["movies", "series", "anime"],
    url: "https://flnk.fun/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  /*{
    name: "NOVA",
    tags: ["movies", "series", "anime"],
    url: "https://novahd.cc/watch/{!TYPE TV='s' ANIME='s' MOVIE='m'}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  /*{
    name: "NOVERA",
    tags: ["movies", "series", "anime"],
    url: "https://novera.tv/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },*/

  /*{
    name: "Sleepy",
    tags: ["movies", "series", "anime"],
    url: "https://xullys.xyz/watch/{TMDB}?t={TYPE_TV}&s={NEXT_S}&e={NEXT_E}"
  },*/

  /*{
    name: "nextbox",
    tags: ["movies", "series", "anime"],
    url: "https://nextbox.uno/player/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  /*{
    name: "Reelix",
    tags: ["movies", "series", "anime"],
    url: "https://reelix.ac/watch/{TYPE_TV}/{TITLE_SLUG}-{TMDB}?s={NEXT_S}&e={NEXT_E}"
  },*/

  {
    name: "Vivarium",
    tags: ["anime", "movies", "series"],
    url: "https://vivarium.st/{!TYPE TV='s' ANIME='s' MOVIE='m'}/{TITLE_SLUG}-{TMDB}?w=1&s={NEXT_S}&e={NEXT_E}"
  },

  {
    name: "TonkaCine",
    tags: ["movies", "series", "anime"],
    url: "https://tonkacine.watch/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}?server=2"
  },

  /*{
    name: "Cinemove",
    tags: ["movies", "series", "anime"],
    url: "https://cinemove.cc/watch/{!TYPE TV='show' ANIME='show' MOVIE='movie'}/{TMDB}?s={NEXT_S}&e={NEXT_E}"
  },*/

  /*{
    name: "Streamo",
    tags: ["movies", "series", "anime"],
    url: "https://streamo.pro/{!TYPE TV='series' ANIME='anime' MOVIE='movies'}/{TMDB}?play=1&s={NEXT_S}&e={NEXT_E}"
  },*/

  {
    name: "Vuflix",
    tags: ["movies", "series", "anime"],
    url: "https://vuflix.co/{TYPE_TV}/{TITLE_SLUG}/{TMDB}?s={NEXT_S}&e={NEXT_E}"
  },

  {
    name: "Flixtrz",
    tags: ["movies", "series", "anime"],
    url: "https://flixtrz.com/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  /*{
    name: "Stigstream",
    tags: ["movies", "series", "anime"],
    url: "https://stigstream.ru/{TYPE_TV}/watch/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  /*{
    name: "ChillFlix",
    tags: ["movies", "series", "anime"],
    url: "https://chillflix.to/watch/{TYPE_TV}-{TMDB}?play=1&season={NEXT_S}&episode={NEXT_E}"
  },*/

  /*{
    name: "Screenscape",
    tags: ["movies", "series", "anime"],
    url: "https://screenscape.me/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  {
    name: "Cinezo",
    tags: ["anime", "movies", "series"],
    url: "https://www.cinezo.st/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  /*{
    name: "CineBolt",
    tags: ["movies", "series", "anime"],
    url: "https://cinebolt.net/{TYPE_TV}/{TMDB}/watch?play=true&season={NEXT_S}&episode={NEXT_E}"
  },*/

  /*{
    name: "Watchott",
    tags: ["movies", "series", "anime"],
    url: "https://watchott.org/play?id={TMDB}&type={TYPE_TV}&season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "Nxsha",
    tags: ["movies", "series", "anime"],
    url: "https://nxsha.space/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  /*{
    name: "Lunara",
    tags: ["movies", "series", "anime"],
    url: "https://lunara.watch/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },*/

  /*{
    name: "Icefy",
    tags: ["movies", "series", "anime"],
    url: "https://icefy.top/watch/{TYPE_TV}/{TMDB}?s={NEXT_S}&e={NEXT_E}"
  },*/

  /*{
    name: "StreamVaults",
    tags: ["movies", "series", "anime"],
    url: "https://streamvaults.ru/{TYPE_TV}/{TMDB}-{TITLE_SLUG}/season/{NEXT_S}/episode/{NEXT_E}"
  },*/

  {
    name: "CineVibe",
    tags: ["movies", "series", "anime"],
    url: "https://cinevibe.to/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  /*{
    name: "Nelvix",
    tags: ["movies", "series", "anime"],
    url: "https://nelvix.xyz/{TYPE_TV}/watch/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  {
    name: "AmberFlix",
    tags: ["movies", "series", "anime"],
    url: "https://www.amberflix.xyz/en/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  /*{
    name: "KaitoVault",
    tags: ["movies", "series", "anime"],
    url: "https://kaitovault.com/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "M-Zone",
    tags: ["anime", "movies", "series"],
    url: "https://m-zone.cc/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  /*{
    name: "RedFlix",
    tags: ["movies", "series", "anime"],
    url: "https://redflix.co/{TYPE_TV}/{TMDB}/watch?season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "CandleStream",
    tags: ["movies", "series", "anime"],
    url: "https://candlestream.xyz/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  /*{
    name: "1PrimeShow",
    tags: ["movies", "series", "anime"],
    url: "https://1primeshow.online/{TYPE_TV}/{TMDB}/watch?season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "Filmex",
    tags: ["movies", "series", "anime"],
    url: "https://filmex.to/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  /*{
    name: "1Shows",
    tags: ["movies", "series", "anime"],
    url: "https://www.1shows.org/{!TYPE TV='tv' ANIME='tv' MOVIE='movies'}/{TMDB}?streaming=true&season={NEXT_S}&episode={NEXT_E}"
  },*/

  {
    name: "youflex",
    tags: ["movies", "series", "anime"],
    url: "https://youflex.top/watch?type={TYPE_TV}&id={TMDB}&play=true&e={NEXT_E}&s={NEXT_S}&server=vidcx"
  },

  {
    name: "Cinebytv",
    tags: ["movies", "series", "anime"],
    url: "https://cinebytv.com/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  {
    name: "HDtodayz",
    tags: ["movies", "series", "anime"],
    url: "https://hdtodayz.net/watch/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  {
    name: "BINGEFLIX",
    tags: ["movies", "series", "anime"],
    url: "https://bingeflix.tv/{TYPE_TV}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  /*{
    name: "7REELS",
    tags: ["movies", "series", "anime"],
    url: "https://7reels.cc/{TYPE_TV}/{TMDB}/watch?s={NEXT_S}&e={NEXT_E}"
  },*/

  /*{
    name: "Watchroo",
    tags: ["movies", "series", "anime"],
    url: 'https://watchroo.com/player?type={TYPE_TV}&{!TYPE TV="tv_id" ANIME="tv_id" MOVIE="movie"}={TMDB}&season_no={NEXT_S}&episode_no={NEXT_E}'
  },*/

  {
    name: "Cinesuper",
    tags: ["anime", "movies", "series"],
    url: "https://cinesuper.lol/media/{TYPE_SERIES}-{TMDB}-{NEXT_S}-{NEXT_E}"
  },

  {
    name: "StreamGoblin",
    tags: ["movies", "series", "anime"],
    url: 'https://streamgoblin.com/player/{TYPE_TV}/{TMDB}{!TYPE TV="/season/" ANIME="/season/" MOVIE=" "}{NEXT_S}{!TYPE TV="/episode/" ANIME="/episode/" MOVIE=" "}{NEXT_E}'
  },

  {
    name: "Zoryva",
    tags: ["movies", "series", "anime"],
    url: 'https://zoryva.me/{!TYPE TV="tv" ANIME="anime" MOVIE="movie"}/{!ID TV="tmdb" ANIME="anilist" MOVIE="tmdb"}/{TITLE_SLUG}/{NEXT_S}/{NEXT_E}'
  },

  /*{
    name: "PopWatch",
    tags: ["movies", "series", "anime"],
    url: 'https://popwatch.to/watch/{!TYPE TV="tv" ANIME="tv" MOVIE="movie"}/{TMDB}{!TYPE TV="/season/" ANIME="/season/" MOVIE=""}{NEXT_S}{!TYPE TV="/episode/" ANIME="/episode/" MOVIE=""}{NEXT_E}'
  },*/

  {
    name: "WatchOrbit",
    tags: ["movies", "series", "anime"],
    url: "https://watchorbit.me/player/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}?src=0&srckey=vidsrc"
  },

  {
    name: "Nxsha",
    tags: ["movies", "series", "anime"],
    url: "https://web.nxsha.app/watch/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "NippleFlix",
    tags: ["anime", "movies", "series"],
    url: "https://ghostflix.cx/play?id={TMDB}&type={!TYPE TV='tv' ANIME='tv' MOVIE='movie'}&season={NEXT_S}&episode={NEXT_E}"
  },

  {
    name: "frameXTV",
    tags: ["anime", "movies", "series"],
    url: "https://framextv.fun/watch/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  /*{
    name: "ToFlix",
    tags: ["movies", "series", "anime"],
    url: "https://toflix.co/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}?play=true&s={NEXT_S}&e={NEXT_E}"
  },*/

  {
    name: "LightFlix",
    tags: ["movies", "series", "anime"],
    url: "https://lightflix.app/en/watch/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}-{NEXT_S}-{NEXT_E}"
  },

  {
    name: "ZetMoon",
    tags: ["movies", "series", "anime"],
    url: "https://zetmoon.live/watch?type={TYPE_TV}&id={TMDB}&play=true&e={NEXT_E}&s={NEXT_S}&server=playbox"
  },

  {
    name: "PopcornMovies",
    tags: ["movies", "series", "anime"],
    url: "https://popcornmovies.ac/watch/{TYPE_TV}/{TMDB}?s={NEXT_S}&e={NEXT_E}"
  },

  {
    name: "Atlantic",
    tags: ["anime", "movies", "series"],
    url: "https://atlantic.bz/watch/{TMDB}/{NEXT_S}/{NEXT_E}"
  },

  {
    name: "ChillFlix",
    tags: ["movies", "series", "anime"],
    url: "https://www.chillflix.lol/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}?play=true&s={NEXT_S}&e={NEXT_E}"
  },

  {
    name: "Stellar",
    tags: ["movies", "series", "anime"],
    url: "https://stellar.rip/en/watch/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}-{NEXT_S}-{NEXT_E}"
  },

  {
    name: "MovieNerds",
    tags: ["movies", "series", "anime"],
    url: "https://movienerds.site/watch/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}?season={NEXT_S}&episode={NEXT_E}"
  },

  {
    name: "Smashy Stream",
    tags: ["movies", "series", "anime"],
    url: "https://smashystream.xyz/{!TYPE TV='tv' ANIME='tv' MOVIE='movie'}/{TMDB}/watch?season={NEXT_S}&episode={NEXT_E}"
  },

  /*{
    name: "ZXC[Stream]",
    tags: ["movies", "series", "anime"],
    url: "https://zxcprime.icu/watch/{TYPE_TV}/{TMDB}/{NEXT_S}/{NEXT_E}"
  },*/

  {
    name: "Nexa",
    tags: ["series", "movies", "anime"],
    url: "https://nexa.mov/watch/{!TYPE TV='tmdb-tv' ANIME='anilist' MOVIE='tmdb-movie'}/{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}{!TYPE TV='/' ANIME='/' MOVIE=''}{!TYPE TV='s' ANIME='' MOVIE=''}{!ID TV='NEXT_S'}{!TYPE TV='-e' ANIME='e' MOVIE=''}{NEXT_E}?src=search"
  },

  {
    name: "dulo",
    tags: ["anime", "movies", "series"],
    url: "https://dulo.foo/watch/{TYPE_TV}/{TMDB}{!TYPE TV='?s=' ANIME='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&e=' ANIME='&e=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "Watched",
    tags: ["anime", "movies", "series"],
    url: "https://watched.cx/{TYPE_TV}/{TMDB}{!TYPE TV='?s=' ANIME='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&e=' ANIME='&e=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "Youplex",
    tags: ["anime", "movies", "series"],
    url: "https://youplex.site/watch/{TYPE_TV}/{TITLE_SLUG}/play?id={TMDB}{!TYPE TV='&season=' ANIME='&season=' MOVIE=''}{NEXT_S}{!TYPE TV='&episode=' ANIME='&episode=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "PopcornMovies",
    tags: ["series", "movies", "anime"],
    url: "https://popcornmovies.st/watch/{TYPE_TV}/{TMDB}{!TYPE TV='?s=' ANIME='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&e=' ANIME='&e=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "TaroFlix",
    tags: ["anime", "movies", "series"],
    url: "https://taroflix.net/watch/{!TYPE TV='' ANIME='anime-' MOVIE=''}{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}{!TYPE TV='?media_type=tv&ep=' ANIME='?media_type=anime&ep=' MOVIE='?media_type=movie'}{NEXT_E}{!TYPE TV='&se=' ANIME='&se=' MOVIE=''}{NEXT_S}"
  },

  {
    name: "Reelby",
    tags: ["series", "movies", "anime"],
    url: "https://reelby.st/watch/{TYPE_TV}/{TMDB}{!TYPE TV='?season=' ANIME='?season=' MOVIE=''}{NEXT_S}{!TYPE TV='&episode=' ANIME='&episode=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "cineruv",
    tags: ["anime", "movies", "series"],
    url: "https://cineruv.website/watch/{TMDB}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_S}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}"
  },

  {
    name: "CineBros",
    tags: ["anime", "movies", "series"],
    url: "https://cinebros.net/watch/{TYPE_TV}/{TMDB}{!TYPE TV='?s=' ANIME='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&e=' ANIME='&e=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "BikiniFlix",
    tags: ["series", "movies", "anime"],
    url: "https://bikiniflix.xyz/watch/{TYPE_TV}/{TMDB}{!TYPE TV='?season=' ANIME='?season=' MOVIE=''}{NEXT_S}{!TYPE TV='&episode=' ANIME='&episode=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "1Waves",
    tags: ["anime", "movies", "series"],
    url: "https://www.1waves.gd/{!TYPE TV='tv' ANIME='tv' MOVIE='movies'}/{TMDB}-{TITLE_SLUG}{!TYPE TV='?streaming=true&season=' ANIME='?streaming=true&season=' MOVIE='?streaming=true'}{NEXT_S}{!TYPE TV='&episode=' ANIME='&episode=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "AniCine",
    tags: ["anime", "movies", "series"],
    url: "https://anicine.live/watch/{TYPE_TV}/{TMDB}-{TITLE_SLUG}{!TYPE TV='?s=' ANIME='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&e=' ANIME='&e=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "Cineshine",
    tags: ["anime", "movies", "series"],
    url: "https://cineshine.org/{TYPE_TV}/watch/{TMDB}{!TYPE TV='?season=' ANIME='?season=' MOVIE=''}{NEXT_S}{!TYPE TV='&episode=' ANIME='&episode=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "Comvie",
    tags: ["anime", "movies", "series"],
    url: {
      default: "https://cinema.comvie.lol/watch/{TYPE}/{TMDB}{!TYPE TV='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&e=' MOVIE=''}{NEXT_E}",
      anime: "https://anime.comvie.lol/watch/{ANILIST}?e={NEXT_E}"
    }
  },

  {
    name: "Flyflix",
    tags: ["movies", "anime", "series"],
    url: "https://flyflix.app/watch/{TMDB}{!TYPE TV='-tv' ANIME='-tv' MOVIE=''}{!TYPE TV='?s=' ANIME='?s=' MOVIE=''}{NEXT_S}{!TYPE TV='&e=' ANIME='&e=' MOVIE=''}{NEXT_E}"
  },

  {
    name: "CineLite",
    tags: ["anime", "movies", "series"],
    url: {
      default: "https://cinelite.st/watch/{TMDB}{!TYPE TV='/' MOVIE=''}{NEXT_E}{!TYPE TV='/' MOVIE=''}{NEXT_E}",
      anime: "https://cinelite.st/watch/{TYPE}/{ANILIST}/{NEXT_E}"
    }
  },

  /*{
    name: "Cintaro",
    tags: ["movies", "series", "anime"],
    url: "https://cinetaro.tv/watch/{TMDB}?ep={NEXT_E}"
  },*/

  /*{
    name: "NetPlayz",
    tags: ["movies", "series", "anime"],
    url: "https://netplayz.live/watch?type={TYPE_TV}&id={TMDB}&play=true&e={NEXT_E}&server=alpha"
  },*/

  {
    name: "Chillnight",
    tags: ["anime", "movies", "series"],
    url: "https://chillnight.cc/watch/{TYPE_TV}/{TMDB}{!TYPE TV='/' ANIME='/' MOVIE=''}{!TYPE TV='s' ANIME='s' MOVIE=''}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}{!TYPE TV='/' ANIME='/' MOVIE=''}{!TYPE TV='e' ANIME='e' MOVIE=''}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}"
  },

  {
    name: "GreyBox",
    tags: ["anime", "movies", "series"],
    url: "https://www.greyboxtv.stream/{TYPE_TV}/watch/{TMDB}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}"
  },

  {
    name: "Cno.to",
    tags: ["anime", "movies", "series"],
    url: "https://beta.cno.to/watch{!TYPE TV='/' ANIME='' MOVIE=''}{!TYPE TV='show' ANIME='' MOVIE=''}/{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}{!TYPE TV='/' ANIME='' MOVIE=''}{!ID TV='NEXT_E'}"
  },

  {
    name: "LE MOVIE",
    tags: ["movies", "series", "anime"],
    url: "https://lemovie.site/watch/{TYPE_TV}/{TMDB}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}?server=le-embed"
  },

  {
    name: "hdtoday",
    tags: ["movies", "anime", "series"],
    url: "https://hdtoday.com.tr/{TYPE_TV}/{TMDB}{!TYPE TV='/' ANIME='/' MOVIE=''}{!TYPE TV='episodes' ANIME='episodes' MOVIE=''}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}"
  },

  {
    name: "Primeflix",
    tags: ["anime", "movies", "series"],
    url: "https://primeflix.to/player/{TYPE_TV}/{TMDB}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}{!TYPE TV='/' ANIME='/' MOVIE=''}{NEXT_E}"
  },

  /*{
    name: "AZseries",
    tags: ["movies", "series", "anime"],
    url: 'https://azseries.org/{!TYPE TV="episodes" ANIME="episodes" MOVIE="movie"}/{TITLE_SLUG}-{!TYPE TV="season" ANIME="season" MOVIE="-"}-{NEXT_S}-{!TYPE TV="episode" ANIME="episode" MOVIE="-"}-{NEXT_E}/'
  },*/

  {
    name: "Sleepy",
    tags: ["anime", "movies", "series"],
    url: "https://sleepy.lat/{!TYPE TV='s' ANIME='a' MOVIE='m'}/{TITLE_SLUG}-{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}/w/"
  },

  /*{
    name: "WarFlix",
    tags: ["movies", "series", "anime"],
    url: 'https://warflix.nl/{!TYPE TV="series" ANIME="series" MOVIE="film"}/{TMDB}'
  },*/

  {
    name: "cinewave",
    tags: ["movies", "series", "anime"],
    url: "https://watch.cinewave.qzz.io/details/{TYPE_TV}/{TMDB}"
  },

  {
    name: "SvStream",
    tags: ["movies", "series", "anime"],
    url: "https://svstream.cc/#/{!TYPE TV='t' ANIME='a' MOVIE='m'}/{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}/{TITLE_SLUG}"
  },

  {
    name: "Flystream",
    tags: ["movies", "series", "anime"],
    url: "https://flystream.net/{!TYPE TV='tv' ANIME='anime/anilist' MOVIE='movie'}/{!ID TV='tmdb' ANIME='anilist' MOVIE='tmdb'}"
  },

  /*{
    name: "BoomFlix",
    tags: ["movies", "series", "anime"],
    url: "https://boomflix.pages.dev/title/{TYPE_TV}/{TMDB}"
  },*/

  {
    name: "3eyedraven",
    tags: ["movies", "series", "anime"],
    url: "https://3eyedraven.watch/title/{TITLE_SLUG}-{TMDB}"
  },

  {
    name: "Movie Night",
    tags: ["anime", "movies", "series"],
    url: "https://movienig.ht/watch/{TYPE_SERIES_MOVIE}/{IMDB}"
  },

  {
    name: "bCine",
    tags: ["anime", "movies", "series"],
    url: "https://freekz.to/{TYPE_TV}/{TMDB}"
  },

  {
    name: "Vidbox",
    tags: ["anime", "movies", "series"],
    url: "https://vidbox.ac/{TYPE_TV}/{TMDB}"
  },

  {
    name: "ZFlix",
    tags: ["anime", "movies", "series"],
    url: "https://zflix.zaid.win/{TYPE_TV}/{TMDB}"
  },

  {
    name: "Meowly",
    tags: ["movies", "series", "anime"],
    url: "https://meowly.qzz.io/watch/{TYPE_TV}/{TMDB}"
  },

  {
    name: "NetPlay",
    tags: ["movies", "series", "anime"],
    url: "https://netplayz.icu/watch?type={TYPE_TV}&id={TMDB}"
  },

  {
    name: "Overlook",
    tags: ["movies", "series", "anime"],
    url: "https://overlook.cx/{!TYPE TV='shows' ANIME='shows' MOVIE='movies'}/{TMDB}"
  },

  {
    name: "HiveX",
    tags: ["movies", "series", "anime"],
    url: "https://hivex.stream/watch/{TYPE_TV}/{TMDB}"
  },

  /*{
    name: "opstream",
    tags: ["movies", "series", "anime"],
    url: "https://opstream.fun/{TYPE_TV}/{TMDB}"
  },*/

  /*{
    name: "Snowstream",
    tags: ["movies", "series", "anime"],
    url: "https://snowstream.vercel.app/{TYPE_TV}/{TMDB}/watch"
  },*/

  {
    name: "Fireflix",
    tags: ["movies", "series", "anime"],
    url: 'https://fireflix.pages.dev/watch?id={TMDB}&type={!TYPE TV="tv" ANIME="tv" MOVIE="movie"}'
  },

  /*{
    name: "FlyFlix",
    tags: ["movies", "series", "anime"],
    url: 'https://flyflix.net/watch/{TMDB}-{!TYPE TV="tv" ANIME="tv" MOVIE="-"}'
  },*/

  /*{
    name: "Cubeflix",
    tags: ["movies", "series", "anime"],
    url: "https://cubeflix.pages.dev/media/tmdb-{TYPE_TV}-{TMDB}-{TITLE_SLUG}"
  },*/

  {
    name: "Shiopa",
    tags: ["movies", "series", "anime"],
    url: "https://shiopa.com/?about={TMDB}&aboutType={TYPE_TV}"
  },

  /*{
    name: "LunaStream",
    tags: ["movies", "series", "anime"],
    url: 'https://lunastream.watch/#/{!TYPE TV="tv" ANIME="anime/tv" MOVIE="movie"}/{!ID TV="tmdb" ANIME="anilist" MOVIE="tmdb"}'
  },*/

  /*{
    name: "Boredflix",
    tags: ["movies", "series", "anime"],
    url: "https://www.boredflix.tv/{TYPE_TV}/{TMDB}"
  },*/

  /*{
    name: "FilmCave",
    tags: ["movies", "series", "anime"],
    url: 'https://filmcave.ru/{!TYPE TV="tv" ANIME="tv" MOVIE="movie"}/watch/{TMDB}'
  },*/

  /*{
    name: "SmashyStream",
    tags: ["movies", "series", "anime"],
    url: "https://flix.smashystream.xyz/{TYPE_TV}/{TMDB}"
  },*/

  /*{
    name: "Moviebite",
    tags: ["movies", "series", "anime"],
    url: "https://moviebite.cc/{TYPE_TV}/{TMDB}/{TITLE_SLUG}"
  },*/

  /*{
    name: "watchflix",
    tags: ["movies", "series", "anime"],
    url: "https://watchflix.to/{TYPE_TV}/{TMDB}"
  },*/

  {
    name: "NomorFlix",
    tags: ["movies", "series", "anime"],
    url: 'https://nomorflix.icu/#/{!TYPE TV="t" ANIME="a" MOVIE="m"}/{!ID TV="tmdb" ANIME="anilist" MOVIE="tmdb"}/'
  },

  /*{
    name: "AllYouCanWatch",
    tags: ["movies", "series", "anime"],
    url: 'https://allyoucanwatch.net/{!TYPE TV="serie" ANIME="serie" MOVIE="movie"}/{TMDB}'
  },*/

  {
    name: "Ghostflix",
    tags: ["anime", "movies", "series"],
    url: "https://ghostflix.st/play?id={TMDB}&type={TYPE_TV}"
  },

  {
    name: "Rivo",
    tags: ["series", "movies", "anime"],
    url: "https://rivo.st/{TYPE_TV}{!TYPE TV='' ANIME='' MOVIE='/'}{!TYPE TV='' ANIME='' MOVIE='play'}/{TMDB}-{TITLE_SLUG}"
  },

  {
    name: "4movie",
    tags: ["anime", "movies", "series"],
    url: "https://4movie.in/{TYPE_TV}/{TMDB}"
  },

  {
    name: "Zxcstream",
    tags: ["anime", "movies", "series"],
    url: "https://zxcstream.com/watch/{TYPE_TV}/{TMDB}"
  },

  {
    name: "Heartive",
    tags: ["series", "movies", "anime"],
    url: "https://heartivewatch.pages.dev/#/{TYPE_TV}/{TMDB}"
  },

  {
    name: "Aloso",
    tags: ["movies", "anime", "series"],
    url: "https://aloso.vercel.app/detail/{TYPE_TV}/{TMDB}"
  },

  {
    name: "WatchSeries",
    tags: ["anime", "movies", "series"],
    url: "https://watchseries.bar/{TYPE_TV}/{TITLE_SLUG}/{TMDB}"
  },

  {
    name: "CineNest",
    tags: ["anime", "movies", "series"],
    url: "https://cine-nest-nine.vercel.app/watch/{TYPE_TV}/{TMDB}"
  },

  {
    name: "AniGato",
    tags: ["anime", "movies", "series"],
    url: {
      default: "https://anigato.lol/cinema/{TYPE_SERIES}/{TMDB}",
      anime: "https://anigato.lol/watch/{ANILIST}/{NEXT_E}"
    }
  },

  {
    name: "Apexmovies",
    tags: ["movies", "series", "anime"],
    url: "https://apexmovies.net/{TITLE_SLUG}"
  },

  /*{
    name: "VidPlay",
    tags: ["movies", "series", "anime"],
    url: 'https://vidplay.to/stream/embed?imdbid={IMDB}&tmdbid={TMDB}&type={!TYPE TV="series" ANIME="series" MOVIE="movie"}&name={TITLE}&year={YEAR}&season={NEXT_S}&episode={NEXT_E}'
  },*/

  /*{
    name: "BingeBang",
    tags: ["movies", "series", "anime"],
    url: "https://bingebang.tv/explore?type={TYPE_TV}&q={TITLE}"
  },*/

  {
    name: "Moanatv",
    tags: ["anime", "movies", "series"],
    url: "https://moanatv.live/beta/search?q={TITLE}"
  },

  /*{
    name: "FRAME",
    tags: ["movies", "series", "anime"],
    url: "https://www.framemovie.online/#/search?q={TITLE}"
  },*/

  {
    name: "Nepu",
    tags: ["movies", "series", "anime"],
    url: "https://nepu.io/search/{TITLE}"
  },

  /*{
    name: "SOAPGO",
    tags: ["movies", "series", "anime"],
    url: "https://soapgo.to/search/{TITLE}"
  },*/

  {
    name: "PressPlayX",
    tags: ["anime", "movies", "series"],
    url: "https://pressplayz.top/explore?q={TITLE}"
  },

  /*{
    name: "FLUXTV",
    tags: ["movies", "series", "anime"],
    url: "https://fluxtv.co.uk/#/search?q={TITLE}"
  },*/

  /*{
    name: "koddo",
    tags: ["movies", "series", "anime"],
    url: "https://koddo.ch/en/search?q={TITLE}"
  },*/

  /*{
    name: "Nepu",
    tags: ["movies", "series", "anime"],
    url: "https://nepu.to/search/{TITLE}"
  },*/

  {
    name: "Streamr",
    tags: ["movies", "series", "anime"],
    url: "https://streamr.pages.dev/search?q={TITLE}"
  },

  {
    name: "Way2Movies",
    tags: ["movies", "series", "anime"],
    url: "https://way2movies.live/search/multi/{TITLE}"
  },

  {
    name: "DuaFile",
    tags: ["movies", "series", "anime"],
    url: "https://download.duafile.com/browse?q={TITLE}"
  },

  {
    name: "MovieBox",
    tags: ["movies", "series", "anime"],
    url: "https://themoviebox.org/newWeb/searchResult?keyword={TITLE_PLUS}"
  },

  {
    name: "m4uhd",
    tags: ["anime", "movies", "series"],
    url: "https://ww2.m4uhd.to/search/{TITLE_SLUG}.html"
  },

  {
    name: "Bflix",
    tags: ["movies", "series", "anime"],
    url: "https://bflix.sh/search?keyword={TITLE_PLUS}"
  },

  {
    name: "Onionplay",
    tags: ["movies", "series", "anime"],
    url: "https://onionplay.st/search/{TITLE_PLUS}"
  },

  /*{
    name: "MovieNestBD",
    tags: ["movies", "series", "anime"],
    url: "https://movienestbd.pics/search?q={TITLE}"
  },*/

  /*{
    name: "ProjectFreeTv",
    tags: ["movies", "series", "anime"],
    url: "https://projectfreetv.sx/browse?c=movie&m=filter&keyword={TITLE_PLUS}"
  },*/

  {
    name: "HydraHD",
    tags: ["anime", "movies", "series"],
    url: "https://hydrahd.app/index.php?menu=search&query={TITLE_PLUS}"
  },

  {
    name: "TVids",
    tags: ["movies", "series", "anime"],
    url: "https://www.tvids.icu/search?q={TITLE_PLUS}"
  },

  {
    name: "CornClick",
    tags: ["anime", "movies", "series"],
    url: "https://cornclick.by/search?q={TITLE}"
  },

  {
    name: "Hollymoviehd",
    tags: ["movies", "series", "anime"],
    url: "https://hollymoviehd.cc/?s={TITLE_PLUS}"
  },

  {
    name: "downloads-anymovies",
    tags: ["movies", "series", "anime"],
    url: "https://www.downloads-anymovies.co/search/search.php?q={TITLE_PLUS}"
  },

  {
    name: "Cinegram",
    tags: ["anime", "movies", "series"],
    url: "https://cinegram.tv/index.php?menu=search&query={TITLE}"
  },

  /*{
    name: "LeVidia",
    tags: ["movies", "series", "anime"],
    url: "https://www.levidia.ch/search.php?q={TITLE_PLUS}&submit.x=0&submit.y=0"
  },*/

  {
    name: "Spacedom",
    tags: ["anime", "movies", "series"],
    url: "https://spacedom.live/search?q={TITLE_PLUS}"
  },

  {
    name: "BingeBang",
    tags: ["anime", "movies", "series"],
    url: "https://bingebang.sx/explore?type={TYPE_TV}&q={TITLE}"
  },

  {
    name: "ThugTV",
    tags: ["series", "movies", "anime"],
    url: "https://thugtv.cc/search?q={TITLE_PLUS}"
  },

  {
    name: "Koddo",
    tags: ["series", "movies", "anime"],
    url: "https://koddo.to/en/search?q={TITLE}"
  },

  {
    name: "moanatv",
    tags: ["series", "movies", "anime"],
    url: "https://moanatv.live/beta/search?q={TITLE}"
  },

  {
    name: "NEPU",
    tags: ["anime", "movies", "series"],
    url: "https://nepu.cc/search/{TITLE}"
  },

  {
    name: "Tonitrus",
    tags: ["anime", "movies", "series"],
    url: "https://tonitrus.online/search?q={TITLE_PLUS}"
  },

  {
    name: "Onlyflix",
    tags: ["anime", "movies", "series"],
    url: "https://onlyflix.to/?s={TITLE_PLUS}&mcs_search_type=all"
  },

];
/* ═══════════════════════════════════════════════════════════════
   END OF SITE CONFIGURATION
═══════════════════════════════════════════════════════════════ */
