interface AudioTrack {
  name: string;
  artist: string;
  img: string;
  src: string;
}

class AudioPlayer {
  private musicList: AudioTrack[];
  private currentTrack: number;
  private isPlaying: boolean;
  private isRepeat: boolean;
  private audio!: HTMLAudioElement;
  private progressBar!: HTMLElement;
  private playPauseBtn!: HTMLElement;
  private currentTimeEl!: HTMLElement;
  private durationEl!: HTMLElement;
  private nameEl!: HTMLElement;
  private artistEl!: HTMLElement;
  private imgEl!: HTMLImageElement;

  constructor() {
    this.musicList = [];
    this.currentTrack = 0;
    this.isPlaying = false;
    this.isRepeat = false;
    this.initializeElements();
    this.loadMusicList();
    this.setupEventListeners();
  }

  private initializeElements() {
    this.audio = document.querySelector("#main-audio")!;
    this.progressBar = document.querySelector(".progress-bar")!;
    this.playPauseBtn = document.querySelector(".play-pause")!;
    this.currentTimeEl = document.querySelector(".current")!;
    this.durationEl = document.querySelector(".duration")!;
    this.nameEl = document.querySelector(".name")!;
    this.artistEl = document.querySelector(".artist")!;
    this.imgEl = document.querySelector(".img-area img")!;
  }

  private async loadMusicList() {
    const audiosUrl =
    "https://pb21nb4q.api.sanity.io/v2025-03-05/data/query/production?query=*%5B_type+%3D%3D+%22audio%22%5D%7B%0A++title%2C%0A++description%2C%0A++%22audio%22%3A+audio.asset-%3Eurl%2C%0A++%22thumbnail%22%3A+thumbnail.asset-%3Eurl%2C%0A++++category%0A%7D";
    try {
      const response = await fetch("/js/music-list.js");
      const text = await response.text();
      // Extrair array do texto do arquivo
      const musicListStr = text.match(/let allMusic = (.*);$/m)?.[1];
      if (musicListStr) {
        this.musicList = JSON.parse(musicListStr);
        this.loadTrack(this.currentTrack);
      }
    } catch (error) {
      console.error("Error loading music list:", error);
    }
  }

  private setupEventListeners() {
    this.playPauseBtn.addEventListener("click", () => this.togglePlayPause());
    this.audio.addEventListener("timeupdate", () => this.updateProgress());
    this.audio.addEventListener("ended", () => this.handleTrackEnd());

    document
      .querySelector("#prev")
      ?.addEventListener("click", () => this.prevTrack());
    document
      .querySelector("#next")
      ?.addEventListener("click", () => this.nextTrack());
    document
      .querySelector("#repeat-plist")
      ?.addEventListener("click", () => this.toggleRepeat());
  }

  private loadTrack(index: number) {
    const track = this.musicList[index];
    this.nameEl.textContent = track.name;
    this.artistEl.textContent = track.artist;
    this.imgEl.src = `img/${track.img}.jpg`;
    this.audio.src = `audio/${track.src}.mp3`;
  }

  private togglePlayPause() {
    if (this.isPlaying) {
      this.audio.pause();
      this.playPauseBtn.querySelector("img")!.src = "svg/play-button.svg";
    } else {
      this.audio.play();
      this.playPauseBtn.querySelector("img")!.src = "svg/pause.svg";
    }
    this.isPlaying = !this.isPlaying;
  }

  private updateProgress() {
    const { currentTime, duration } = this.audio;
    const progressPercent = (currentTime / duration) * 100;
    this.progressBar.style.width = `${progressPercent}%`;

    this.currentTimeEl.textContent = this.formatTime(currentTime);
    if (duration) this.durationEl.textContent = this.formatTime(duration);
  }

  private formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  }

  private handleTrackEnd() {
    if (this.isRepeat) {
      this.audio.currentTime = 0;
      this.audio.play();
    } else {
      this.nextTrack();
    }
  }

  private nextTrack() {
    this.currentTrack = (this.currentTrack + 1) % this.musicList.length;
    this.loadTrack(this.currentTrack);
    if (this.isPlaying) this.audio.play();
  }

  private prevTrack() {
    this.currentTrack =
      (this.currentTrack - 1 + this.musicList.length) % this.musicList.length;
    this.loadTrack(this.currentTrack);
    if (this.isPlaying) this.audio.play();
  }

  private toggleRepeat() {
    this.isRepeat = !this.isRepeat;
    document.querySelector("#repeat-plist")?.classList.toggle("active");
  }
}

export function initializeAudioPlayer() {
  new AudioPlayer();
}
