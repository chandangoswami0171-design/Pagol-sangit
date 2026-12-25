const songs = [
  {
    title: "১. ওরে মন হরি বল",
    artist: "গীতিকার: শ্রীমৎ কেশব পাগল",
    lyrics: "ওরে মন হরি বল হরি বল রে,\nসংসার মাঝে ভজো হরিপদ রে..."
  },
  {
    title: "২. চাঁদের আলোয় ভুবন হাসে",
    artist: "গীতিকার: শ্রীমৎ কেশব পাগল",
    lyrics: "এখানে দ্বিতীয় গানের লিরিক্স বসাও..."
  },
  {
    title: "৩. পাগল মনের গান",
    artist: "গীতিকার: শ্রীমৎ কেশব পাগল",
    lyrics: "এখানে তৃতীয় গানের লিরিক্স বসাও..."
  }
];

const songGrid = document.getElementById("songGrid");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("lyricsModal");
const modalTitle = document.getElementById("modalTitle");
const modalArtist = document.getElementById("modalArtist");
const modalLyrics = document.getElementById("modalLyrics");
const closeModal = document.getElementById("closeModal");

function renderSongs(list) {
  songGrid.innerHTML = "";
  list.forEach((song) => {
    const card = document.createElement("div");
    card.className = "song-card";
    card.innerHTML = `
      <div>
        <div class="folder-icon"></div>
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