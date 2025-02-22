headerAudio.addEventListener("loadeddata", () => {
    progressEl.value = 0;
  });
  headerAudio.addEventListener("timeupdate", () => {
    if (!mouseDownOnSlider) {
      progressEl.value = headerAudio.currentTime / headerAudio.duration * 100;
    }
  });
  headerAudio.addEventListener("ended", () => {
    headerPlayPauseButton.textContent = "▶️";
  });
  
  headerPlayPauseButton.addEventListener("click", () => {
    headerAudio.paused ? headerAudio.play() : headerAudio.pause();
    headerPlayPauseButton.textContent = headerAudio.paused ? "▶️" : "⏸️";
  });
  
  progressEl.addEventListener("change", () => {
    const pct = progressEl.value / 100;
    headerAudio.currentTime = (headerAudio.duration || 0) * pct;
  });
  progressEl.addEventListener("mousedown", () => {
    mouseDownOnSlider = true;
  });
  progressEl.addEventListener("mouseup", () => {
    mouseDownOnSlider = false;
  });