interface MusicItem {
  name: string;
  artist: string;
  img: string;
  src: string;
}

declare global {
  interface Window {
    allMusic: MusicItem[];
  }
}



export function initializePlayer() {
  console.log('window.allMusic', window.allMusic);
  const wrapper = document.querySelector(".player-section");
  if (!wrapper) return;

  const musicImage = wrapper.querySelector(".img-area img");
  const musicName = wrapper.querySelector(".song-details .name");
  const musicArtist = wrapper.querySelector(".song-details .artist");
  const mainAudio = wrapper.querySelector("#main-audio") as HTMLAudioElement;
  const playPauseButton = wrapper.querySelector(".play-pause");
  const previousButton = wrapper.querySelector("#prev");
  const nextButton = wrapper.querySelector("#next");
  const progressArea = wrapper.querySelector(".progress-area");
  const progressBar = wrapper.querySelector(".progress-bar");
  const musicList = wrapper.querySelector(".music-list");
  const showMoreButton = wrapper.querySelector("#more-music");
  const hideMusicButton = musicList?.querySelector("#close");

  let musicIndex = 1;
  const demoBlock = "demo_block-icon";
  const srcPlay = "svg/play-button.svg";
  const srcPause = "svg/pause.svg";

  function loadMusic(indexNumb: number) {
    if (!window.allMusic) return;
    musicName!.innerText = window.allMusic[indexNumb - 1].name;
    musicArtist!.innerText = window.allMusic[indexNumb - 1].artist;
    musicImage!.src = `img/${window.allMusic[indexNumb - 1].img}.jpg`;
    mainAudio!.src = `audio/${window.allMusic[indexNumb - 1].src}.mp3`;
  }

  function playMusic() {
    wrapper.classList.add("paused");
    playPauseButton!.innerHTML = `<img class=${demoBlock} src=${srcPause}>`;
    mainAudio!.play();
  }

  function pauseMusic() {
    wrapper.classList.remove("paused");
    playPauseButton!.innerHTML = `<img class=${demoBlock} src=${srcPlay}>`;
    mainAudio!.pause();
  }

  function previousMusic() {
    musicIndex--;
    musicIndex < 1 ? (musicIndex = window.allMusic.length) : (musicIndex = musicIndex);
    loadMusic(musicIndex);
    playMusic();
    playingNow();
  }

  function nextMusic() {
    musicIndex++;
    musicIndex > window.allMusic.length ? (musicIndex = 1) : (musicIndex = musicIndex);
    loadMusic(musicIndex);
    playMusic();
    playingNow();
  }

  // Event Listeners
  window.addEventListener("load", () => {
    loadMusic(musicIndex);
    playingNow();
  });

  playPauseButton?.addEventListener("click", () => {
    const isMusicPause = wrapper.classList.contains("paused");
    isMusicPause ? pauseMusic() : playMusic();
    playingNow();
  });

  previousButton?.addEventListener("click", () => {
    previousMusic();
  });

  nextButton?.addEventListener("click", () => {
    nextMusic();
  });

  mainAudio?.addEventListener("timeupdate", (e) => {
    const currentTime = (e.target as HTMLAudioElement).currentTime;
    const duration = (e.target as HTMLAudioElement).duration;
    let progressWidth = (currentTime / duration) * 100;
    progressBar!.style.width = `${progressWidth}%`;

    let musicCurrentTime = wrapper.querySelector(".current");
    let musicDuration = wrapper.querySelector(".duration");

    mainAudio.addEventListener("loadeddata", () => {
      let audioDuration = mainAudio.duration;
      let totalMin = Math.floor(audioDuration / 60);
      let totalSec = Math.floor(audioDuration % 60);
      if (totalSec < 10) totalSec = Number(`0${totalSec}`);
      if (musicDuration) musicDuration.innerText = `${totalMin}:${totalSec}`;
    });

    let currentMin = Math.floor(currentTime / 60);
    let currentSec = Math.floor(currentTime % 60);
    if (currentSec < 10) currentSec = Number(`0${currentSec}`);
    if (musicCurrentTime) musicCurrentTime.innerText = `${currentMin}:${currentSec}`;
  });

  progressArea?.addEventListener("click", (e) => {
    let progressWidthval = progressArea.clientWidth;
    let clickedOffSetX = e.offsetX;
    let songDuration = mainAudio.duration;
    mainAudio.currentTime = (clickedOffSetX / progressWidthval) * songDuration;
    playMusic();
  });

  const repeatBtn = wrapper.querySelector("#repeat-plist") as HTMLElement;
  repeatBtn?.addEventListener("click", () => {
    let getText = repeatBtn.innerText;
    switch (getText) {
      case "repeat":
        repeatBtn.innerText = "repeat_one";
        repeatBtn.setAttribute("title", "Song Looped");
        break;
      case "repeat_one":
        repeatBtn.innerText = "shuffle";
        repeatBtn.setAttribute("title", "Playback Shuffle");
        break;
      case "shuffle":
        repeatBtn.innerText = "repeat";
        repeatBtn.setAttribute("title", "Playlist Loop");
        break;
    }
  });

  mainAudio?.addEventListener("ended", () => {
    let getText = repeatBtn.innerText;
    switch (getText) {
      case "repeat":
        nextMusic();
        break;
      case "repeat_one":
        mainAudio.currentTime = 0;
        loadMusic(musicIndex);
        playMusic();
        break;
      case "shuffle":
        let randIndex;
        do {
          randIndex = Math.floor(Math.random() * window.allMusic.length + 1);
        } while (musicIndex == randIndex);
        musicIndex = randIndex;
        loadMusic(musicIndex);
        playMusic();
        playingNow();
        break;
    }
  });

  showMoreButton?.addEventListener("click", () => {
    musicList?.classList.toggle("show");
  });

  hideMusicButton?.addEventListener("click", () => {
    showMoreButton?.click();
  });

  function playingNow() {
    const allLiTags = wrapper.querySelectorAll("li");
    for (let j = 0; j < allLiTags.length; j++) {
      let audioTag = allLiTags[j].querySelector(".audio-duration");
      if (allLiTags[j].classList.contains("playing")) {
        allLiTags[j].classList.remove("playing");
        let adDuration = audioTag?.getAttribute("t-duration");
        if (audioTag && adDuration) audioTag.innerText = adDuration;
      }
      if (allLiTags[j].getAttribute("li-index") == musicIndex.toString()) {
        allLiTags[j].classList.add("playing");
        if (audioTag) audioTag.innerText = "▶️";
      }
      allLiTags[j].setAttribute("onclick", "clicked(this)");
    }
  }

  const ulTag = wrapper.querySelector("ul");
  if (ulTag && window.allMusic) {
    for (let i = 0; i < window.allMusic.length; i++) {
      let liTag = `<li li-index="${i + 1}">
                    <div class="row">
                        <span>${window.allMusic[i].name}</span>
                    </div>
                    <audio class="${window.allMusic[i].src}" src="audio/${window.allMusic[i].src}.mp3"></audio>
                    <span id="${window.allMusic[i].src}" class="audio-duration">3:40</span>
                </li>`;
      ulTag.insertAdjacentHTML("beforeend", liTag);

      let liAudioDuration = ulTag.querySelector(`#${window.allMusic[i].src}`);
      let liAudioTag = ulTag.querySelector(`.${window.allMusic[i].src}`) as HTMLAudioElement;

      liAudioTag?.addEventListener("loadeddata", () => {
        let audioDuration = liAudioTag.duration;
        let totalMin = Math.floor(audioDuration / 60);
        let totalSec = Math.floor(audioDuration % 60);
        if (totalSec < 10) totalSec = Number(`0${totalSec}`);
        if (liAudioDuration) {
          liAudioDuration.innerText = `${totalMin}:${totalSec}`;
          liAudioDuration.setAttribute("t-duration", `${totalMin}:${totalSec}`);
        }
      });
    }
  }
} 