const songs = [
  {
    title: "ও হরি তুমি শান্তি মাতার প্রিয় ...",
    artist: "তাল- ভাটিয়ালী",
    lyrics:<b> `ও হরি তুমি শান্তি মাতার প্রিয়, তোমায় ডাকি হরি বলে,
তুমি আমার পানে চাইও।
করি এই আশীর্বাদ ও হরিচাঁদ গো,
হরি তুমি ওড়াকাঁন্দি রইও।।

১। হরি চাঁদরে, তোমার মত দয়াল প্রভু এই ত্রিভূবনে নাই,
তোমায় যেন, এসে পুনঃ জন্মে হরি ওড়াকান্দি পাই।
হরি তোমার কাছে কিছু না চাই গো,
তুমি গুরুচাঁদের কাছে কইও।।

২। আর কোন দিন তুমি আমায় দিওনা ফাঁকি,
বত্রিশ বিংশতি চিহ্ন হরি তোমারে দেখি।
হরি তুমি আমার প্রিয় পাখি গো,
আমার এই পিঞ্জরে থাকিও।।

৩। আমার এই প্রতিজ্ঞা প্রভু জানাই তোমারে,
ওড়াকাঁন্দি কবে এসে তোমায় দেখিব ফিরে।
হরি ডাকি তোমায় পিছনে পরে গো,
হরি তুমি ডাক শুনে ফিরিও।।

৪। উপেন বলে শোন অভাগা, ওড়াকাঁন্দি গোলোক ধাম,
গুরুতত্ত্ব জানলে পাবি নিগমে নিষ্কাম।
হবে গুরু ব্রহ্ম সাধন সকাম গো,
তুমি গুরু প্রেম নিগমে দিও।।`</b>
  },
  {
    title: "পাগল বান্ধব আমার দরদী ছিল ...",
    artist: "তাল- ভাটিয়ালী",
    lyrics: `পাগল বাঁধব আমার দরদী ছিল,
আমি তারে একদিন বাসি নাই ভাল।
সে কি এই মানুষে, রুল মিশে গো,
ও তারে দেখ সখি সে কি হল।।

১। সখিরে, এই পাগলের শিরোমণি আমার হরিচাঁদ গোসাই,
যার তনু মাথা নব রসে যেন পুরুষ রূপসী রাই।
তারে গড়ল বিধি কি দিয়ে ভাই গো,
ও রূপের চাঁদ নাকি সেই গৌর এল।।

২। এই বিদেশে আর কোন দিন, আমি রবনা একা,
ফিরে বাঁধব তুমি যদি আমায় না দিবে দেখা।
তোমায় কি পাব আছে লেখা গো,
ও বিধির বিধানে কি তাই লিখিল।।

৩। এই পাগল বন্ধু আমার হৃদয়ের পাখি,
তোরা বলিস হরিচাঁদের কাছে আমার পাগল রয় না কি।
সেই পাগল আমার বাঁধব সখি গো,
ফিরে আমায় না সে দেখা দিল।।

৪। পাগল উপেন বলে প্রেম পিরীতির বানে,
এই অভাগার ডুবল তরী, তত্ত্ব নিগম না জেনে।
আমার জ্বলছে আগুন পাগল বিনে গো,
ও তার বিরহে মোরে দংশিল।।`
  },
  {
    title: "যার লাগিয়া পরান কাঁদে রে...",
    artist: "তাল- ভাটিয়ালী",
    lyrics: `যার লাগিয়া পরান কাঁদে রে, সে আসবে কি আর ফিরে।
ও তার বিচ্ছেদ অনল, হইয়ে প্রবল গো,
সখি আমি ভাসি আঁখি নীরে।।

১। সখিরে, কোথা হতে এসে আমার হরে নিল মন,
আর কতকাল আশার আশে আমি রাখিব জীবন।
আমার গৃহ কর্মে লাগেনা মন গো,
সখি আমার পরান বিদরে।।ূ

২। তার ভালবাসায় ভুলে আমি হারালাম সকল,
এখন সে বিহনে হৃদয় মাঝে আমার জ্বলিছে অনল।
আমার ধিক ধিক করে জ্বলিছে কেবল গো,
সখি নিভেনা তা নীরে।।

৩। তার দর্শনে মন প্রাণ আমার করে উচাটন,
ফিরাইয়েনা আনতে পারি তারে দিয়েছি যে মন।
আমি মরমে হতেছি দাহন গো,
ও সখি সে কি তা বুঝে নারে।।

৪। কেউ যদি সই দেখিস তাঁরে বলিস বারে বার,
শেষের দেখা দেখে যেন যায় এসে একবার।
সখি এই কথা কেউ ভুলিস না আর গো,
সখি আমার মাথার কীরে।।

৫। পাগল বিচরণ কয় ভালবাসা আগুনের খেলা,
পুড়তে হবে জনম ভরে এই প্রেমের জ্বালা।
ও সখি এসে জ্বালা বিষম জ্বালা গো,
ও সখি তোরা তাহা জানবি কিরে।।`
  }
  // একইভাবে বাকি গানগুলো নিচে যোগ করবে...
];

const songGrid = document.getElementById("songGrid");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("lyricsModal");
const modalTitle = document.getElementById("modalTitle");
const modalArtist = document.getElementById("modalArtist");
const modalLyrics = document.getElementById("modalLyrics");
const closeModal = document.getElementById("closeModal");

// ইংরেজি সংখ্যাকে বাংলা সংখ্যায় রূপান্তর করার জন্য
function toBanglaNumber(num) {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (digit) => banglaDigits[digit]);
}

function renderSongs(list) {
  songGrid.innerHTML = "";
  list.forEach((song, index) => {
    const card = document.createElement("div");
    card.className = "song-card";
    card.innerHTML = `
      <div>
        <div class="folder-icon">${toBanglaNumber(index + 1)}</div>
        <h3>${song.title}</h3>
        <p class="artist">${song.artist}</p>
      </div>
      <button class="open-btn" type="button">লিরিক্স দেখুন</button>
    `;
    card.addEventListener("click", () => openLyrics(song));
    songGrid.appendChild(card);
  });
}

function openLyrics(song) {
  modalTitle.textContent = song.title;
  modalArtist.textContent = song.artist;
  modalLyrics.textContent = song.lyrics;
  modal.classList.add("show");
}

closeModal.addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

searchInput.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const filtered = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.lyrics.toLowerCase().includes(q)
  );
  renderSongs(filtered);
});

renderSongs(songs);