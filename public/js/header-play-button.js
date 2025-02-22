const wrapper = document.querySelector(".header-wrapper");

const headerAudio = wrapper.querySelector("#header-audio")
const playPauseButton = wrapper.querySelector(".header-play-pause")

// Função Play
function playMusic() {
    wrapper.classList.add("paused");
    playPauseButton.innerHTML = `<img class=${demoBlock} src=${srcPause}>`;
    mainAudio.play();
}

function pauseMusic() {
    wrapper.classList.remove("paused");
    playPauseButton.innerHTML = `<img class=${demoBlock} src=${srcPlay}>`;
    mainAudio.pause();
}


playPauseButton.addEventListener("click", ()=> {
    const isMusicPause = wrapper.classList.contains("paused");

    // Se isMusicPaused for verdadeiro, chamar função pauseMusic(), senão chamar função playMusic()
    isMusicPause ? pauseMusic() : playMusic();
    playingNow();
});