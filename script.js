const moodSuggestions = {
  happy: {
    songs: [
      { title: "Happy - Pharrell Williams", link: "https://www.youtube.com/embed/ZbZSe6N_BXs" },
      { title: "Uptown Funk - Bruno Mars", link: "https://www.youtube.com/embed/OPf0YbXqDm0" },
      { title: "Good Life - OneRepublic", link: "https://www.youtube.com/embed/jZhQOvvV45w" }
    ],
    activities: ["Dance party 💃", "Hang out with friends 👫", "Do something creative 🎨"]
  },
  sad: {
    songs: [
      { title: "Someone Like You - Adele", link: "https://www.youtube.com/embed/hLQl3WQQoQ0" },
      { title: "Fix You - Coldplay", link: "https://www.youtube.com/embed/k4V3Mo61fJM" },
      { title: "Let Her Go - Passenger", link: "https://www.youtube.com/embed/RBumgq5yVrA" }
    ],
    activities: ["Write in a journal 📓", "Watch uplifting videos 🎬", "Call a close friend 📞"]
  },
  stressed: {
    songs: [
      { title: "Weightless - Marconi Union", link: "https://www.youtube.com/embed/UfcAVejslrU" },
      { title: "Clair de Lune - Debussy", link: "https://www.youtube.com/embed/CvFH_6DNRCY" },
      { title: "Relaxing Meditation Music", link: "https://www.youtube.com/embed/2OEL4P1Rz04" }
    ],
    activities: ["Try meditation 🧘", "Go for a short walk 🚶", "Practice deep breathing 🌬️"]
  },
  bored: {
    songs: [
      { title: "Shape of You - Ed Sheeran", link: "https://www.youtube.com/embed/JGwWNGJdvx8" },
      { title: "Can’t Stop the Feeling - Justin Timberlake", link: "https://www.youtube.com/embed/ru0K8uYEZWw" },
      { title: "Blinding Lights - The Weeknd", link: "https://www.youtube.com/embed/4NRXx6U8ABQ" }
    ],
    activities: ["Learn a new skill 📚", "Play a fun game 🎮", "Try cooking something new 🍳"]
  },
  relaxed: {
    songs: [
      { title: "Lo-fi Beats", link: "https://www.youtube.com/embed/jfKfPfyJRdk" },
      { title: "Perfect - Ed Sheeran", link: "https://www.youtube.com/embed/2Vv-BfVoq4g" },
      { title: "Acoustic Chill", link: "https://www.youtube.com/embed/gnZImHvA0ME" }
    ],
    activities: ["Read a book 📖", "Enjoy a cup of tea ☕", "Listen to nature sounds 🌊"]
  }
};

function chooseMood(mood) {
  const suggestions = moodSuggestions[mood];

  // Change background
  document.body.className = "";
  document.body.classList.add(mood);

  document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`.mood-btn[onclick="chooseMood('${mood}')"]`).classList.add('active');

  // Show suggestions
  let songList = "<ul>";
  suggestions.songs.forEach(song => {
    // songList += `<li><a href="#" onclick="playSong('${song.link}')">🎵 ${song.title}</a></li>`;
    songList += `<li><button onclick="playSong('${song.link}')" class="song-btn">🎵 ${song.title}</button></li>`;

  });
  songList += "</ul>";

  let activityList = "<ul>";
  suggestions.activities.forEach(activity => {
    activityList += `<li>${activity}</li>`;
  });
  activityList += "</ul>";

  document.getElementById("suggestions").innerHTML = `
    <h3>You are feeling <b>${mood}</b></h3>
    <p><b>🎵 Music Suggestions:</b> ${songList}</p>
    <p><b>🎯 Activity Suggestions:</b> ${activityList}</p>
  `;
}

function playSong(videoLink) {
  const player = document.getElementById("youtubePlayer");
  player.innerHTML = `
    <iframe width="560" height="315"
      src="${videoLink}?autoplay=1&mute=1"
      title="YouTube video player"
      frameborder="0"
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen>
    </iframe>
  `;
  document.getElementById("player-container").style.display = "block";
}
