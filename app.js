(() => {
  'use strict';

  const APP_NAME = 'Kool Player';
  const LANG_KEY = 'pulse.lang';
  const STRINGS = {
    fa: {
      tagline: 'پلیر شخصی تو',
      install: 'نصب',
      add: 'افزودن',
      addTracks: 'افزودن آهنگ',
      searchPlaceholder: 'جستجو در عنوان، خواننده، آلبوم…',
      filterAll: 'همه',
      filterFav: 'علاقه‌مندی‌ها',
      filterRemix: 'ریمیکس',
      filterRecent: 'اخیراً',
      sortName: 'الفبایی',
      sortRecent: 'جدیدترین',
      sortArtist: 'خواننده',
      sortDuration: 'مدت',
      eq: 'اکولایزر',
      playAll: 'پخش همه',
      emptyTitle: 'کتابخانه‌ات خالیه',
      emptyBody: 'آهنگ‌هاتو از فایل‌ها یا کتابخانه موسیقی گوشی اضافه کن. فایل‌ها داخل همین مرورگر ذخیره می‌شن و بدون اینترنت هم پخش می‌شن.',
      openPlayer: 'باز کردن پلیر',
      queue: 'صف پخش',
      playPause: 'پخش یا توقف',
      fullPlayer: 'پلیر کامل',
      close: 'بستن',
      nowPlaying: 'در حال پخش',
      vizToggle: 'تغییر ویژوالایزر',
      seek: 'موقعیت پخش',
      shuffle: 'پخش تصادفی',
      prev: 'قبلی',
      next: 'بعدی',
      repeat: 'تکرار',
      favorite: 'علاقه‌مندی',
      remix: 'ریمیکس',
      sleep: 'خواب',
      eqEffects: 'اکولایزر و افکت',
      crossfade: 'کراس‌فید',
      crossfadeHint: 'محو نرم بین آهنگ‌ها',
      coverSpin: 'چرخش کاور',
      coverSpinHint: 'وینیل متحرک هنگام پخش',
      installTitle: 'نصب تمام‌صفحه روی آیفون',
      installBody: 'برای محو شدن نوار آدرس Safari این برنامه را به صفحه اصلی اضافه کن.',
      installStep1: 'دکمه <b>Share</b> / اشتراک‌گذاری را بزن <span class="ios-share" aria-hidden="true"></span>',
      installStep2: 'گزینه <b>Add to Home Screen</b> را انتخاب کن',
      installStep3: 'بعد از نصب، از آیکون koolplayer روی هوم‌اسکرین باز کن',
      gotIt: 'متوجه شدم',
      viewToggle: 'تغییر نما',
      unknownArtist: 'خواننده نامشخص',
      noAudio: 'فایل صوتی پیدا نشد',
      importing: 'در حال افزودن {n} از {total}…',
      addedAll: '{n} آهنگ اضافه شد',
      addedPartial: '{n} از {total} آهنگ اضافه شد',
      tracksCount: '{n} آهنگ · {time}',
      emptyRemix: 'هنوز ریمیکسی علامت نزدی',
      emptyFav: 'هنوز علاقه‌مندی نداری',
      emptyRecent: 'هنوز چیزی پخش نکردی',
      noResults: 'نتیجه‌ای پیدا نشد',
      queueEmpty: 'صف خالی است',
      deleteConfirm: '«{title}» از کتابخانه حذف شود؟',
      missingFile: 'این فایل دیگر در دسترس نیست',
      tapPlay: 'برای شروع پخش یک بار روی ▶ بزن',
      playFailed: 'پخش شروع نشد',
      remixOn: 'به تب ریمیکس اضافه شد',
      remixOff: 'از تب ریمیکس برداشته شد',
      sleepOff: 'تایمر خواب خاموش شد',
      sleepStopped: 'تایمر خواب: پخش متوقف شد',
      sleepSet: 'پخش بعد از {n} دقیقه متوقف می‌شود',
      sleepMins: '{n} د',
      speedSet: 'سرعت پخش: {n}×',
      vizBars: 'میله‌ای',
      vizWave: 'موج',
      vizRadial: 'شعاعی',
      vizSet: 'ویژوالایزر: {n}',
      viewGrid: 'نمای شبکه‌ای',
      viewList: 'نمای لیستی',
      eqSet: 'اکولایزر: {n}',
      crossfadeOn: 'کراس‌فید روشن شد',
      crossfadeOff: 'کراس‌فید خاموش شد',
      shuffleOn: 'پخش تصادفی روشن شد',
      shuffleOff: 'پخش تصادفی خاموش شد',
      repeatOff: 'تکرار خاموش شد',
      repeatAll: 'تکرار لیست فعال شد',
      repeatOne: 'تکرار یک آهنگ فعال شد',
      unsupported: 'این فایل پخش نمی‌شود. احتمالاً فرمت آن در Safari پشتیبانی نمی‌شود',
      storageFail: 'دسترسی به حافظه مرورگر ممکن نیست. حالت Private را خاموش کن',
      langSwitched: 'زبان: فارسی',
      eqFlat: 'خنثی',
      eqBass: 'بیس',
      eqVocal: 'وکال',
      eqElectronic: 'الکترونیک',
      eqSoft: 'نرم',
      eqBright: 'درخشان',
      delete: 'حذف',
      ariaRemix: 'ریمیکس',
      ariaFav: 'علاقه‌مندی',
      addMenu: 'افزودن آهنگ',
      addFromFiles: 'از فایل‌های گوشی',
      addFromFilesHint: 'mp3، m4a و فایل‌های ذخیره‌شده',
      addFromWeb: 'جستجو در اینترنت',
      addFromWebHint: 'پیدا کن و داخل koolplayer ذخیره کن',
      addFromTelegram: 'انتخاب از تلگرام',
      addFromTelegramHint: 'تلگرام باز می‌شود؛ آهنگ را انتخاب و Share کن',
      telegramNote: 'تلگرام باز می‌شود. روی فایل صوتی بزن → Share → Save to Files. وقتی برگشتی، انتخاب فایل خودکار باز می‌شود تا آهنگ داخل Kool Player ذخیره شود.',
      telegramReturn: 'برگشتی از تلگرام — فایل آهنگ را انتخاب کن',
      telegramPick: 'الان فایل ذخیره‌شده از تلگرام را انتخاب کن',
      webSearch: 'جستجوی اینترنتی',
      webPlaceholder: 'نام آهنگ یا خواننده…',
      search: 'جستجو',
      webHint: 'از منابع آزاد اینترنت جستجو می‌شود و فایل داخل برنامه ذخیره می‌گردد.',
      webLoading: 'در حال جستجو…',
      webEmpty: 'نتیجه‌ای پیدا نشد. کلمه دیگری امتحان کن.',
      webError: 'جستجو انجام نشد. اتصال اینترنت را چک کن.',
      save: 'ذخیره',
      saving: 'ذخیره…',
      savedWeb: 'در koolplayer ذخیره شد',
      saveFail: 'دانلود/ذخیره ممکن نشد',
      openTelegram: 'تلگرام باز شد',
      telegramOpened: 'در تلگرام فایل صوتی را Share کن تا به برنامه برگردد',
      badgeWeb: 'وب',
      alreadySaved: 'قبلاً ذخیره شده',
      playlists: 'پلی‌لیست',
      playlistsTitle: 'پلی‌لیست‌ها',
      newPlaylist: 'پلی‌لیست جدید',
      playlistName: 'نام پلی‌لیست',
      createPlaylist: 'ساخت',
      renamePlaylist: 'تغییر نام',
      deletePlaylist: 'حذف پلی‌لیست',
      addToPlaylist: 'افزودن به پلی‌لیست',
      emptyPlaylist: 'این پلی‌لیست خالی است',
      noPlaylists: 'هنوز پلی‌لیستی نساختی',
      playlistCreated: 'پلی‌لیست ساخته شد',
      playlistDeleted: 'پلی‌لیست حذف شد',
      addedToPlaylist: 'به پلی‌لیست اضافه شد',
      removedFromPlaylist: 'از پلی‌لیست حذف شد',
      bgAudioOn: 'پخش در پس‌زمینه فعال است',
      choosePlaylist: 'انتخاب پلی‌لیست',
      managePlaylists: 'مدیریت پلی‌لیست',
      filterTop: 'پرطرفدار',
      shufflePlay: 'تصادفی',
      lyrics: 'متن',
      lyricsPlaceholder: 'متن آهنگ را اینجا بنویس یا بچسبان…',
      saveLyrics: 'ذخیره متن',
      lyricsSaved: 'متن ذخیره شد',
      edit: 'ویرایش',
      editTrack: 'ویرایش آهنگ',
      fieldTitle: 'عنوان',
      fieldArtist: 'خواننده',
      fieldAlbum: 'آلبوم',
      trackUpdated: 'اطلاعات آهنگ به‌روز شد',
      share: 'اشتراک',
      shareOk: 'آماده اشتراک‌گذاری',
      shareFail: 'اشتراک ممکن نشد — فایل دانلود شد',
      mute: 'بی‌صدا',
      volume: 'بلندی صدا',
      back15: '۱۵ ثانیه عقب',
      fwd15: '۱۵ ثانیه جلو',
      moodTitle: 'حال‌وهوا',
      moodHint: 'تم رنگی پلیر',
      moodAuto: 'خودکار',
      moodOcean: 'اقیانوس',
      moodSunset: 'غروب',
      moodViolet: 'بنفش',
      moodMint: 'نعنایی',
      emptyTop: 'هنوز چیزی زیاد پخش نشده',
      playsCount: '{n} پخش',
      sortPlays: 'بیشترین پخش',
      airpodsPaused: 'ایرپاد قطع شد — پخش متوقف شد',
      airpodsResumed: 'ایرپاد وصل شد — پخش ادامه یافت',
      queueReorder: 'برای جابه‌جایی، دستگیره ⋮⋮ را بکش یا ▲▼ را بزن',
      moveUp: 'بالا',
      moveDown: 'پایین',
      mixStudio: 'میکس خون',
      mixLead: 'از لیست پایین روی آهنگ‌ها بزن تا به میکس اضافه شوند، بعد پخش یا ذخیره کن.',
      mixName: 'نام میکس',
      mixNamePlaceholder: 'مثلاً شب جمعه',
      mixFade: 'مدت کراس‌فید',
      mixFadeHint: 'محو نرم بین دو آهنگ در میکس',
      mixPlay: 'پخش میکس',
      mixSave: 'ذخیره میکس',
      mixClear: 'پاک کردن',
      mixLibrary: 'کتابخانه',
      mixTracks: 'ترتیب میکس',
      mixReorder: 'برای جابه‌جایی ▲▼ را بزن',
      mixSaved: 'میکس‌های ذخیره‌شده',
      mixNeedTracks: 'حداقل ۲ آهنگ انتخاب کن',
      mixNeedName: 'یک نام برای میکس بنویس',
      mixSavedOk: 'میکس ذخیره شد',
      mixDeleted: 'میکس حذف شد',
      mixPlaying: 'میکس در حال پخش است',
      mixEmptySaved: 'هنوز میکسی ذخیره نکردی',
      mixEmptyDraft: 'روی آهنگ‌های کتابخانه بزن یا «افزودن همه» را بزن',
      mixEmptyLibrary: 'اول از صفحه اصلی آهنگ اضافه کن، بعد برگرد اینجا',
      mixLoaded: 'میکس بارگذاری شد',
      mixPlaySaved: 'پخش',
      mixLoad: 'ویرایش',
      mixDelete: 'حذف',
      mixAdd: 'افزودن',
      mixRemove: 'حذف از میکس',
      mixAddAll: 'افزودن همه',
      mixAddQueue: 'از صف فعلی',
      mixAddFav: 'علاقه‌مندی‌ها',
      mixAddedN: '{n} آهنگ به میکس اضافه شد',
      mixSaveFail: 'ذخیره میکس ممکن نشد',
      mixDefaultName: 'میکس من',
    },
    en: {
      tagline: 'Your personal player',
      install: 'Install',
      add: 'Add',
      addTracks: 'Add tracks',
      searchPlaceholder: 'Search title, artist, album…',
      filterAll: 'All',
      filterFav: 'Favorites',
      filterRemix: 'Remix',
      filterRecent: 'Recent',
      sortName: 'A–Z',
      sortRecent: 'Newest',
      sortArtist: 'Artist',
      sortDuration: 'Duration',
      eq: 'Equalizer',
      playAll: 'Play all',
      emptyTitle: 'Your library is empty',
      emptyBody: 'Add songs from your files or phone music library. Tracks stay in this browser and play offline.',
      openPlayer: 'Open player',
      queue: 'Queue',
      playPause: 'Play or pause',
      fullPlayer: 'Full player',
      close: 'Close',
      nowPlaying: 'Now playing',
      vizToggle: 'Change visualizer',
      seek: 'Seek',
      shuffle: 'Shuffle',
      prev: 'Previous',
      next: 'Next',
      repeat: 'Repeat',
      favorite: 'Favorite',
      remix: 'Remix',
      sleep: 'Sleep',
      eqEffects: 'Equalizer & effects',
      crossfade: 'Crossfade',
      crossfadeHint: 'Soft fade between tracks',
      coverSpin: 'Cover spin',
      coverSpinHint: 'Vinyl motion while playing',
      installTitle: 'Install fullscreen on iPhone',
      installBody: 'Add this app to your Home Screen to hide the Safari address bar.',
      installStep1: 'Tap the <b>Share</b> button <span class="ios-share" aria-hidden="true"></span>',
      installStep2: 'Choose <b>Add to Home Screen</b>',
      installStep3: 'Open koolplayer from the Home Screen icon',
      gotIt: 'Got it',
      viewToggle: 'Toggle view',
      unknownArtist: 'Unknown artist',
      noAudio: 'No audio files found',
      importing: 'Adding {n} of {total}…',
      addedAll: '{n} tracks added',
      addedPartial: '{n} of {total} tracks added',
      tracksCount: '{n} tracks · {time}',
      emptyRemix: 'No remix tracks yet',
      emptyFav: 'No favorites yet',
      emptyRecent: 'Nothing played yet',
      noResults: 'No results',
      queueEmpty: 'Queue is empty',
      deleteConfirm: 'Remove “{title}” from library?',
      missingFile: 'This file is no longer available',
      tapPlay: 'Tap ▶ once to start playback',
      playFailed: 'Playback failed',
      remixOn: 'Added to Remix tab',
      remixOff: 'Removed from Remix tab',
      sleepOff: 'Sleep timer off',
      sleepStopped: 'Sleep timer stopped playback',
      sleepSet: 'Playback stops in {n} minutes',
      sleepMins: '{n} m',
      speedSet: 'Speed: {n}×',
      vizBars: 'Bars',
      vizWave: 'Wave',
      vizRadial: 'Radial',
      vizSet: 'Visualizer: {n}',
      viewGrid: 'Grid view',
      viewList: 'List view',
      eqSet: 'Equalizer: {n}',
      crossfadeOn: 'Crossfade on',
      crossfadeOff: 'Crossfade off',
      shuffleOn: 'Shuffle on',
      shuffleOff: 'Shuffle off',
      repeatOff: 'Repeat off',
      repeatAll: 'Repeat queue on',
      repeatOne: 'Repeat one on',
      unsupported: 'This file cannot play. Safari may not support the format',
      storageFail: 'Browser storage unavailable. Turn off Private Browsing',
      langSwitched: 'Language: English',
      eqFlat: 'Flat',
      eqBass: 'Bass',
      eqVocal: 'Vocal',
      eqElectronic: 'Electronic',
      eqSoft: 'Soft',
      eqBright: 'Bright',
      delete: 'Delete',
      ariaRemix: 'Remix',
      ariaFav: 'Favorite',
      addMenu: 'Add music',
      addFromFiles: 'From phone files',
      addFromFilesHint: 'mp3, m4a and saved audio files',
      addFromWeb: 'Search the internet',
      addFromWebHint: 'Find tracks and save them into koolplayer',
      addFromTelegram: 'Pick from Telegram',
      addFromTelegramHint: 'Opens Telegram so you can share a track back',
      telegramNote: 'Telegram opens. Tap an audio file → Share → Save to Files. When you return, the file picker opens so the track is saved into Kool Player.',
      telegramReturn: 'Back from Telegram — choose the audio file',
      telegramPick: 'Now select the audio file saved from Telegram',
      webSearch: 'Internet search',
      webPlaceholder: 'Song or artist name…',
      search: 'Search',
      webHint: 'Searches free internet sources and saves the file into the app.',
      webLoading: 'Searching…',
      webEmpty: 'No results. Try another query.',
      webError: 'Search failed. Check your internet connection.',
      save: 'Save',
      saving: 'Saving…',
      savedWeb: 'Saved to koolplayer',
      saveFail: 'Download/save failed',
      openTelegram: 'Telegram opened',
      telegramOpened: 'In Telegram, Share an audio file back into the app',
      badgeWeb: 'Web',
      alreadySaved: 'Already saved',
      playlists: 'Playlists',
      playlistsTitle: 'Playlists',
      newPlaylist: 'New playlist',
      playlistName: 'Playlist name',
      createPlaylist: 'Create',
      renamePlaylist: 'Rename',
      deletePlaylist: 'Delete playlist',
      addToPlaylist: 'Add to playlist',
      emptyPlaylist: 'This playlist is empty',
      noPlaylists: 'No playlists yet',
      playlistCreated: 'Playlist created',
      playlistDeleted: 'Playlist deleted',
      addedToPlaylist: 'Added to playlist',
      removedFromPlaylist: 'Removed from playlist',
      bgAudioOn: 'Background playback is on',
      choosePlaylist: 'Choose playlist',
      managePlaylists: 'Manage playlists',
      filterTop: 'Top',
      shufflePlay: 'Shuffle',
      lyrics: 'Lyrics',
      lyricsPlaceholder: 'Type or paste lyrics here…',
      saveLyrics: 'Save lyrics',
      lyricsSaved: 'Lyrics saved',
      edit: 'Edit',
      editTrack: 'Edit track',
      fieldTitle: 'Title',
      fieldArtist: 'Artist',
      fieldAlbum: 'Album',
      trackUpdated: 'Track info updated',
      share: 'Share',
      shareOk: 'Ready to share',
      shareFail: 'Share unavailable — file downloaded',
      mute: 'Mute',
      volume: 'Volume',
      back15: 'Back 15 seconds',
      fwd15: 'Forward 15 seconds',
      moodTitle: 'Mood',
      moodHint: 'Player color theme',
      moodAuto: 'Auto',
      moodOcean: 'Ocean',
      moodSunset: 'Sunset',
      moodViolet: 'Violet',
      moodMint: 'Mint',
      emptyTop: 'Nothing heavily played yet',
      playsCount: '{n} plays',
      sortPlays: 'Most played',
      airpodsPaused: 'AirPods disconnected — paused',
      airpodsResumed: 'AirPods connected — resumed',
      queueReorder: 'Drag ⋮⋮ or tap ▲▼ to reorder',
      moveUp: 'Move up',
      moveDown: 'Move down',
      mixStudio: 'Blood Mix',
      mixLead: 'Tap tracks below to add them, then play or save the mix.',
      mixName: 'Mix name',
      mixNamePlaceholder: 'e.g. Friday night',
      mixFade: 'Crossfade length',
      mixFadeHint: 'Soft blend between mix tracks',
      mixPlay: 'Play mix',
      mixSave: 'Save mix',
      mixClear: 'Clear',
      mixLibrary: 'Library',
      mixTracks: 'Mix order',
      mixReorder: 'Use ▲▼ to reorder',
      mixSaved: 'Saved mixes',
      mixNeedTracks: 'Select at least 2 tracks',
      mixNeedName: 'Give your mix a name',
      mixSavedOk: 'Mix saved',
      mixDeleted: 'Mix deleted',
      mixPlaying: 'Mix is playing',
      mixEmptySaved: 'No saved mixes yet',
      mixEmptyDraft: 'Tap library tracks or use Add all',
      mixEmptyLibrary: 'Add songs from the home screen first, then come back',
      mixLoaded: 'Mix loaded',
      mixPlaySaved: 'Play',
      mixLoad: 'Edit',
      mixDelete: 'Delete',
      mixAdd: 'Add',
      mixRemove: 'Remove from mix',
      mixAddAll: 'Add all',
      mixAddQueue: 'From queue',
      mixAddFav: 'Favorites',
      mixAddedN: '{n} tracks added to mix',
      mixSaveFail: 'Could not save mix',
      mixDefaultName: 'My mix',
    },
  };

  function detectLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'fa' || saved === 'en') return saved;
    } catch {}
    const nav = (navigator.language || '').toLowerCase();
    return nav.startsWith('fa') || nav.startsWith('ar') ? 'fa' : 'en';
  }

  let lang = detectLang();

  function t(key, vars) {
    const table = STRINGS[lang] || STRINGS.fa;
    let s = table[key] ?? STRINGS.fa[key] ?? key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        s = s.replaceAll(`{${k}}`, String(vars[k]));
      });
    }
    return s;
  }

  function localeTag() {
    return lang === 'fa' ? 'fa-IR' : 'en-US';
  }

  function applyStaticI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-en', lang === 'en');
    document.body.classList.toggle('lang-fa', lang === 'fa');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    const langBtn = document.getElementById('langBtnLabel');
    if (langBtn) langBtn.textContent = lang === 'fa' ? 'EN' : 'فا';
    const langBtnEl = document.getElementById('langBtn');
    if (langBtnEl) langBtnEl.setAttribute('aria-label', lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی');
    if (!document.getElementById('npTitle')?.textContent || document.getElementById('npTitle').textContent === '—') {
      document.title = APP_NAME;
    }
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'fa';
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    settings.lang = lang;
    persistSettings();
    applyStaticI18n();
    applySettingsUI();
    renderList();
    refreshNowPlaying();
    if (document.getElementById('queuePanel')?.classList.contains('open')) renderQueue();
    if (document.getElementById('eqPanel')?.classList.contains('open')) renderEqUI();
    toast(t('langSwitched'));
  }


  const $ = (id) => document.getElementById(id);

  const ICONS = {
    note: 'M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    play: 'M8 5v14l11-7z',
    pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
    prev: 'M6 6h2v12H6zm3.5 6 8.5 6V6z',
    next: 'M16 6h2v12h-2zM6 18l8.5-6L6 6v12z',
    shuffle: 'M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z',
    repeat: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
    repeatOne: 'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zM11 9.5 9.5 10.5V12h1.5v3.5h1.5V9.5z',
    heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    remix: 'M12 3v10.55c-.94-.54-2.1-.75-3.33.2-1.82 1.4-1.82 3.7 0 5.1 1.82 1.4 4.76 1.4 6.58 0 1.4-1.07 1.72-2.62 1.1-3.97L19 12V3h-2v7.2l-3.05-2.3A5 5 0 0 0 12 3zm7.5 9.5 1.5 1.5-1.5 1.5V14h-2.1c.07-.32.1-.66.1-1s-.03-.68-.1-1h2.1v-.5z',
    trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    chevron: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z',
    moon: 'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z',
    speed: 'M20.38 8.57l-1.23 1.85a8 8 0 0 1-.22 7.58H5.07A8 8 0 0 1 15.58 6.85l1.85-1.23A10 10 0 0 0 3.35 19a2 2 0 0 0 1.72 1h13.85a2 2 0 0 0 1.74-1 10 10 0 0 0-.27-10.44zm-9.79 6.84a2 2 0 0 0 2.83 0l5.66-8.49-8.49 5.66a2 2 0 0 0 0 2.83z',
    grid: 'M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z',
    list: 'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
    queue: 'M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v2H3v-2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z',
    eq: 'M7 18h2V6H7v12zm4 4h2V2h-2v20zm-8-8h2v-4H3v4zm12 4h2V8h-2v10zm4-8v4h2v-4h-2z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    install: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
    folder: 'M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
    globe: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
    telegram: 'M9.78 15.46 9.5 18.5c.4 0 .57-.17.78-.37l1.87-1.8 3.88 2.85c.71.39 1.22.19 1.41-.66l2.55-12.01c.23-.98-.35-1.36-1.03-1.12L4.37 9.7c-.96.38-.95.9-.17 1.14l4.26 1.33 9.9-6.23c.47-.29.9-.13.55.18',
    playlist: 'M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v2H3v-2zm13.5-4.5L14 14v5.5a2.5 2.5 0 1 0 1.5-2.3V11l4-1.5v1z',
    mix: 'M7 4v2H4v2h3v2h2V8h3V6H9V4H7zm8 2v2h5v2h-5v2h-2V4h2zm-9 8v2H3v2h3v2h2v-2h4v-2H8v-2H6zm9 1v2h2v5h2v-5h2v-2h-6z',
    volume: 'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
    volumeOff: 'M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z',
    lyrics: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    share: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
  };

  const INSTALL_DISMISS_KEY = 'pulse.install.dismissed';

  function isStandaloneApp() {
    return window.matchMedia('(display-mode: standalone)').matches
      || window.matchMedia('(display-mode: fullscreen)').matches
      || window.navigator.standalone === true
      || document.referrer.includes('android-app://');
  }

  function setupFullscreenInstall() {
    const card = $('installCard');
    const openBtn = $('installOpenBtn');
    if (!card || !openBtn) return;

    const standalone = isStandaloneApp();
    document.body.classList.toggle('standalone', standalone);
    if (standalone) {
      card.hidden = true;
      openBtn.hidden = true;
      return;
    }

    openBtn.hidden = false;
    const dismissed = (() => {
      try { return localStorage.getItem(INSTALL_DISMISS_KEY) === '1'; } catch { return false; }
    })();

    const show = () => {
      card.hidden = false;
      document.querySelectorAll('#installCard svg[data-icon]').forEach((svg) => setIcon(svg, svg.dataset.icon));
    };
    const hide = (persist) => {
      card.hidden = true;
      if (persist) {
        try { localStorage.setItem(INSTALL_DISMISS_KEY, '1'); } catch {}
      }
    };

    if (!dismissed) {
      setTimeout(show, 900);
    }

    openBtn.addEventListener('click', show);
    $('installClose').addEventListener('click', () => hide(true));
    $('installHintBtn').addEventListener('click', () => hide(true));

    // Safari sometimes shrinks the URL bar after a tiny scroll.
    setTimeout(() => {
      window.scrollTo(0, 1);
      setTimeout(() => window.scrollTo(0, 0), 50);
    }, 300);
  }

  const SPEEDS = [0.75, 1, 1.25, 1.5, 2];
  const SLEEP_OPTIONS = [0, 15, 30, 45, 60];
  const REPEAT_ORDER = ['off', 'all', 'one'];
  const SORT_ORDER = ['name', 'recent', 'artist', 'duration', 'plays'];
  const SORT_LABEL_KEYS = { name: 'sortName', recent: 'sortRecent', artist: 'sortArtist', duration: 'sortDuration', plays: 'sortPlays' };
  const VIZ_MODES = ['bars', 'wave', 'radial'];
  const EQ_PRESETS = {
    flat: { labelKey: 'eqFlat', gains: [0, 0, 0] },
    bass: { labelKey: 'eqBass', gains: [7, 1, -1] },
    vocal: { labelKey: 'eqVocal', gains: [-2, 5, 2] },
    electronic: { labelKey: 'eqElectronic', gains: [5, -1, 4] },
    soft: { labelKey: 'eqSoft', gains: [2, 0, -3] },
    bright: { labelKey: 'eqBright', gains: [-1, 1, 6] },
  };
  function eqLabel(key) {
    return t((EQ_PRESETS[key] || EQ_PRESETS.flat).labelKey);
  }
  const AUDIO_EXT = /\.(mp3|m4a|m4b|aac|wav|flac|ogg|oga|opus|aif|aiff|caf|alac|wma)$/i;
  const REMIX_HINT = /(remix|ریمیکس|ریمیكس)/i;
  const collator = new Intl.Collator(['fa', 'en'], { sensitivity: 'base', numeric: true });

  const SETTINGS_KEY = 'pulse.settings.v2';
  const settings = (() => {
    const defaults = {
      shuffle: false,
      repeat: 'off',
      speed: 1,
      sort: 'name',
      filter: 'all',
      view: 'list',
      eq: 'flat',
      crossfade: false,
      spin: true,
      vizMode: 'bars',
      lang: detectLang(),
      lastId: null,
      lastTime: 0,
      recentIds: [],
      volume: 1,
      muted: false,
      mood: 'auto',
    };
    try {
      const old = JSON.parse(localStorage.getItem('pulse.settings.v1') || '{}');
      const cur = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      return { ...defaults, ...old, ...cur };
    } catch {
      return defaults;
    }
  })();

  if (settings.lang === 'fa' || settings.lang === 'en') {
    lang = settings.lang;
  } else {
    settings.lang = lang;
  }

  function persistSettings() {
    try {
      settings.lang = lang;
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
  }

  const DB_NAME = 'pulse-music';
  const dbReady = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 3);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('blobs')) db.createObjectStore('blobs', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('playlists')) db.createObjectStore('playlists', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('mixes')) db.createObjectStore('mixes', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

  let playlists = [];
  let playlistPickTrackId = null;
  let mixes = [];
  const MIXES_LS_KEY = 'pulse.mixes.v1';
  const mixDraft = {
    id: null,
    name: '',
    trackIds: [],
    fadeSec: 6,
  };
  let mixModeActive = false;
  let mixBlending = false;
  let mixSecondary = null;
  let mixSecondaryUrl = null;

  function readMixesFromLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(MIXES_LS_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function writeMixesToLocal(list) {
    try {
      localStorage.setItem(MIXES_LS_KEY, JSON.stringify(list || []));
    } catch {}
  }

  async function persistMixRecord(mx) {
    try {
      await dbPut('mixes', mx);
    } catch (err) {
      console.warn('mix idb put failed', err);
      const list = readMixesFromLocal().filter((x) => x.id !== mx.id);
      list.push(mx);
      writeMixesToLocal(list);
    }
  }

  async function removeMixRecord(id) {
    try {
      await dbDelete('mixes', id);
    } catch (err) {
      console.warn('mix idb delete failed', err);
    }
    writeMixesToLocal(readMixesFromLocal().filter((x) => x.id !== id));
  }

  async function loadAllMixes() {
    let fromDb = [];
    try {
      fromDb = ((await dbAll('mixes')) || []).map((m) => ({
        ...m,
        trackIds: Array.isArray(m.trackIds) ? m.trackIds : [],
        fadeSec: Math.max(2, Math.min(12, Number(m.fadeSec) || 6)),
      }));
    } catch {
      fromDb = [];
    }
    const fromLs = readMixesFromLocal().map((m) => ({
      ...m,
      trackIds: Array.isArray(m.trackIds) ? m.trackIds : [],
      fadeSec: Math.max(2, Math.min(12, Number(m.fadeSec) || 6)),
    }));
    const map = new Map();
    [...fromLs, ...fromDb].forEach((m) => {
      if (m && m.id) map.set(m.id, m);
    });
    return [...map.values()];
  }

  function isIOSLike() {
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      || (/Safari/.test(ua) && /Apple Computer/.test(navigator.vendor || '') && 'ontouchend' in document);
  }

  const NATIVE_AUDIO_ONLY = isIOSLike();

  function dbRequest(name, mode, makeRequest) {
    return dbReady.then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(name, mode);
      const req = makeRequest(tx.objectStore(name));
      let result;
      if (req) req.onsuccess = () => { result = req.result; };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('transaction aborted'));
    }));
  }

  const dbAll = (name) => dbRequest(name, 'readonly', (os) => os.getAll());
  const dbGet = (name, id) => dbRequest(name, 'readonly', (os) => os.get(id));
  const dbPut = (name, value) => dbRequest(name, 'readwrite', (os) => os.put(value));
  const dbDelete = (name, id) => dbRequest(name, 'readwrite', (os) => os.delete(id));

  let library = [];
  const thumbUrls = new Map();
  let visibleIds = [];

  const player = {
    queue: [],
    index: -1,
    currentId: null,
    history: [],
    token: 0,
  };

  const audio = new Audio();
  audio.preload = 'auto';
  audio.setAttribute('playsinline', 'true');
  audio.setAttribute('webkit-playsinline', 'true');
  audio.setAttribute('x-webkit-airplay', 'allow');
  try { audio.disableRemotePlayback = false; } catch {}
  audio.crossOrigin = 'anonymous';

  let wantPlaying = false;
  let userPaused = false;
  let airpodsWasPlaying = false;
  let currentUrl = null;
  let bigCoverUrl = null;

  let actx = null;
  let analyser = null;
  let freqData = null;
  let graphTried = false;
  let unlocked = false;
  let eqFilters = [];
  let masterGain = null;

  let sleepIndex = 0;
  let sleepEnd = 0;
  let sleepTimer = null;
  let sleepTick = null;

  let vizRaf = 0;
  let vizW = 0;
  let vizH = 0;
  let lastSave = 0;
  let fading = false;

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  const fmt = (sec) => {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;

  function setIcon(svg, name) {
    if (svg && ICONS[name]) svg.innerHTML = `<path d="${ICONS[name]}"/>`;
  }

  function metaById(id) {
    return library.find((m) => m.id === id) || null;
  }

  function thumbUrl(m) {
    if (!m || !m.thumb) return null;
    let url = thumbUrls.get(m.id);
    if (!url) {
      url = URL.createObjectURL(m.thumb);
      thumbUrls.set(m.id, url);
    }
    return url;
  }

  function sortedLibrary() {
    const arr = library.slice();
    if (settings.sort === 'recent') arr.sort((a, b) => b.addedAt - a.addedAt);
    else if (settings.sort === 'artist') {
      arr.sort((a, b) => collator.compare(a.artist || 'ی ی ی', b.artist || 'ی ی ی')
        || collator.compare(a.title, b.title));
    } else if (settings.sort === 'duration') arr.sort((a, b) => (b.duration || 0) - (a.duration || 0));
    else arr.sort((a, b) => collator.compare(a.title, b.title));
    return arr;
  }

  function toast(message, sticky = false) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toast.timer);
    if (!sticky) toast.timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function decodeBytes(enc, data) {
    try {
      if (enc === 1) {
        if (data[0] === 0xff && data[1] === 0xfe) return new TextDecoder('utf-16le').decode(data.subarray(2));
        if (data[0] === 0xfe && data[1] === 0xff) return new TextDecoder('utf-16be').decode(data.subarray(2));
        return new TextDecoder('utf-16le').decode(data);
      }
      if (enc === 2) return new TextDecoder('utf-16be').decode(data);
      if (enc === 3) return new TextDecoder('utf-8').decode(data);
      try {
        return new TextDecoder('utf-8', { fatal: true }).decode(data);
      } catch {
        return new TextDecoder('iso-8859-1').decode(data);
      }
    } catch {
      return '';
    }
  }

  function decodeTextFrame(bytes) {
    if (!bytes.length) return '';
    return decodeBytes(bytes[0], bytes.subarray(1)).split('\u0000')[0].trim();
  }

  function synchsafe(bytes, offset) {
    return (bytes[offset] << 21) | (bytes[offset + 1] << 14) | (bytes[offset + 2] << 7) | bytes[offset + 3];
  }

  function parseAPIC(frame) {
    const enc = frame[0];
    let i = 1;
    while (i < frame.length && frame[i] !== 0) i++;
    const mime = decodeBytes(0, frame.subarray(1, i)).toLowerCase();
    if (mime === '-->') return null;
    i += 2;
    if (enc === 1 || enc === 2) {
      while (i + 1 < frame.length && !(frame[i] === 0 && frame[i + 1] === 0)) i += 2;
      i += 2;
    } else {
      while (i < frame.length && frame[i] !== 0) i++;
      i += 1;
    }
    if (i >= frame.length) return null;
    return new Blob([frame.slice(i)], { type: mime.startsWith('image/') ? mime : 'image/jpeg' });
  }

  async function readTags(file) {
    const out = { title: '', artist: '', album: '', cover: null };
    try {
      const head = new Uint8Array(await file.slice(0, 10).arrayBuffer());
      if (head[0] !== 0x49 || head[1] !== 0x44 || head[2] !== 0x33) return out;
      const major = head[3];
      const flags = head[5];
      const tagSize = synchsafe(head, 6);
      const buf = await file.slice(10, Math.min(file.size, 10 + tagSize)).arrayBuffer();
      const bytes = new Uint8Array(buf);
      const view = new DataView(buf);
      let pos = 0;
      if (flags & 0x40) {
        pos += major === 4 ? synchsafe(bytes, 0) : view.getUint32(0) + 4;
      }
      while (pos + 10 <= bytes.length) {
        const id = String.fromCharCode(bytes[pos], bytes[pos + 1], bytes[pos + 2], bytes[pos + 3]);
        if (!/^[A-Z0-9]{4}$/.test(id)) break;
        const size = major === 4 ? synchsafe(bytes, pos + 4) : view.getUint32(pos + 4);
        const start = pos + 10;
        const end = start + size;
        if (size <= 0 || end > bytes.length) break;
        const frame = bytes.subarray(start, end);
        if (id === 'TIT2' && !out.title) out.title = decodeTextFrame(frame);
        else if (id === 'TPE1' && !out.artist) out.artist = decodeTextFrame(frame);
        else if (id === 'TALB' && !out.album) out.album = decodeTextFrame(frame);
        else if (id === 'APIC' && !out.cover) out.cover = parseAPIC(frame);
        pos = end;
      }
    } catch (err) {
      console.warn('tag read failed', err);
    }
    return out;
  }

  function parseFileName(name) {
    const base = name
      .replace(/\.[^.]+$/, '')
      .replace(/_/g, ' ')
      .replace(/^\s*\d{1,3}[\s.-]+(?=\S)/, '')
      .trim();
    const m = base.match(/^(.+?)\s+-\s+(.+)$/);
    return m ? { artist: m[1].trim(), title: m[2].trim() } : { artist: '', title: base || name };
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  async function makeThumb(blob) {
    const url = URL.createObjectURL(blob);
    try {
      const img = await loadImage(url);
      const size = Math.min(img.naturalWidth, img.naturalHeight);
      if (!size) return null;
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 160;
      canvas.getContext('2d').drawImage(
        img,
        (img.naturalWidth - size) / 2,
        (img.naturalHeight - size) / 2,
        size,
        size,
        0,
        0,
        160,
        160,
      );
      return await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function probeDuration(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const probe = new Audio();
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        probe.removeAttribute('src');
        URL.revokeObjectURL(url);
        resolve(value);
      };
      probe.preload = 'metadata';
      probe.onloadedmetadata = () => finish(isFinite(probe.duration) ? probe.duration : 0);
      probe.onerror = () => finish(0);
      setTimeout(() => finish(0), 8000);
      probe.src = url;
    });
  }

  async function extractAccent(url) {
    try {
      const img = await loadImage(url);
      const c = document.createElement('canvas');
      c.width = 24;
      c.height = 24;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, 24, 24);
      const data = ctx.getImageData(0, 0, 24, 24).data;
      let r = 0;
      let g = 0;
      let b = 0;
      let n = 0;
      for (let i = 0; i < data.length; i += 4) {
        const rr = data[i];
        const gg = data[i + 1];
        const bb = data[i + 2];
        const a = data[i + 3];
        if (a < 200) continue;
        const max = Math.max(rr, gg, bb);
        const min = Math.min(rr, gg, bb);
        if (max < 40 || max > 245 || max - min < 18) continue;
        r += rr;
        g += gg;
        b += bb;
        n++;
      }
      if (!n) return null;
      return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
    } catch {
      return null;
    }
  }

  const MOODS = {
    ocean: [46, 196, 230],
    sunset: [255, 120, 70],
    violet: [168, 110, 255],
    mint: [46, 230, 166],
  };

  function applyTheme(rgb) {
    const root = document.documentElement;
    const mood = settings.mood || 'auto';
    let color = rgb;
    if (mood !== 'auto' && MOODS[mood]) color = MOODS[mood];
    if (!color) {
      root.style.setProperty('--accent', '#2ee6a6');
      root.style.setProperty('--accent-rgb', '46, 230, 166');
      root.style.setProperty('--accent-2', '#ff6b4a');
      root.style.setProperty('--accent-3', '#7aa2ff');
      return;
    }
    const [r, g, b] = color;
    root.style.setProperty('--accent', `rgb(${r}, ${g}, ${b})`);
    root.style.setProperty('--accent-rgb', `${r}, ${g}, ${b}`);
    root.style.setProperty('--accent-2', `rgb(${Math.min(255, r + 40)}, ${Math.max(0, g - 20)}, ${Math.max(0, b - 10)})`);
    root.style.setProperty('--accent-3', `rgb(${Math.max(0, r - 20)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 50)})`);
  }

  function updateVolumeUI() {
    const vol = $('volume');
    const pct = $('volPct');
    const btn = $('btnMute');
    if (!vol) return;
    const shown = settings.muted ? 0 : (settings.volume ?? 1);
    if (!vol.dataset.dragging) {
      vol.value = String(settings.volume ?? 1);
      vol.style.setProperty('--p', `${(settings.volume ?? 1) * 100}%`);
    }
    if (pct) pct.textContent = `${Math.round(shown * 100)}%`;
    if (btn) setIcon(btn.querySelector('svg'), settings.muted || shown < 0.02 ? 'volumeOff' : 'volume');
  }

  function applyUserVolume() {
    const target = settings.muted ? 0 : (settings.volume ?? 1);
    setVolume(target);
    updateVolumeUI();
  }

  async function createTrack(file, extras = {}) {
    const id = uid();
    const [tags, duration] = await Promise.all([readTags(file), probeDuration(file)]);
    const fallback = parseFileName(file.name);
    let thumb = null;
    let cover = tags.cover || null;
    if (!cover && extras.coverUrl) {
      try {
        const coverRes = await fetch(extras.coverUrl);
        if (coverRes.ok) cover = await coverRes.blob();
      } catch {}
    }
    if (cover) thumb = await makeThumb(cover).catch(() => null);
    const meta = {
      id,
      fileName: file.name,
      title: extras.title || tags.title || fallback.title,
      artist: extras.artist || tags.artist || fallback.artist,
      album: extras.album || tags.album || '',
      duration: duration || extras.duration || 0,
      addedAt: Date.now(),
      favorite: false,
      remix: REMIX_HINT.test(`${extras.title || ''} ${tags.title} ${fallback.title} ${file.name}`),
      playCount: 0,
      lastPlayed: 0,
      lyrics: '',
      source: extras.source || 'local',
      remoteUrl: extras.remoteUrl || '',
      remoteId: extras.remoteId || '',
      thumb,
    };
    await dbPut('blobs', { id, file, cover });
    await dbPut('meta', meta);
    return meta;
  }

  async function importFiles(fileList) {
    const files = [...(fileList || [])].filter((f) =>
      f.type.startsWith('audio/') || f.type.startsWith('video/') || AUDIO_EXT.test(f.name));
    if (!files.length) {
      toast(t('noAudio'));
      return;
    }
    let added = 0;
    for (let i = 0; i < files.length; i++) {
      toast(t('importing', { n: (i + 1).toLocaleString(localeTag()), total: files.length.toLocaleString(localeTag()) }), true);
      try {
        library.push(await createTrack(files[i]));
        added++;
        renderList();
      } catch (err) {
        console.error('import failed', files[i].name, err);
      }
    }
    toast(added === files.length
      ? t('addedAll', { n: added.toLocaleString(localeTag()) })
      : t('addedPartial', { n: added.toLocaleString(localeTag()), total: files.length.toLocaleString(localeTag()) }));
    renderAll();
  }

  function rememberPlayed(id) {
    settings.recentIds = [id, ...settings.recentIds.filter((x) => x !== id)].slice(0, 80);
    const m = metaById(id);
    if (m) {
      m.lastPlayed = Date.now();
      m.playCount = (m.playCount || 0) + 1;
      dbPut('meta', m).catch(() => {});
    }
    persistSettings();
  }

  function rowHtml(m) {
    const url = thumbUrl(m);
    const plays = m.playCount ? ` · ${t('playsCount', { n: (m.playCount || 0).toLocaleString(localeTag()) })}` : '';
    const sub = ([m.artist, m.album].filter(Boolean).join(' · ') || m.fileName) + plays;
    const remixBadge = m.remix ? `<span class="remix-badge">${esc(t('remix'))}</span>` : '';
    const webBadge = m.source === 'web' ? `<span class="badge-web">${esc(t('badgeWeb'))}</span>` : '';
    const actions = `
      <div class="row-actions">
        <button class="icon-btn" data-act="pladd" type="button" aria-label="${esc(t('addToPlaylist'))}">
          <svg viewBox="0 0 24 24"><path d="${ICONS.playlist}"/></svg>
        </button>
        <button class="icon-btn remix${m.remix ? ' on' : ''}" data-act="remix" type="button" aria-label="${esc(t('ariaRemix'))}">
          <svg viewBox="0 0 24 24"><path d="${ICONS.remix}"/></svg>
        </button>
        <button class="icon-btn fav${m.favorite ? ' on' : ''}" data-act="fav" type="button" aria-label="${esc(t('ariaFav'))}">
          <svg viewBox="0 0 24 24"><path d="${ICONS.heart}"/></svg>
        </button>
        <button class="icon-btn" data-act="del" type="button" aria-label="${esc(t('delete'))}">
          <svg viewBox="0 0 24 24"><path d="${ICONS.trash}"/></svg>
        </button>
      </div>`;
    return `<li class="row" data-id="${m.id}">
      <div class="thumb">${url ? `<img alt="" src="${url}">` : `<svg viewBox="0 0 24 24"><path d="${ICONS.note}"/></svg>`}</div>
      <div class="meta"><div class="t">${esc(m.title)}${remixBadge}${webBadge}</div><div class="s">${esc(sub)}</div></div>
      <span class="eqbars"><i></i><i></i><i></i></span>
      <span class="dur">${fmt(m.duration)}</span>
      ${actions}
    </li>`;
  }

  function renderList() {
    const q = $('search').value.trim().toLowerCase();
    let items = sortedLibrary();
    if (settings.filter === 'fav') items = items.filter((m) => m.favorite);
    else if (settings.filter === 'remix') items = items.filter((m) => m.remix);
    else if (settings.filter === 'recent') {
      const map = new Map(items.map((m) => [m.id, m]));
      items = settings.recentIds.map((id) => map.get(id)).filter(Boolean);
      if (!items.length) {
        items = sortedLibrary()
          .filter((m) => m.lastPlayed)
          .sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0));
      }
    } else if (settings.filter === 'top') {
      items = items
        .filter((m) => (m.playCount || 0) > 0)
        .sort((a, b) => (b.playCount || 0) - (a.playCount || 0) || collator.compare(a.title, b.title));
    } else if (String(settings.filter).startsWith('pl:')) {
      const pl = playlists.find((p) => p.id === settings.filter.slice(3));
      const ids = (pl && pl.trackIds) || [];
      const map = new Map(items.map((m) => [m.id, m]));
      items = ids.map((id) => map.get(id)).filter(Boolean);
    }
    if (q) items = items.filter((m) => `${m.title} ${m.artist} ${m.album} ${m.fileName}`.toLowerCase().includes(q));
    visibleIds = items.map((m) => m.id);
    const emptyMsgs = {
      remix: t('emptyRemix'),
      fav: t('emptyFav'),
      recent: t('emptyRecent'),
      top: t('emptyTop'),
    };
    if (String(settings.filter).startsWith('pl:')) emptyMsgs[settings.filter] = t('emptyPlaylist');
    $('list').classList.toggle('grid', settings.view === 'grid');
    $('list').innerHTML = items.length
      ? items.map(rowHtml).join('')
      : `<li class="nomatch">${emptyMsgs[settings.filter] || t('noResults')}</li>`;
    const totalSec = items.reduce((s, m) => s + (m.duration || 0), 0);
    $('stats').textContent = library.length
      ? t('tracksCount', { n: items.length.toLocaleString(localeTag()), time: fmt(totalSec) })
      : '';
    $('playAll').disabled = !items.length;
    if ($('shufflePlay')) $('shufflePlay').disabled = !items.length;
    highlightRows();
  }

  function highlightRows() {
    const playing = !audio.paused;
    document.querySelectorAll('.row').forEach((row) => {
      const active = row.dataset.id === player.currentId;
      row.classList.toggle('active', active);
      row.classList.toggle('playing', active && playing);
    });
  }

  function renderEqUI() {
    const box = $('eqPresets');
    box.innerHTML = Object.keys(EQ_PRESETS).map((key) =>
      `<button class="eq-preset${settings.eq === key ? ' on' : ''}" data-eq="${key}" type="button">${eqLabel(key)}</button>`).join('');
    const gains = (EQ_PRESETS[settings.eq] || EQ_PRESETS.flat).gains;
    $('eqBars').innerHTML = gains.map((g) => {
      const h = 18 + ((g + 8) / 16) * 54;
      return `<span style="height:${h}px"></span>`;
    }).join('');
    const label = eqLabel(settings.eq);
    $('eqLabel').textContent = label;
    $('eqChipLabel').textContent = label;
    $('btnEq').classList.toggle('on', settings.eq !== 'flat');
    $('crossfadeSwitch').classList.toggle('on', !!settings.crossfade);
    $('crossfadeSwitch').setAttribute('aria-checked', settings.crossfade ? 'true' : 'false');
    $('spinSwitch').classList.toggle('on', !!settings.spin);
    $('spinSwitch').setAttribute('aria-checked', settings.spin ? 'true' : 'false');
  }

  function applySettingsUI() {
    renderPlaylistChips();
    document.querySelectorAll('.chip[data-filter]').forEach((b) => {
      b.classList.toggle('on', b.dataset.filter === settings.filter);
    });
    $('sortBtn').textContent = t(SORT_LABEL_KEYS[settings.sort] || 'sortName');
    setIcon($('viewBtn').querySelector('svg'), settings.view === 'grid' ? 'list' : 'grid');
    $('btnShuffle').classList.toggle('on', settings.shuffle);
    $('btnRepeat').classList.toggle('on', settings.repeat !== 'off');
    setIcon($('btnRepeat').querySelector('svg'), settings.repeat === 'one' ? 'repeatOne' : 'repeat');
    $('speedLabel').textContent = `${settings.speed}×`;
    audio.playbackRate = settings.speed;
    $('sheet').classList.toggle('spin-on', !!settings.spin);
    updateVolumeUI();
    renderMoodUI();
    renderEqUI();
    applyEqGains();
  }

  function renderAll() {
    const hasTracks = library.length > 0;
    $('library').hidden = !hasTracks;
    $('empty').hidden = hasTracks;
    renderList();
    refreshNowPlaying();
  }

  function setCover(box, url) {
    box.innerHTML = url
      ? `<img alt="" src="${url}">`
      : `<svg viewBox="0 0 24 24"><path d="${ICONS.note}"/></svg>`;
  }

  async function refreshNowPlaying() {
    const m = metaById(player.currentId);
    $('mini').classList.toggle('show', !!m);
    if (!m) {
      applyTheme(null);
      return;
    }
    const tu = thumbUrl(m);
    $('miniTitle').textContent = m.title;
    $('miniArtist').textContent = m.artist || m.album || t('unknownArtist');
    setCover($('miniCover'), tu);
    $('npTitle').textContent = m.title;
    $('npArtist').textContent = [m.artist, m.album].filter(Boolean).join(' · ') || t('unknownArtist');
    setCover($('npCover'), bigCoverUrl || tu);
    $('npBg').style.backgroundImage = tu ? `url("${tu}")` : '';
    $('sheet').classList.toggle('has-art', !!(bigCoverUrl || tu));
    $('btnFav').classList.toggle('on', !!m.favorite);
    $('btnRemix').classList.toggle('on', !!m.remix);
    const line = $('npMetaLine');
    if (line) {
      const bits = [];
      if (m.playCount) bits.push(t('playsCount', { n: m.playCount.toLocaleString(localeTag()) }));
      if (m.duration) bits.push(fmt(m.duration));
      line.textContent = bits.join(' · ');
    }
    document.title = `${m.title} · ${APP_NAME}`;
    updatePlayUI();
    updateMediaSessionMeta(m);
    if (tu) {
      const rgb = await extractAccent(tu);
      if (player.currentId === m.id) {
        applyTheme(rgb);
        if (rgb) {
          $('coverGlow').style.background =
            `radial-gradient(circle, rgba(${rgb.join(',')}, 0.5), transparent 70%)`;
        }
      }
    } else {
      applyTheme(null);
    }
  }

  function updatePlayUI() {
    const playing = !audio.paused;
    setIcon($('btnPlay').querySelector('svg'), playing ? 'pause' : 'play');
    setIcon($('miniPlay').querySelector('svg'), playing ? 'pause' : 'play');
    $('sheet').classList.toggle('playing', playing);
    $('mini').classList.toggle('playing', playing);
    highlightRows();
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
  }

  function updateProgress() {
    const dur = isFinite(audio.duration) ? audio.duration : 0;
    const cur = audio.currentTime || 0;
    const seek = $('seek');
    if (!seek.dataset.dragging) {
      seek.max = dur || 0;
      seek.value = cur;
      seek.style.setProperty('--p', dur ? `${(cur / dur) * 100}%` : '0%');
    }
    $('tCur').textContent = fmt(cur);
    $('tDur').textContent = fmt(dur);
    $('miniFill').style.width = dur ? `${(cur / dur) * 100}%` : '0%';
    if (Date.now() - lastSave > 2000) {
      lastSave = Date.now();
      settings.lastTime = cur;
      persistSettings();
    }
    syncPositionState();
    maybeCrossfade();
  }

  function applyEqGains() {
    if (!eqFilters.length) return;
    const gains = (EQ_PRESETS[settings.eq] || EQ_PRESETS.flat).gains;
    eqFilters.forEach((f, i) => {
      f.gain.value = gains[i] || 0;
    });
  }

  function ensureAudioGraph() {
    // On iOS/Safari, MediaElementSource breaks background audio when minimized.
    // Keep native HTMLAudioElement output so playback continues in background.
    if (NATIVE_AUDIO_ONLY) {
      graphTried = true;
      return;
    }
    if (graphTried) {
      if (actx && actx.state === 'suspended') actx.resume().catch(() => {});
      return;
    }
    graphTried = true;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      actx = new Ctx();
      const source = actx.createMediaElementSource(audio);
      const low = actx.createBiquadFilter();
      low.type = 'lowshelf';
      low.frequency.value = 180;
      const mid = actx.createBiquadFilter();
      mid.type = 'peaking';
      mid.frequency.value = 1000;
      mid.Q.value = 0.9;
      const high = actx.createBiquadFilter();
      high.type = 'highshelf';
      high.frequency.value = 4500;
      eqFilters = [low, mid, high];
      analyser = actx.createAnalyser();
      analyser.fftSize = 256;
      freqData = new Uint8Array(analyser.frequencyBinCount);
      masterGain = actx.createGain();
      masterGain.gain.value = 1;
      source.connect(low);
      low.connect(mid);
      mid.connect(high);
      high.connect(analyser);
      analyser.connect(masterGain);
      masterGain.connect(actx.destination);
      applyEqGains();
      if (actx.state === 'suspended') actx.resume().catch(() => {});
    } catch (err) {
      console.warn('audio graph unavailable', err);
      analyser = null;
      eqFilters = [];
    }
  }

  let silentUrl = null;

  function makeSilentWavUrl() {
    const dataSize = 16000;
    const buf = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buf);
    const write = (offset, text) => {
      for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
    };
    write(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    write(8, 'WAVE');
    write(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, 8000, true);
    view.setUint32(28, 16000, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    write(36, 'data');
    view.setUint32(40, dataSize, true);
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }

  function isSilentSrc() {
    return !!silentUrl && audio.src === silentUrl;
  }

  function unlockAudio() {
    if (unlocked) return;
    unlocked = true;
    ensureAudioGraph();
    if (audio.getAttribute('src')) return;
    silentUrl = silentUrl || makeSilentWavUrl();
    audio.src = silentUrl;
    audio.play().then(() => {
      if (isSilentSrc()) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
    }).catch(() => {
      if (isSilentSrc()) audio.removeAttribute('src');
    });
  }

  function setVolume(v) {
    const value = Math.max(0, Math.min(1, v));
    audio.volume = value;
    if (masterGain) masterGain.gain.value = value;
  }

  function userVolumeTarget() {
    return settings.muted ? 0 : (settings.volume ?? 1);
  }

  async function fadeTo(target, ms) {
    const start = audio.volume;
    const t0 = performance.now();
    return new Promise((resolve) => {
      const step = (now) => {
        const p = Math.min(1, (now - t0) / ms);
        setVolume(start + (target - start) * p);
        if (p < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  function loadRecord(rec) {
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    if (bigCoverUrl) URL.revokeObjectURL(bigCoverUrl);
    currentUrl = URL.createObjectURL(rec.file);
    bigCoverUrl = rec.cover ? URL.createObjectURL(rec.cover) : null;
    audio.src = currentUrl;
    audio.playbackRate = settings.speed;
  }

  async function playTrack(id, queueIds, opts = {}) {
    const meta = metaById(id);
    if (!meta) return;
    const token = ++player.token;
    if (queueIds && queueIds.length) {
      player.queue = queueIds.slice();
      player.history = [];
    } else if (!player.queue.includes(id)) {
      player.queue = sortedLibrary().map((m) => m.id);
      player.history = [];
    }
    player.currentId = id;
    player.index = player.queue.indexOf(id);
    settings.lastId = id;
    settings.lastTime = 0;
    persistSettings();

    if (settings.crossfade && !opts.skipFade && !audio.paused && audio.volume > 0.05) {
      fading = true;
      await fadeTo(0, 350);
      fading = false;
      if (token !== player.token) return;
    }

    let rec = null;
    try {
      rec = await dbGet('blobs', id);
    } catch (err) {
      console.error(err);
    }
    if (token !== player.token) return;
    if (!rec || !rec.file) {
      if (meta.remoteUrl) {
        if (currentUrl) URL.revokeObjectURL(currentUrl);
        if (bigCoverUrl) URL.revokeObjectURL(bigCoverUrl);
        currentUrl = null;
        bigCoverUrl = null;
        audio.src = meta.remoteUrl;
        audio.playbackRate = settings.speed;
      } else {
        toast(t('missingFile'));
        return;
      }
    } else {
      loadRecord(rec);
    }
    rememberPlayed(id);
    refreshNowPlaying();
    ensureAudioGraph();
    setVolume(settings.crossfade ? 0 : userVolumeTarget());
    try {
      await audio.play();
      if (settings.crossfade) fadeTo(userVolumeTarget(), 450);
    } catch (err) {
      setVolume(userVolumeTarget());
      if (token === player.token && err.name !== 'AbortError') toast(t('tapPlay'));
    }
  }

  function pickNext(auto) {
    const q = player.queue;
    const n = q.length;
    if (!n) return null;
    if (settings.shuffle) {
      if (n === 1) return q[0];
      let id;
      do {
        id = q[Math.floor(Math.random() * n)];
      } while (id === player.currentId);
      return id;
    }
    let i = player.index + 1;
    if (i >= n) {
      if (auto && settings.repeat !== 'all') return null;
      i = 0;
    }
    return q[i];
  }

  function mixFadeSeconds() {
    const n = Number(mixDraft.fadeSec) || 6;
    return Math.max(2, Math.min(12, n));
  }

  function ensureMixSecondary() {
    if (mixSecondary) return mixSecondary;
    const a = new Audio();
    a.preload = 'auto';
    a.setAttribute('playsinline', 'true');
    a.setAttribute('webkit-playsinline', 'true');
    a.setAttribute('x-webkit-airplay', 'allow');
    try { a.disableRemotePlayback = false; } catch {}
    mixSecondary = a;
    return a;
  }

  function stopMixSecondary() {
    if (!mixSecondary) return;
    try { mixSecondary.pause(); } catch {}
    mixSecondary.removeAttribute('src');
    try { mixSecondary.load(); } catch {}
    if (mixSecondaryUrl) {
      URL.revokeObjectURL(mixSecondaryUrl);
      mixSecondaryUrl = null;
    }
  }

  function animateVolumes(fromA, toA, fromB, toB, ms, onFrame) {
    const t0 = performance.now();
    return new Promise((resolve) => {
      const step = (now) => {
        const p = Math.min(1, (now - t0) / Math.max(1, ms));
        const a = fromA + (toA - fromA) * p;
        const b = fromB + (toB - fromB) * p;
        if (onFrame) onFrame(a, b);
        if (p < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  async function loadTrackIntoElement(el, id) {
    const meta = metaById(id);
    if (!meta) throw new Error('missing meta');
    let rec = null;
    try { rec = await dbGet('blobs', id); } catch {}
    if (rec && rec.file) {
      const url = URL.createObjectURL(rec.file);
      el.src = url;
      el.playbackRate = settings.speed;
      return { url, remote: false };
    }
    if (meta.remoteUrl) {
      el.src = meta.remoteUrl;
      el.playbackRate = settings.speed;
      return { url: null, remote: true };
    }
    throw new Error('missing file');
  }

  async function startMixCrossfade() {
    if (!mixModeActive || mixBlending || fading || audio.paused) return;
    if (settings.repeat === 'one') return;
    const nextId = pickNext(true);
    if (!nextId || nextId === player.currentId) return;
    const fadeSec = mixFadeSeconds();
    const left = (isFinite(audio.duration) ? audio.duration : 0) - (audio.currentTime || 0);
    if (left <= 0) return;

    mixBlending = true;
    fading = true;
    const token = ++player.token;
    const targetVol = userVolumeTarget();
    const sec = ensureMixSecondary();

    try {
      if (mixSecondaryUrl) {
        URL.revokeObjectURL(mixSecondaryUrl);
        mixSecondaryUrl = null;
      }
      const loaded = await loadTrackIntoElement(sec, nextId);
      if (loaded.url) mixSecondaryUrl = loaded.url;
      if (token !== player.token) return;
      sec.volume = 0;
      sec.currentTime = 0;
      await sec.play();
      const ms = Math.max(400, Math.min(fadeSec * 1000, left * 1000));
      await animateVolumes(audio.volume, 0, 0, targetVol, ms, (a, b) => {
        audio.volume = a;
        sec.volume = b;
      });
      if (token !== player.token) return;

      // Hand off secondary → primary without a gap.
      audio.pause();
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      currentUrl = mixSecondaryUrl;
      mixSecondaryUrl = null;
      audio.src = sec.src;
      audio.playbackRate = settings.speed;
      audio.currentTime = Math.max(0, sec.currentTime || 0);
      audio.volume = targetVol;
      setVolume(targetVol);
      stopMixSecondary();

      player.currentId = nextId;
      player.index = player.queue.indexOf(nextId);
      settings.lastId = nextId;
      settings.lastTime = audio.currentTime || 0;
      persistSettings();
      rememberPlayed(nextId);
      refreshNowPlaying();
      wantPlaying = true;
      userPaused = false;
      await audio.play();
    } catch (err) {
      console.warn('mix crossfade failed', err);
      stopMixSecondary();
      setVolume(targetVol);
      playNext(true);
    } finally {
      mixBlending = false;
      fading = false;
    }
  }

  function maybeCrossfade() {
    if (fading || mixBlending || audio.paused) return;
    if (!isFinite(audio.duration) || audio.duration < 8) return;
    if (settings.repeat === 'one') return;
    const left = audio.duration - audio.currentTime;
    if (!(left > 0)) return;

    if (mixModeActive) {
      const windowSec = mixFadeSeconds();
      if (left < windowSec + 0.15) startMixCrossfade();
      return;
    }

    if (!settings.crossfade) return;
    if (left < 1.2) {
      fading = true;
      fadeTo(0, Math.max(200, left * 1000)).then(() => {
        fading = false;
        playNext(true);
      });
    }
  }

  function playNext(auto = false) {
    if (auto && settings.repeat === 'one' && player.currentId) {
      audio.currentTime = 0;
      setVolume(userVolumeTarget());
      audio.play().catch(() => {});
      return;
    }
    const id = pickNext(auto);
    if (!id) {
      audio.pause();
      audio.currentTime = 0;
      setVolume(userVolumeTarget());
      updateProgress();
      return;
    }
    if (settings.shuffle && player.currentId) {
      player.history.push(player.currentId);
      if (player.history.length > 200) player.history.shift();
    }
    playTrack(id, null, { skipFade: auto && settings.crossfade });
  }

  function playPrev() {
    if (audio.currentTime > 3 || !player.queue.length) {
      audio.currentTime = 0;
      return;
    }
    let id = settings.shuffle ? player.history.pop() : null;
    if (!id) {
      const n = player.queue.length;
      id = player.queue[(player.index - 1 + n) % n];
    }
    playTrack(id);
  }

  function togglePlay() {
    if (!player.currentId) {
      const first = visibleIds[0] || (library[0] && library[0].id);
      if (first) playTrack(first, visibleIds);
      return;
    }
    if (audio.paused) {
      userPaused = false;
      wantPlaying = true;
      ensureAudioGraph();
      setVolume(userVolumeTarget());
      audio.play().catch(() => toast(t('playFailed')));
    } else {
      userPaused = true;
      wantPlaying = false;
      audio.pause();
    }
  }

  function toggleFavorite(id) {
    const m = metaById(id);
    if (!m) return;
    m.favorite = !m.favorite;
    dbPut('meta', m).catch(console.error);
    renderList();
    if (id === player.currentId) refreshNowPlaying();
  }

  function toggleRemix(id) {
    const m = metaById(id);
    if (!m) return;
    m.remix = !m.remix;
    dbPut('meta', m).catch(console.error);
    renderList();
    if (id === player.currentId) refreshNowPlaying();
    toast(m.remix ? t('remixOn') : t('remixOff'));
  }

  async function deleteTrack(id) {
    const m = metaById(id);
    if (!m || !confirm(t('deleteConfirm', { title: m.title }))) return;
    await dbDelete('meta', id);
    await dbDelete('blobs', id);
    library = library.filter((x) => x.id !== id);
    settings.recentIds = settings.recentIds.filter((x) => x !== id);
    persistSettings();
    playlists.forEach((p) => {
      if (p.trackIds.includes(id)) {
        p.trackIds = p.trackIds.filter((x) => x !== id);
        dbPut('playlists', p).catch(() => {});
      }
    });
    renderPlaylistChips();
    const url = thumbUrls.get(id);
    if (url) {
      URL.revokeObjectURL(url);
      thumbUrls.delete(id);
    }
    if (id === player.currentId) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      player.currentId = null;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      currentUrl = null;
      settings.lastId = null;
      persistSettings();
      closeSheet();
    }
    player.queue = player.queue.filter((x) => x !== id);
    renderAll();
  }

  let sheetReopenGateUntil = 0;
  let sheetCloseTimer = null;

  function openSheet() {
    // Ignore ghost clicks that fall through after collapsing on iOS.
    if (Date.now() < sheetReopenGateUntil) return;
    clearTimeout(sheetCloseTimer);
    document.body.classList.remove('sheet-closing');
    $('sheet').classList.add('open');
    $('sheet').setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    const install = $('installCard');
    if (install && !install.hidden) {
      install.dataset.wasOpen = '1';
      install.hidden = true;
    }
    resizeViz();
    startViz();
  }

  function closeSheet(e) {
    if (e) {
      e.preventDefault?.();
      e.stopPropagation?.();
    }
    const sheet = $('sheet');
    if (!sheet.classList.contains('open')) return;
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-open');
    document.body.classList.add('sheet-closing');
    // Block mini-player from reopening the sheet via iOS click-through.
    sheetReopenGateUntil = Date.now() + 650;
    clearTimeout(sheetCloseTimer);
    sheetCloseTimer = setTimeout(() => {
      document.body.classList.remove('sheet-closing');
      const anyOpen = document.querySelector('.panel.open');
      const install = $('installCard');
      if (!anyOpen && install?.dataset.wasOpen === '1') {
        install.hidden = false;
        delete install.dataset.wasOpen;
      }
    }, 560);
  }

  function panelId(name) {
    return ({
      queue: 'queuePanel',
      eq: 'eqPanel',
      add: 'addPanel',
      web: 'webPanel',
      playlists: 'playlistPanel',
      pickpl: 'pickPlaylistPanel',
      lyrics: 'lyricsPanel',
      edit: 'editPanel',
      mix: 'mixPanel',
    })[name];
  }

  function openPanel(name) {
    const el = $(panelId(name));
    if (!el) return;
    if (name === 'queue') renderQueue();
    if (name === 'eq') renderEqUI();
    if (name === 'playlists') renderPlaylistManager();
    if (name === 'pickpl') renderPickPlaylist();
    if (name === 'mix') renderMixStudio();
    if (name === 'web' || name === 'add' || name === 'playlists' || name === 'pickpl' || name === 'lyrics' || name === 'edit' || name === 'eq' || name === 'mix') applyStaticI18n();
    if (name === 'lyrics') prepareLyricsPanel();
    if (name === 'edit') prepareEditPanel();
    if (name === 'eq') renderMoodUI();
    if (name === 'web') setTimeout(() => $('webQuery')?.focus(), 250);
    if (name === 'mix') setTimeout(() => $('mixNameInput')?.focus(), 250);
    const install = $('installCard');
    if (install && !install.hidden) {
      install.dataset.wasOpen = '1';
      install.hidden = true;
    }
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
  }

  function playlistById(id) {
    return playlists.find((p) => p.id === id) || null;
  }

  async function savePlaylist(pl) {
    await dbPut('playlists', pl);
    const i = playlists.findIndex((p) => p.id === pl.id);
    if (i >= 0) playlists[i] = pl;
    else playlists.push(pl);
    renderPlaylistChips();
  }

  async function createPlaylist(name) {
    const trimmed = (name || '').trim();
    if (!trimmed) return null;
    const pl = { id: uid(), name: trimmed, trackIds: [], createdAt: Date.now() };
    await savePlaylist(pl);
    toast(t('playlistCreated'));
    return pl;
  }

  async function deletePlaylist(id) {
    const pl = playlistById(id);
    if (!pl) return;
    if (!confirm(`${t('deletePlaylist')}: ${pl.name}?`)) return;
    await dbDelete('playlists', id);
    playlists = playlists.filter((p) => p.id !== id);
    if (settings.filter === `pl:${id}`) settings.filter = 'all';
    persistSettings();
    renderPlaylistChips();
    applySettingsUI();
    renderList();
    toast(t('playlistDeleted'));
  }

  async function renamePlaylist(id) {
    const pl = playlistById(id);
    if (!pl) return;
    const name = prompt(t('playlistName'), pl.name);
    if (name == null) return;
    const trimmed = name.trim();
    if (!trimmed) return;
    pl.name = trimmed;
    await savePlaylist(pl);
    renderPlaylistManager();
    applySettingsUI();
  }

  async function addTrackToPlaylist(playlistId, trackId) {
    const pl = playlistById(playlistId);
    if (!pl || !trackId) return;
    if (!pl.trackIds.includes(trackId)) pl.trackIds.push(trackId);
    await savePlaylist(pl);
    toast(t('addedToPlaylist'));
  }

  async function removeTrackFromPlaylist(playlistId, trackId) {
    const pl = playlistById(playlistId);
    if (!pl) return;
    pl.trackIds = pl.trackIds.filter((id) => id !== trackId);
    await savePlaylist(pl);
    if (settings.filter === `pl:${playlistId}`) renderList();
    toast(t('removedFromPlaylist'));
  }

  function mixById(id) {
    return mixes.find((m) => m.id === id) || null;
  }

  function syncMixDraftFromInputs() {
    const nameEl = $('mixNameInput');
    const fadeEl = $('mixFadeRange');
    if (nameEl) mixDraft.name = nameEl.value || '';
    if (fadeEl) mixDraft.fadeSec = Number(fadeEl.value) || 6;
    const val = $('mixFadeVal');
    if (val) val.textContent = `${mixFadeSeconds()}s`;
  }

  function renderMixStudio() {
    const nameEl = $('mixNameInput');
    const fadeEl = $('mixFadeRange');
    if (nameEl && document.activeElement !== nameEl) nameEl.value = mixDraft.name || '';
    if (fadeEl) fadeEl.value = String(mixFadeSeconds());
    const val = $('mixFadeVal');
    if (val) val.textContent = `${mixFadeSeconds()}s`;
    renderMixPickList();
    renderMixTrackList();
    renderMixSavedList();
  }

  function renderMixPickList() {
    const host = $('mixPickList');
    if (!host) return;
    const q = (($('mixSearch')?.value || '').trim().toLowerCase());
    let items = sortedLibrary();
    if (q) {
      items = items.filter((m) =>
        `${m.title} ${m.artist || ''} ${m.album || ''}`.toLowerCase().includes(q));
    }
    const count = $('mixLibCount');
    if (count) count.textContent = String(items.length);
    if (!library.length) {
      host.innerHTML = `<li class="mix-empty">${esc(t('mixEmptyLibrary'))}</li>`;
      return;
    }
    if (!items.length) {
      host.innerHTML = `<li class="mix-empty">${esc(t('noResults'))}</li>`;
      return;
    }
    host.innerHTML = items.map((m) => {
      const on = mixDraft.trackIds.includes(m.id);
      const cover = thumbUrl(m);
      return `<li>
        <button class="mix-pick-item${on ? ' on' : ''}" type="button" data-mix-toggle="${esc(m.id)}" aria-pressed="${on ? 'true' : 'false'}">
          <span class="mix-thumb">${cover ? `<img alt="" src="${cover}">` : `<svg viewBox="0 0 24 24"><path d="${ICONS.note}"/></svg>`}</span>
          <span class="t"><strong>${esc(m.title)}</strong><small>${esc(m.artist || t('unknownArtist'))}</small></span>
          <span class="mix-plus">${on ? '✓' : '+'}</span>
        </button>
      </li>`;
    }).join('');
  }

  function renderMixTrackList() {
    const host = $('mixTrackList');
    if (!host) return;
    const ids = mixDraft.trackIds.filter((id) => metaById(id));
    mixDraft.trackIds = ids;
    const count = $('mixTrackCount');
    if (count) count.textContent = String(ids.length);
    if (!ids.length) {
      host.innerHTML = `<li class="mix-empty">${esc(t('mixEmptyDraft'))}</li>`;
      return;
    }
    host.innerHTML = ids.map((id, i) => {
      const m = metaById(id);
      const cover = thumbUrl(m);
      return `<li class="mix-track-item" data-mix-id="${esc(id)}">
        <span class="mix-thumb">${cover ? `<img alt="" src="${cover}">` : `<svg viewBox="0 0 24 24"><path d="${ICONS.note}"/></svg>`}</span>
        <span class="t"><strong>${esc(m.title)}</strong><small>${esc(m.artist || t('unknownArtist'))} · ${fmt(m.duration)}</small></span>
        <div class="mix-moves">
          <button class="mix-move" type="button" data-mix-up="${esc(id)}" ${i === 0 ? 'disabled' : ''} aria-label="${esc(t('moveUp'))}">▲</button>
          <button class="mix-move" type="button" data-mix-down="${esc(id)}" ${i === ids.length - 1 ? 'disabled' : ''} aria-label="${esc(t('moveDown'))}">▼</button>
        </div>
        <button class="mix-remove" type="button" data-mix-remove="${esc(id)}" aria-label="${esc(t('mixRemove'))}">×</button>
      </li>`;
    }).join('');
  }

  function renderMixSavedList() {
    const host = $('mixSavedList');
    if (!host) return;
    if (!mixes.length) {
      host.innerHTML = `<li class="mix-empty">${esc(t('mixEmptySaved'))}</li>`;
      return;
    }
    const sorted = mixes.slice().sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
    host.innerHTML = sorted.map((mx) => {
      const n = (mx.trackIds || []).length;
      return `<li>
        <div class="mix-saved-item">
          <span class="t"><strong>${esc(mx.name)}</strong><small>${n} · ${mx.fadeSec || 6}s</small></span>
          <div class="mix-saved-actions">
            <button class="pill ghost" type="button" data-mix-play-saved="${esc(mx.id)}">${esc(t('mixPlaySaved'))}</button>
            <button class="pill ghost" type="button" data-mix-load="${esc(mx.id)}">${esc(t('mixLoad'))}</button>
            <button class="pill ghost" type="button" data-mix-del="${esc(mx.id)}">${esc(t('mixDelete'))}</button>
          </div>
        </div>
      </li>`;
    }).join('');
  }

  function toggleMixTrack(id) {
    if (!id) return;
    const i = mixDraft.trackIds.indexOf(id);
    if (i >= 0) mixDraft.trackIds.splice(i, 1);
    else mixDraft.trackIds.push(id);
    renderMixPickList();
    renderMixTrackList();
  }

  function moveMixTrack(id, dir) {
    const i = mixDraft.trackIds.indexOf(id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= mixDraft.trackIds.length) return;
    const tmp = mixDraft.trackIds[i];
    mixDraft.trackIds[i] = mixDraft.trackIds[j];
    mixDraft.trackIds[j] = tmp;
    renderMixTrackList();
  }

  function clearMixDraft() {
    mixDraft.id = null;
    mixDraft.name = '';
    mixDraft.trackIds = [];
    mixDraft.fadeSec = 6;
    renderMixStudio();
  }

  function loadMixIntoDraft(id) {
    const mx = mixById(id);
    if (!mx) return;
    mixDraft.id = mx.id;
    mixDraft.name = mx.name || '';
    mixDraft.trackIds = (mx.trackIds || []).filter((tid) => metaById(tid));
    mixDraft.fadeSec = mx.fadeSec || 6;
    renderMixStudio();
    toast(t('mixLoaded'));
  }

  function addIdsToMix(ids) {
    let added = 0;
    (ids || []).forEach((id) => {
      if (!metaById(id)) return;
      if (!mixDraft.trackIds.includes(id)) {
        mixDraft.trackIds.push(id);
        added += 1;
      }
    });
    renderMixPickList();
    renderMixTrackList();
    if (added) toast(t('mixAddedN', { n: added.toLocaleString(localeTag()) }));
    else if (!(ids || []).length) toast(t('mixNeedTracks'));
    return added;
  }

  async function saveCurrentMix() {
    syncMixDraftFromInputs();
    let name = (mixDraft.name || '').trim();
    if (!name) {
      name = `${t('mixDefaultName')} ${mixes.length + 1}`;
      mixDraft.name = name;
      if ($('mixNameInput')) $('mixNameInput').value = name;
    }
    if (mixDraft.trackIds.length < 2) {
      toast(t('mixNeedTracks'));
      return;
    }
    const now = Date.now();
    const mx = {
      id: mixDraft.id || uid(),
      name,
      trackIds: mixDraft.trackIds.slice(),
      fadeSec: mixFadeSeconds(),
      createdAt: mixDraft.id ? (mixById(mixDraft.id)?.createdAt || now) : now,
      updatedAt: now,
    };
    try {
      await persistMixRecord(mx);
      const i = mixes.findIndex((x) => x.id === mx.id);
      if (i >= 0) mixes[i] = mx;
      else mixes.push(mx);
      writeMixesToLocal(mixes);
      mixDraft.id = mx.id;
      renderMixSavedList();
      toast(t('mixSavedOk'));
    } catch (err) {
      console.error(err);
      toast(t('mixSaveFail'));
    }
  }

  async function deleteMix(id) {
    const mx = mixById(id);
    if (!mx) return;
    if (!confirm(`${t('mixDelete')}: ${mx.name}?`)) return;
    await removeMixRecord(id);
    mixes = mixes.filter((x) => x.id !== id);
    writeMixesToLocal(mixes);
    if (mixDraft.id === id) mixDraft.id = null;
    renderMixSavedList();
    toast(t('mixDeleted'));
  }

  async function playMixFromIds(ids, fadeSec) {
    const trackIds = (ids || []).filter((id) => metaById(id));
    if (trackIds.length < 2) {
      toast(t('mixNeedTracks'));
      return;
    }
    mixDraft.trackIds = trackIds.slice();
    if (fadeSec) mixDraft.fadeSec = fadeSec;
    mixModeActive = true;
    settings.crossfade = true;
    settings.shuffle = false;
    settings.repeat = 'all';
    persistSettings();
    applySettingsUI();
    stopMixSecondary();
    closePanel('mix');
    await playTrack(trackIds[0], trackIds);
    openSheet();
    toast(t('mixPlaying'));
  }

  async function playCurrentMixDraft() {
    syncMixDraftFromInputs();
    await playMixFromIds(mixDraft.trackIds, mixFadeSeconds());
  }

  async function playSavedMix(id) {
    const mx = mixById(id);
    if (!mx) return;
    mixDraft.id = mx.id;
    mixDraft.name = mx.name || '';
    mixDraft.trackIds = (mx.trackIds || []).slice();
    mixDraft.fadeSec = mx.fadeSec || 6;
    await playMixFromIds(mixDraft.trackIds, mixDraft.fadeSec);
  }

  function renderPlaylistChips() {
    const host = $('playlistChips');
    if (!host) return;
    host.innerHTML = playlists.map((p) =>
      `<button class="chip${settings.filter === `pl:${p.id}` ? ' on' : ''}" data-filter="pl:${p.id}" type="button">${esc(p.name)}</button>`
    ).join('');
    host.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        settings.filter = btn.dataset.filter;
        persistSettings();
        applySettingsUI();
        renderList();
      });
    });
  }

  function renderPlaylistManager() {
    const box = $('playlistManagerList');
    if (!box) return;
    if (!playlists.length) {
      box.innerHTML = `<li class="nomatch">${esc(t('noPlaylists'))}</li>`;
      return;
    }
    box.innerHTML = playlists.slice().sort((a, b) => b.createdAt - a.createdAt).map((p) => `
      <li class="pl-item">
        <button class="pl-main" data-open-pl="${p.id}" type="button">
          <strong>${esc(p.name)}</strong>
          <small>${(p.trackIds || []).length.toLocaleString(localeTag())}</small>
        </button>
        <button class="icon-btn" data-rename-pl="${p.id}" type="button" aria-label="${esc(t('renamePlaylist'))}">
          <svg viewBox="0 0 24 24"><path d="${ICONS.eq}"/></svg>
        </button>
        <button class="icon-btn" data-del-pl="${p.id}" type="button" aria-label="${esc(t('deletePlaylist'))}">
          <svg viewBox="0 0 24 24"><path d="${ICONS.trash}"/></svg>
        </button>
      </li>`).join('');
  }

  function renderPickPlaylist() {
    const box = $('pickPlaylistList');
    if (!box) return;
    if (!playlists.length) {
      box.innerHTML = `<li class="nomatch">${esc(t('noPlaylists'))}</li>`;
      return;
    }
    box.innerHTML = playlists.map((p) => `
      <li>
        <button class="add-option" data-pick-pl="${p.id}" type="button">
          <span class="add-ico"><svg viewBox="0 0 24 24"><path d="${ICONS.playlist}"/></svg></span>
          <span><strong>${esc(p.name)}</strong><small>${(p.trackIds || []).length.toLocaleString(localeTag())}</small></span>
        </button>
      </li>`).join('');
  }

  function openPlaylistPicker(trackId) {
    playlistPickTrackId = trackId;
    openPanel('pickpl');
  }

  function closePanel(name) {
    const el = $(panelId(name));
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.panel.open');
    const install = $('installCard');
    if (!anyOpen && install?.dataset.wasOpen === '1') {
      install.hidden = false;
      delete install.dataset.wasOpen;
    }
  }

  function openAddMenu() {
    openPanel('add');
  }

  let awaitingTelegramImport = false;
  let telegramReturnTimer = null;

  function openTelegramForImport() {
    awaitingTelegramImport = true;
    toast(t('telegramOpened'));
    try {
      const a = document.createElement('a');
      a.href = 'tg://';
      a.rel = 'noopener';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {}
    setTimeout(() => {
      // Prefer staying in Kool Player; open Telegram as a separate app/tab.
      try { window.open('https://t.me/', '_blank', 'noopener'); } catch {}
    }, 350);
    clearTimeout(telegramReturnTimer);
    telegramReturnTimer = setTimeout(() => {
      // If Telegram deep link failed and user stayed here, still offer picker.
      if (awaitingTelegramImport && !document.hidden) {
        toast(t('telegramPick'));
      }
    }, 8000);
  }

  function handleTelegramReturn() {
    if (!awaitingTelegramImport || document.hidden) return;
    awaitingTelegramImport = false;
    clearTimeout(telegramReturnTimer);
    closePanel('add');
    toast(t('telegramReturn'));
    setTimeout(() => {
      const input = $('fileInput');
      if (input) input.click();
    }, 450);
  }

  async function resolveArchiveTrack(doc) {
    const id = doc.identifier;
    const metaRes = await fetch(`https://archive.org/metadata/${encodeURIComponent(id)}`);
    if (!metaRes.ok) return null;
    const meta = await metaRes.json();
    const files = meta.files || [];
    const audio = files
      .filter((f) => /\.(mp3|m4a|ogg|oga|flac|wav)$/i.test(f.name || ''))
      .map((f) => ({
        ...f,
        size: Number(f.size || 0),
        url: `https://archive.org/download/${encodeURIComponent(id)}/${encodeURIComponent(f.name)}`,
      }))
      .sort((a, b) => {
        const ap = /\.mp3$/i.test(a.name) ? 0 : 1;
        const bp = /\.mp3$/i.test(b.name) ? 0 : 1;
        if (ap !== bp) return ap - bp;
        return (a.size || 1e15) - (b.size || 1e15);
      });
    if (!audio.length) return null;
    const file = audio[0];
    if (file.size > 35 * 1024 * 1024) return null;
    const title = (meta.metadata && (meta.metadata.title || meta.metadata.album)) || doc.title || id;
    const artist = (meta.metadata && (meta.metadata.creator || meta.metadata.artist)) || doc.creator || '';
    const coverName = files.find((f) => /^(cover|folder|front).*\.(jpg|jpeg|png)$/i.test(f.name || ''))
      || files.find((f) => /\.(jpg|jpeg|png)$/i.test(f.name || '') && Number(f.size || 0) < 2e6)
      || null;
    const coverUrl = coverName
      ? `https://archive.org/download/${encodeURIComponent(id)}/${encodeURIComponent(coverName.name)}`
      : `https://archive.org/services/img/${encodeURIComponent(id)}`;
    return {
      remoteId: id,
      title: String(title).replace(/&#124;/g, '|').replace(/&amp;/g, '&'),
      artist: Array.isArray(artist) ? artist[0] : String(artist || ''),
      url: file.url,
      size: file.size,
      fileName: file.name,
      coverUrl,
      duration: Number((meta.metadata && meta.metadata.length) || 0) || 0,
    };
  }

  async function searchInternet(query) {
    const q = query.trim();
    if (!q) return [];
    const search = `mediatype:audio AND (format:"VBR MP3" OR format:"MP3") AND (${q.replace(/"/g, '')})`;
    const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(search)}&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=year&sort[]=downloads+desc&rows=16&page=1&output=json`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('search failed');
    const data = await res.json();
    const docs = (data.response && data.response.docs) || [];
    const resolved = await Promise.all(docs.map(async (doc) => {
      try { return await resolveArchiveTrack(doc); }
      catch { return null; }
    }));
    return resolved.filter(Boolean);
  }

  function renderWebResults(items, state) {
    const box = $('webResults');
    if (!box) return;
    if (state === 'loading') {
      box.innerHTML = `<li class="web-loading">${esc(t('webLoading'))}</li>`;
      return;
    }
    if (state === 'error') {
      box.innerHTML = `<li class="web-empty">${esc(t('webError'))}</li>`;
      return;
    }
    if (!items.length) {
      box.innerHTML = `<li class="web-empty">${esc(t('webEmpty'))}</li>`;
      return;
    }
    box.innerHTML = items.map((item, idx) => {
      const exists = library.some((m) => m.remoteId === item.remoteId || m.remoteUrl === item.url);
      return `<li class="web-item" data-web-idx="${idx}">
        <div class="thumb">${item.coverUrl ? `<img alt="" src="${esc(item.coverUrl)}" loading="lazy">` : `<svg viewBox="0 0 24 24"><path d="${ICONS.note}"/></svg>`}</div>
        <div class="meta"><div class="t">${esc(item.title)}</div><div class="s">${esc(item.artist || item.fileName)}</div></div>
        <button class="pill solid" data-save-web="${idx}" type="button" ${exists ? 'disabled' : ''}>${esc(exists ? t('alreadySaved') : t('save'))}</button>
      </li>`;
    }).join('');
    box._items = items;
  }

  async function saveWebTrack(item, btn) {
    if (!item) return;
    if (library.some((m) => m.remoteId === item.remoteId || m.remoteUrl === item.url)) {
      toast(t('alreadySaved'));
      return;
    }
    if (btn) {
      btn.disabled = true;
      btn.textContent = t('saving');
    }
    toast(t('saving'), true);
    try {
      const res = await fetch(item.url);
      if (!res.ok) throw new Error('download failed');
      const blob = await res.blob();
      const type = blob.type && blob.type.startsWith('audio/') ? blob.type : 'audio/mpeg';
      const file = new File([blob], item.fileName || `${item.title}.mp3`, { type });
      const meta = await createTrack(file, {
        title: item.title,
        artist: item.artist,
        source: 'web',
        remoteUrl: item.url,
        remoteId: item.remoteId,
        coverUrl: item.coverUrl,
        duration: item.duration,
      });
      library.push(meta);
      renderAll();
      toast(t('savedWeb'));
      if (btn) btn.textContent = t('alreadySaved');
      if (navigator.share && navigator.canShare) {
        try {
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: meta.title, text: `${meta.title} — koolplayer` });
          }
        } catch {}
      }
    } catch (err) {
      console.error(err);
      toast(t('saveFail'));
      if (btn) {
        btn.disabled = false;
        btn.textContent = t('save');
      }
    }
  }

  async function runWebSearch(ev) {
    if (ev) ev.preventDefault();
    const q = ($('webQuery')?.value || '').trim();
    if (!q) return;
    renderWebResults([], 'loading');
    try {
      const items = await searchInternet(q);
      renderWebResults(items);
    } catch (err) {
      console.error(err);
      renderWebResults([], 'error');
    }
  }

  function renderQueue() {
    const ids = player.queue.length ? player.queue : visibleIds.slice();
    if (!player.queue.length && ids.length) player.queue = ids.slice();
    if (!ids.length) {
      $('queueList').innerHTML = `<li class="nomatch">${t('queueEmpty')}</li>`;
      return;
    }
    $('queueList').innerHTML = ids.map((id, i) => {
      const m = metaById(id);
      if (!m) return '';
      const url = thumbUrl(m);
      const active = id === player.currentId ? ' active' : '';
      return `<li class="queue-row" data-qrow data-qid="${id}">
        <button class="queue-handle" data-qhandle type="button" aria-label="${esc(t('queueReorder'))}">⋮⋮</button>
        <button class="queue-item${active}" data-qid="${id}" type="button">
          <span class="n">${i + 1}</span>
          <div class="thumb">${url ? `<img alt="" src="${url}">` : `<svg viewBox="0 0 24 24"><path d="${ICONS.note}"/></svg>`}</div>
          <div class="meta"><div class="t">${esc(m.title)}</div><div class="s">${esc(m.artist || m.fileName)}</div></div>
        </button>
        <div class="queue-moves">
          <button class="queue-move" data-qmove="-1" data-qid="${id}" type="button" aria-label="${esc(t('moveUp'))}" ${i === 0 ? 'disabled' : ''}>▲</button>
          <button class="queue-move" data-qmove="1" data-qid="${id}" type="button" aria-label="${esc(t('moveDown'))}" ${i === ids.length - 1 ? 'disabled' : ''}>▼</button>
        </div>
      </li>`;
    }).join('');
    bindQueueReorder();
  }

  function resizeViz() {
    const canvas = $('viz');
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    vizW = rect.width;
    vizH = rect.height;
    canvas.width = Math.max(1, Math.round(vizW * dpr));
    canvas.height = Math.max(1, Math.round(vizH * dpr));
    canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function startViz() {
    if (!vizRaf) vizRaf = requestAnimationFrame(drawViz);
  }

  function drawViz() {
    vizRaf = 0;
    if (!$('sheet').classList.contains('open') || !vizW) return;
    const ctx = $('viz').getContext('2d');
    const w = vizW;
    const h = vizH;
    ctx.clearRect(0, 0, w, h);
    const playing = !audio.paused;
    const useFreq = analyser && playing;
    if (useFreq) analyser.getByteFrequencyData(freqData);
    const t = performance.now() / 1000;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '46, 230, 166';
    const mode = settings.vizMode;

    if (mode === 'wave') {
      ctx.beginPath();
      const mid = h / 2;
      for (let x = 0; x <= w; x += 3) {
        let v;
        if (useFreq) {
          const idx = Math.min(freqData.length - 1, Math.floor((x / w) * freqData.length * 0.7));
          v = freqData[idx] / 255;
        } else {
          v = playing ? 0.25 + 0.15 * Math.sin(t * 3 + x * 0.05) : 0.05;
        }
        const y = mid + Math.sin(x * 0.04 + t * 2.2) * v * h * 0.42;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${accent}, 0.95)`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = `rgba(${accent}, 0.12)`;
      ctx.fill();
    } else if (mode === 'radial') {
      const cx = w / 2;
      const cy = h / 2;
      const spokes = 48;
      for (let i = 0; i < spokes; i++) {
        let v;
        if (useFreq) {
          const idx = Math.min(freqData.length - 1, Math.floor(Math.pow(i / spokes, 1.2) * freqData.length * 0.65));
          v = freqData[idx] / 255;
        } else {
          v = playing ? 0.25 + 0.2 * Math.abs(Math.sin(t * 2 + i * 0.3)) : 0.08;
        }
        const ang = (i / spokes) * Math.PI * 2 + t * 0.4;
        const r0 = 8;
        const r1 = 8 + v * (h * 0.42);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
        ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.strokeStyle = `rgba(${accent}, ${0.35 + v * 0.65})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    } else {
      const bars = 46;
      const bw = w / bars;
      const grad = ctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, `rgba(${accent}, 0.3)`);
      grad.addColorStop(0.55, `rgb(${accent})`);
      grad.addColorStop(1, '#ffffff');
      ctx.fillStyle = grad;
      for (let i = 0; i < bars; i++) {
        let v;
        if (useFreq) {
          const idx = Math.min(freqData.length - 1, Math.floor(Math.pow(i / bars, 2) * freqData.length * 0.7) + 1);
          v = freqData[idx] / 255;
        } else {
          v = playing ? 0.22 + 0.18 * Math.abs(Math.sin(t * 2.2 + i * 0.45)) : 0.05;
        }
        const bh = Math.max(3, v * h * 0.95);
        const x = i * bw + bw * 0.22;
        const bwInner = bw * 0.56;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, (h - bh) / 2, bwInner, bh, bwInner / 2);
        else ctx.rect(x, (h - bh) / 2, bwInner, bh);
        ctx.fill();
      }
    }

    if (playing) vizRaf = requestAnimationFrame(drawViz);
  }

  function syncPositionState() {
    if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
    if (!isFinite(audio.duration) || audio.duration <= 0) return;
    try {
      navigator.mediaSession.setPositionState({
        duration: audio.duration,
        playbackRate: audio.playbackRate || 1,
        position: Math.min(audio.currentTime, audio.duration),
      });
    } catch {}
  }

  async function buildLockArtwork(m) {
    const fallback = [
      { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: 'apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ];
    const src = bigCoverUrl || thumbUrl(m);
    if (!src) return fallback;
    try {
      const img = await loadImage(src);
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      const size = Math.min(img.naturalWidth, img.naturalHeight) || 512;
      ctx.fillStyle = '#05060a';
      ctx.fillRect(0, 0, 512, 512);
      ctx.drawImage(
        img,
        (img.naturalWidth - size) / 2,
        (img.naturalHeight - size) / 2,
        size,
        size,
        0,
        0,
        512,
        512,
      );
      // Soft brand wash so lock screen feels like Kool Player
      const wash = ctx.createLinearGradient(0, 360, 0, 512);
      wash.addColorStop(0, 'rgba(5,6,10,0)');
      wash.addColorStop(1, 'rgba(5,6,10,0.55)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '700 28px Syne, Vazirmatn, sans-serif';
      ctx.fillText('Kool Player', 28, 480);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      return [
        { src: dataUrl, sizes: '512x512', type: 'image/jpeg' },
        { src: dataUrl, sizes: '256x256', type: 'image/jpeg' },
        { src, sizes: '160x160', type: 'image/jpeg' },
      ];
    } catch {
      return src ? [{ src, sizes: '160x160', type: 'image/jpeg' }, ...fallback] : fallback;
    }
  }

  function setThemeColor(color) {
    document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
      el.setAttribute('content', color || '#05060a');
    });
  }

  async function updateMediaSessionMeta(m) {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    const artwork = await buildLockArtwork(m);
    navigator.mediaSession.metadata = new MediaMetadata({
      title: m.title,
      artist: m.artist || APP_NAME,
      album: m.album || APP_NAME,
      artwork,
    });
    const rgb = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    setThemeColor(rgb || '#05060a');
  }

  function setupMediaSession() {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    const on = (action, fn) => {
      try { ms.setActionHandler(action, fn); } catch {}
    };
    on('play', () => {
      userPaused = false;
      wantPlaying = true;
      ensureAudioGraph();
      setVolume(userVolumeTarget());
      audio.play().catch(() => {});
      updatePlayUI();
      syncPositionState();
    });
    on('pause', () => {
      userPaused = true;
      wantPlaying = false;
      audio.pause();
      updatePlayUI();
      syncPositionState();
    });
    on('previoustrack', () => { playPrev(); });
    on('nexttrack', () => { playNext(false); });
    on('seekbackward', (d) => {
      skipBy(-(d.seekOffset || 15));
    });
    on('seekforward', (d) => {
      skipBy(d.seekOffset || 15);
    });
    on('seekto', (d) => {
      if (d && isFinite(d.seekTime)) {
        audio.currentTime = d.seekTime;
        updateProgress();
      }
    });
    on('stop', () => {
      userPaused = true;
      wantPlaying = false;
      audio.pause();
      audio.currentTime = 0;
      updatePlayUI();
      syncPositionState();
    });
  }

  function setupAirPodsRouteWatch() {
    // Track intentional play intent for lock screen + headphone route changes.
    audio.addEventListener('play', () => {
      wantPlaying = true;
      userPaused = false;
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
      const m = metaById(player.currentId);
      if (m) updateMediaSessionMeta(m);
      syncPositionState();
    });
    audio.addEventListener('pause', () => {
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
      syncPositionState();
    });

    // AirPods / headphone disconnect usually auto-pauses on iOS.
    // Remember intent and resume when a device comes back.
    if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
      navigator.mediaDevices.addEventListener('devicechange', () => {
        setTimeout(async () => {
          try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const hasAudioOut = devices.some((d) => d.kind === 'audiooutput');
            if (!hasAudioOut) return;
          } catch {}
          if (wantPlaying && !userPaused && audio.paused && audio.src && !isSilentSrc() && player.currentId) {
            ensureAudioGraph();
            setVolume(userVolumeTarget());
            try {
              await audio.play();
              toast(t('airpodsResumed'));
            } catch {}
          }
        }, 500);
      });
    }

    // Detect route-loss pause (iOS pauses without a user tap).
    let lastPauseAt = 0;
    audio.addEventListener('pause', () => {
      lastPauseAt = Date.now();
      if (userPaused) return;
      if (wantPlaying && player.currentId) {
        airpodsWasPlaying = true;
        // Soft notice; don't spam if user intentionally paused via OS briefly.
        setTimeout(() => {
          if (audio.paused && wantPlaying && !userPaused && airpodsWasPlaying) {
            toast(t('airpodsPaused'));
            airpodsWasPlaying = false;
          }
        }, 700);
      }
    });
  }

  function reorderQueue(fromIndex, toIndex) {
    if (!player.queue.length) player.queue = visibleIds.slice();
    const q = player.queue.slice();
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= q.length || toIndex >= q.length) return;
    if (fromIndex === toIndex) return;
    const [item] = q.splice(fromIndex, 1);
    q.splice(toIndex, 0, item);
    player.queue = q;
    if (player.currentId) {
      const idx = q.indexOf(player.currentId);
      player.index = idx >= 0 ? idx : player.index;
    }
    renderQueue();
  }

  function moveQueueItem(id, dir) {
    if (!player.queue.length) player.queue = visibleIds.slice();
    const i = player.queue.indexOf(id);
    if (i < 0) return;
    reorderQueue(i, i + dir);
  }

  function bindQueueReorder() {
    const list = $('queueList');
    if (!list || list.dataset.reorderBound === '1') return;
    list.dataset.reorderBound = '1';

    list.addEventListener('click', (e) => {
      const up = e.target.closest('[data-qmove]');
      if (!up) return;
      e.preventDefault();
      e.stopPropagation();
      const id = up.dataset.qid;
      const dir = Number(up.dataset.qmove);
      moveQueueItem(id, dir);
    });

    let dragId = null;
    let dragEl = null;

    list.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('[data-qhandle]');
      if (!handle) return;
      const row = handle.closest('[data-qrow]');
      if (!row) return;
      e.preventDefault();
      dragId = row.dataset.qid;
      dragEl = row;
      row.classList.add('dragging');
      handle.setPointerCapture?.(e.pointerId);
    });

    list.addEventListener('pointermove', (e) => {
      if (!dragId || !dragEl) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const over = el && el.closest('[data-qrow]');
      if (!over || over === dragEl) return;
      const rows = [...list.querySelectorAll('[data-qrow]')];
      const from = rows.indexOf(dragEl);
      const to = rows.indexOf(over);
      if (from < 0 || to < 0) return;
      if (from < to) over.after(dragEl);
      else over.before(dragEl);
    });

    const endDrag = () => {
      if (!dragId || !dragEl) return;
      dragEl.classList.remove('dragging');
      const rows = [...list.querySelectorAll('[data-qrow]')];
      const ids = rows.map((r) => r.dataset.qid).filter(Boolean);
      if (ids.length) {
        player.queue = ids;
        if (player.currentId) {
          const idx = ids.indexOf(player.currentId);
          if (idx >= 0) player.index = idx;
        }
      }
      dragId = null;
      dragEl = null;
      renderQueue();
    };
    list.addEventListener('pointerup', endDrag);
    list.addEventListener('pointercancel', endDrag);
  }


  function skipBy(seconds) {
    if (!isFinite(audio.duration)) {
      audio.currentTime = Math.max(0, (audio.currentTime || 0) + seconds);
    } else {
      audio.currentTime = Math.max(0, Math.min(audio.duration, (audio.currentTime || 0) + seconds));
    }
    updateProgress();
  }

  function prepareLyricsPanel() {
    const m = metaById(player.currentId);
    const input = $('lyricsInput');
    if (input) input.value = (m && m.lyrics) || '';
  }

  function prepareEditPanel() {
    const m = metaById(player.currentId);
    if (!m) return;
    if ($('editTitle')) $('editTitle').value = m.title || '';
    if ($('editArtist')) $('editArtist').value = m.artist || '';
    if ($('editAlbum')) $('editAlbum').value = m.album || '';
  }

  async function saveLyrics() {
    const m = metaById(player.currentId);
    if (!m) return;
    m.lyrics = ($('lyricsInput')?.value || '').trim();
    await dbPut('meta', m);
    toast(t('lyricsSaved'));
    closePanel('lyrics');
  }

  async function saveTrackEdit() {
    const m = metaById(player.currentId);
    if (!m) return;
    m.title = ($('editTitle')?.value || '').trim() || m.fileName;
    m.artist = ($('editArtist')?.value || '').trim();
    m.album = ($('editAlbum')?.value || '').trim();
    await dbPut('meta', m);
    renderList();
    refreshNowPlaying();
    toast(t('trackUpdated'));
    closePanel('edit');
  }

  async function shareCurrentTrack() {
    const m = metaById(player.currentId);
    if (!m) return;
    try {
      const rec = await dbGet('blobs', m.id);
      if (!rec || !rec.file) throw new Error('missing');
      const file = rec.file instanceof File
        ? rec.file
        : new File([rec.file], m.fileName || `${m.title}.mp3`, { type: rec.file.type || 'audio/mpeg' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: m.title, text: m.artist || APP_NAME });
        toast(t('shareOk'));
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: m.title, text: `${m.title}${m.artist ? ' — ' + m.artist : ''}` });
        toast(t('shareOk'));
        return;
      }
      const url = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast(t('shareFail'));
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      toast(t('shareFail'));
    }
  }

  function renderMoodUI() {
    document.querySelectorAll('#moodRow .mood-chip').forEach((btn) => {
      btn.classList.toggle('on', btn.dataset.mood === (settings.mood || 'auto'));
    });
  }

  function setMood(mood) {
    settings.mood = mood || 'auto';
    persistSettings();
    renderMoodUI();
    refreshNowPlaying();
  }

  function cycleSleep() {
    sleepIndex = (sleepIndex + 1) % SLEEP_OPTIONS.length;
    clearTimeout(sleepTimer);
    clearInterval(sleepTick);
    const minutes = SLEEP_OPTIONS[sleepIndex];
    if (!minutes) {
      sleepEnd = 0;
      $('sleepLabel').textContent = t('sleep');
      toast(t('sleepOff'));
      return;
    }
    sleepEnd = Date.now() + minutes * 60000;
    sleepTimer = setTimeout(() => {
      audio.pause();
      sleepIndex = 0;
      sleepEnd = 0;
      clearInterval(sleepTick);
      $('sleepLabel').textContent = t('sleep');
      toast(t('sleepStopped'));
    }, minutes * 60000);
    sleepTick = setInterval(updateSleepLabel, 5000);
    updateSleepLabel();
    toast(t('sleepSet', { n: minutes.toLocaleString(localeTag()) }));
  }

  function updateSleepLabel() {
    if (!sleepEnd) return;
    const mins = Math.max(1, Math.ceil((sleepEnd - Date.now()) / 60000));
    $('sleepLabel').textContent = t('sleepMins', { n: mins.toLocaleString(localeTag()) });
  }

  function cycleSpeed() {
    const i = SPEEDS.indexOf(settings.speed);
    settings.speed = SPEEDS[(i + 1) % SPEEDS.length];
    persistSettings();
    applySettingsUI();
    toast(t('speedSet', { n: settings.speed }));
  }

  function cycleViz() {
    const i = VIZ_MODES.indexOf(settings.vizMode);
    settings.vizMode = VIZ_MODES[(i + 1) % VIZ_MODES.length];
    persistSettings();
    const labels = { bars: t('vizBars'), wave: t('vizWave'), radial: t('vizRadial') };
    toast(t('vizSet', { n: labels[settings.vizMode] }));
    startViz();
  }

  function bindEvents() {
    const fileInput = $('fileInput');
    const openPicker = () => {
      closePanel('add');
      fileInput.click();
    };
    $('importBtn').addEventListener('click', openAddMenu);
    $('importBtn2').addEventListener('click', openAddMenu);
    $('addFromFiles')?.addEventListener('click', openPicker);
    $('addFromWeb')?.addEventListener('click', () => {
      closePanel('add');
      openPanel('web');
    });
    $('addFromTelegram')?.addEventListener('click', () => {
      openTelegramForImport();
    });
    $('webSearchForm')?.addEventListener('submit', runWebSearch);
    $('webResults')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-save-web]');
      if (!btn) return;
      const idx = Number(btn.dataset.saveWeb);
      const items = $('webResults')._items || [];
      saveWebTrack(items[idx], btn);
    });
    fileInput.addEventListener('change', () => {
      const files = [...fileInput.files];
      fileInput.value = '';
      importFiles(files);
    });

    $('search').addEventListener('input', renderList);

    document.querySelectorAll('.chip[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        settings.filter = btn.dataset.filter;
        persistSettings();
        applySettingsUI();
        renderList();
      });
    });

    $('sortBtn').addEventListener('click', () => {
      const i = SORT_ORDER.indexOf(settings.sort);
      settings.sort = SORT_ORDER[(i + 1) % SORT_ORDER.length];
      persistSettings();
      applySettingsUI();
      renderList();
    });

    $('viewBtn').addEventListener('click', () => {
      settings.view = settings.view === 'grid' ? 'list' : 'grid';
      persistSettings();
      applySettingsUI();
      renderList();
      toast(settings.view === 'grid' ? t('viewGrid') : t('viewList'));
    });

    $('playAll').addEventListener('click', () => {
      if (!visibleIds.length) return;
      mixModeActive = false;
      stopMixSecondary();
      const start = settings.shuffle
        ? visibleIds[Math.floor(Math.random() * visibleIds.length)]
        : visibleIds[0];
      playTrack(start, visibleIds);
      openSheet();
    });

    $('btnEqOpen').addEventListener('click', () => openPanel('eq'));
    $('btnEq').addEventListener('click', () => openPanel('eq'));
    const openMix = () => openPanel('mix');
    $('btnMixOpen')?.addEventListener('click', openMix);
    $('btnMixOpenTop')?.addEventListener('click', openMix);
    $('mixFadeRange')?.addEventListener('input', () => {
      mixDraft.fadeSec = Number($('mixFadeRange').value) || 6;
      const val = $('mixFadeVal');
      if (val) val.textContent = `${mixFadeSeconds()}s`;
    });
    $('mixNameInput')?.addEventListener('input', () => {
      mixDraft.name = $('mixNameInput').value || '';
    });
    $('mixSearch')?.addEventListener('input', () => renderMixPickList());
    $('mixPickList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mix-toggle]');
      if (!btn) return;
      toggleMixTrack(btn.dataset.mixToggle);
    });
    $('mixTrackList')?.addEventListener('click', (e) => {
      const up = e.target.closest('[data-mix-up]');
      if (up) { moveMixTrack(up.dataset.mixUp, -1); return; }
      const down = e.target.closest('[data-mix-down]');
      if (down) { moveMixTrack(down.dataset.mixDown, 1); return; }
      const rem = e.target.closest('[data-mix-remove]');
      if (rem) { toggleMixTrack(rem.dataset.mixRemove); }
    });
    $('mixAddAllBtn')?.addEventListener('click', () => {
      addIdsToMix(sortedLibrary().map((m) => m.id));
    });
    $('mixAddQueueBtn')?.addEventListener('click', () => {
      const ids = (player.queue && player.queue.length)
        ? player.queue
        : visibleIds;
      addIdsToMix(ids);
    });
    $('mixAddFavBtn')?.addEventListener('click', () => {
      addIdsToMix(library.filter((m) => m.favorite).map((m) => m.id));
    });
    $('mixPlayBtn')?.addEventListener('click', () => playCurrentMixDraft());
    $('mixSaveBtn')?.addEventListener('click', () => saveCurrentMix());
    $('mixClearBtn')?.addEventListener('click', () => clearMixDraft());
    $('mixSavedList')?.addEventListener('click', (e) => {
      const play = e.target.closest('[data-mix-play-saved]');
      if (play) { playSavedMix(play.dataset.mixPlaySaved); return; }
      const load = e.target.closest('[data-mix-load]');
      if (load) { loadMixIntoDraft(load.dataset.mixLoad); return; }
      const del = e.target.closest('[data-mix-del]');
      if (del) { deleteMix(del.dataset.mixDel); }
    });
    $('btnQueue').addEventListener('click', () => openPanel('queue'));
    $('miniQueue').addEventListener('click', (e) => {
      e.stopPropagation();
      openPanel('queue');
    });

    document.querySelectorAll('[data-close]').forEach((el) => {
      el.addEventListener('click', () => closePanel(el.dataset.close));
    });

    $('eqPresets').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-eq]');
      if (!btn) return;
      settings.eq = btn.dataset.eq;
      persistSettings();
      applySettingsUI();
      ensureAudioGraph();
      toast(t('eqSet', { n: eqLabel(settings.eq) }));
    });

    $('crossfadeSwitch').addEventListener('click', () => {
      settings.crossfade = !settings.crossfade;
      persistSettings();
      renderEqUI();
      toast(settings.crossfade ? t('crossfadeOn') : t('crossfadeOff'));
    });

    $('spinSwitch').addEventListener('click', () => {
      settings.spin = !settings.spin;
      persistSettings();
      applySettingsUI();
    });

    $('queueList').addEventListener('click', (e) => {
      if (e.target.closest('[data-qmove],[data-qhandle]')) return;
      const btn = e.target.closest('button.queue-item[data-qid]');
      if (!btn) return;
      playTrack(btn.dataset.qid, player.queue.length ? player.queue : visibleIds);
      closePanel('queue');
      openSheet();
    });

    $('list').addEventListener('click', (e) => {
      const row = e.target.closest('.row');
      if (!row) return;
      const id = row.dataset.id;
      const btn = e.target.closest('button[data-act]');
      if (btn) {
        e.stopPropagation();
        if (btn.dataset.act === 'fav') toggleFavorite(id);
        else if (btn.dataset.act === 'remix') toggleRemix(id);
        else if (btn.dataset.act === 'pladd') openPlaylistPicker(id);
        else deleteTrack(id);
        return;
      }
      mixModeActive = false;
      stopMixSecondary();
      playTrack(id, visibleIds);
    });

    const mini = $('mini');
    mini.addEventListener('click', openSheet);
    mini.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openSheet();
    });
    $('miniPlay').addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay();
    });

    const closeBtn = $('closeSheet');
    closeBtn.addEventListener('click', closeSheet);
    closeBtn.addEventListener('pointerup', (e) => {
      // Close on pointerup so iOS doesn't synthesize a click onto the mini player.
      if (e.pointerType === 'touch' || e.pointerType === 'pen') closeSheet(e);
    });
    $('btnPlay').addEventListener('click', togglePlay);
    $('btnPrev').addEventListener('click', playPrev);
    $('btnNext').addEventListener('click', () => playNext(false));
    $('btnBack15')?.addEventListener('click', () => skipBy(-15));
    $('btnFwd15')?.addEventListener('click', () => skipBy(15));
    $('miniNext')?.addEventListener('click', (e) => { e.stopPropagation(); playNext(false); });
    $('vizHit').addEventListener('click', cycleViz);
    $('shufflePlay')?.addEventListener('click', () => {
      if (!visibleIds.length) return;
      mixModeActive = false;
      stopMixSecondary();
      settings.shuffle = true;
      persistSettings();
      applySettingsUI();
      const start = visibleIds[Math.floor(Math.random() * visibleIds.length)];
      playTrack(start, visibleIds);
      openSheet();
    });
    $('btnMute')?.addEventListener('click', () => {
      settings.muted = !settings.muted;
      persistSettings();
      applyUserVolume();
    });
    const vol = $('volume');
    vol?.addEventListener('input', () => {
      vol.dataset.dragging = '1';
      settings.volume = Number(vol.value);
      settings.muted = settings.volume <= 0.001;
      vol.style.setProperty('--p', `${settings.volume * 100}%`);
      applyUserVolume();
    });
    vol?.addEventListener('change', () => {
      delete vol.dataset.dragging;
      persistSettings();
      applyUserVolume();
    });
    $('btnLyrics')?.addEventListener('click', () => { if (player.currentId) openPanel('lyrics'); });
    $('lyricsSave')?.addEventListener('click', () => saveLyrics());
    $('btnEdit')?.addEventListener('click', () => { if (player.currentId) openPanel('edit'); });
    $('editSave')?.addEventListener('click', () => saveTrackEdit());
    $('btnShare')?.addEventListener('click', () => shareCurrentTrack());
    $('moodRow')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mood]');
      if (!btn) return;
      setMood(btn.dataset.mood);
    });
    // Double-tap cover to favorite
    let coverTap = 0;
    $('npCover')?.addEventListener('click', () => {
      const now = Date.now();
      if (now - coverTap < 320 && player.currentId) toggleFavorite(player.currentId);
      coverTap = now;
    });

    $('btnShuffle').addEventListener('click', () => {
      settings.shuffle = !settings.shuffle;
      player.history = [];
      persistSettings();
      applySettingsUI();
      toast(settings.shuffle ? t('shuffleOn') : t('shuffleOff'));
    });

    $('btnRepeat').addEventListener('click', () => {
      settings.repeat = REPEAT_ORDER[(REPEAT_ORDER.indexOf(settings.repeat) + 1) % REPEAT_ORDER.length];
      persistSettings();
      applySettingsUI();
      const labels = { off: t('repeatOff'), all: t('repeatAll'), one: t('repeatOne') };
      toast(labels[settings.repeat]);
    });

    $('btnFav').addEventListener('click', () => {
      if (player.currentId) toggleFavorite(player.currentId);
    });
    $('btnRemix').addEventListener('click', () => {
      if (player.currentId) toggleRemix(player.currentId);
    });
    $('btnAddPlaylist')?.addEventListener('click', () => {
      if (player.currentId) openPlaylistPicker(player.currentId);
    });
    $('btnPlaylistsOpen')?.addEventListener('click', () => openPanel('playlists'));
    $('playlistCreateForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = $('playlistNameInput');
      const pl = await createPlaylist(input?.value || '');
      if (pl && input) input.value = '';
      renderPlaylistManager();
      applySettingsUI();
    });
    $('playlistManagerList')?.addEventListener('click', async (e) => {
      const openBtn = e.target.closest('[data-open-pl]');
      if (openBtn) {
        settings.filter = `pl:${openBtn.dataset.openPl}`;
        persistSettings();
        closePanel('playlists');
        applySettingsUI();
        renderList();
        return;
      }
      const ren = e.target.closest('[data-rename-pl]');
      if (ren) { await renamePlaylist(ren.dataset.renamePl); return; }
      const del = e.target.closest('[data-del-pl]');
      if (del) { await deletePlaylist(del.dataset.delPl); renderPlaylistManager(); }
    });
    $('pickPlaylistList')?.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-pick-pl]');
      if (!btn || !playlistPickTrackId) return;
      await addTrackToPlaylist(btn.dataset.pickPl, playlistPickTrackId);
      playlistPickTrackId = null;
      closePanel('pickpl');
    });
    $('pickCreatePlaylist')?.addEventListener('click', async () => {
      const name = prompt(t('playlistName'));
      const pl = await createPlaylist(name || '');
      if (pl && playlistPickTrackId) {
        await addTrackToPlaylist(pl.id, playlistPickTrackId);
        playlistPickTrackId = null;
        closePanel('pickpl');
      } else if (pl) {
        renderPickPlaylist();
      }
    });
    $('btnSpeed').addEventListener('click', cycleSpeed);
    $('btnSleep').addEventListener('click', cycleSleep);

    const seek = $('seek');
    seek.addEventListener('input', () => {
      seek.dataset.dragging = '1';
      seek.style.setProperty('--p', `${(seek.value / (seek.max || 1)) * 100}%`);
      $('tCur').textContent = fmt(Number(seek.value));
    });
    seek.addEventListener('change', () => {
      audio.currentTime = Number(seek.value);
      delete seek.dataset.dragging;
      updateProgress();
    });

    audio.addEventListener('play', () => {
      if (actx && actx.state !== 'running') actx.resume().catch(() => {});
      updatePlayUI();
      startViz();
    });
    audio.addEventListener('pause', () => {
      updatePlayUI();
      startViz();
    });
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', () => {
      const m = metaById(player.currentId);
      if (m && !m.duration && isFinite(audio.duration)) {
        m.duration = audio.duration;
        dbPut('meta', m).catch(() => {});
        renderList();
      }
      updateProgress();
    });
    audio.addEventListener('ended', () => {
      if ((settings.crossfade || mixModeActive) && (fading || mixBlending)) return;
      playNext(true);
    });
    audio.addEventListener('error', () => {
      if (!audio.getAttribute('src') || isSilentSrc()) return;
      toast(t('unsupported'));
    });

    let touchStartY = null;
    const sheet = $('sheet');
    const handle = sheet.querySelector('.sheet-handle');
    handle?.addEventListener('click', closeSheet);
    sheet.addEventListener('touchstart', (e) => {
      touchStartY = e.target.closest('input,button,.viz-hit') ? null : e.touches[0].clientY;
    }, { passive: true });
    sheet.addEventListener('touchend', (e) => {
      if (touchStartY !== null && e.changedTouches[0].clientY - touchStartY > 90) closeSheet(e);
      touchStartY = null;
    }, { passive: true });

    window.addEventListener('resize', () => {
      if ($('sheet').classList.contains('open')) resizeViz();
    });

    document.addEventListener('click', unlockAudio, { capture: true, once: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePanel('queue');
        closePanel('eq');
        closePanel('add');
        closePanel('web');
        closePanel('playlists');
        closePanel('pickpl');
        closePanel('lyrics');
        closePanel('edit');
        closePanel('mix');
        closeSheet();
      }
      if (e.code === 'Space' && !e.target.closest('input, textarea, button')) {
        e.preventDefault();
        togglePlay();
      }
    });
    const keepPlayingInBackground = () => {
      // Keep Now Playing + audio alive when the screen locks / app minimizes.
      if (wantPlaying && !userPaused && audio.src && !isSilentSrc()) {
        const p = audio.play();
        if (p && p.catch) p.catch(() => {});
      }
      if (actx && actx.state === 'suspended' && !NATIVE_AUDIO_ONLY) {
        actx.resume().catch(() => {});
      }
      const m = metaById(player.currentId);
      if (m) updateMediaSessionMeta(m);
      syncPositionState();
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = (!audio.paused) ? 'playing' : 'paused';
      }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) keepPlayingInBackground();
      else {
        if (actx && actx.state === 'suspended' && !audio.paused) actx.resume().catch(() => {});
        keepPlayingInBackground();
        handleTelegramReturn();
      }
    });
    window.addEventListener('pagehide', keepPlayingInBackground);
    window.addEventListener('pageshow', () => {
      keepPlayingInBackground();
      handleTelegramReturn();
    });
    window.addEventListener('focus', () => {
      keepPlayingInBackground();
      handleTelegramReturn();
    });
    window.addEventListener('freeze', keepPlayingInBackground);
    document.addEventListener('resume', keepPlayingInBackground);
    document.addEventListener('dragover', (e) => e.preventDefault());
    document.addEventListener('drop', (e) => {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files.length) importFiles(e.dataTransfer.files);
    });
  }

  async function restoreSession() {
    const id = settings.lastId;
    if (!id || !metaById(id)) return;
    let rec = null;
    try {
      rec = await dbGet('blobs', id);
    } catch {}
    if (!rec || player.currentId) return;
    const resumeAt = settings.lastTime;
    player.queue = sortedLibrary().map((m) => m.id);
    player.index = player.queue.indexOf(id);
    player.currentId = id;
    audio.addEventListener('loadedmetadata', () => {
      if (resumeAt > 0 && isFinite(audio.duration)) {
        audio.currentTime = Math.min(resumeAt, audio.duration);
      }
    }, { once: true });
    loadRecord(rec);
    setVolume(userVolumeTarget());
    refreshNowPlaying();
  }

  function registerServiceWorker() {
    const secure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if ('serviceWorker' in navigator && secure) {
      navigator.serviceWorker.register('sw.js').catch((err) => console.warn('sw failed', err));
    }
  }

  async function init() {
    document.querySelectorAll('svg[data-icon]').forEach((svg) => setIcon(svg, svg.dataset.icon));
    applyStaticI18n();
    applySettingsUI();
    applyUserVolume();
    setupMediaSession();
    setupAirPodsRouteWatch();
    bindEvents();
    setupFullscreenInstall();
    $('langBtn')?.addEventListener('click', () => setLang(lang === 'fa' ? 'en' : 'fa'));
    try {
      library = ((await dbAll('meta')) || []).map((m) => ({
        ...m,
        favorite: !!m.favorite,
        remix: !!m.remix,
        playCount: m.playCount || 0,
        lastPlayed: m.lastPlayed || 0,
      }));
      playlists = ((await dbAll('playlists')) || []).map((p) => ({
        ...p,
        trackIds: Array.isArray(p.trackIds) ? p.trackIds : [],
      }));
      mixes = await loadAllMixes();
      if (!(['all', 'fav', 'remix', 'recent'].includes(settings.filter) || String(settings.filter).startsWith('pl:'))) {
        settings.filter = 'all';
      }
      if (String(settings.filter).startsWith('pl:') && !playlistById(settings.filter.slice(3))) {
        settings.filter = 'all';
      }
      if (!SORT_ORDER.includes(settings.sort)) settings.sort = 'name';
      if (!EQ_PRESETS[settings.eq]) settings.eq = 'flat';
      persistSettings();
    } catch (err) {
      console.error(err);
      toast(t('storageFail'));
    }
    renderAll();
    restoreSession();
    registerServiceWorker();
  }

  init();
})();
