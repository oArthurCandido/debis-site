"use client";
import React, { useState } from "react";
import styles from "./MusicPlayer.module.css";
import PlayerControls from "./PlayerControls";
import PlaylistItem from "./PlaylistItem";
// import { set } from "../../../public/js/cookies";

const tracks = [
  { id: 1, name: "Reel - Demonstrativo - Estilos Variados", duration: "1:51" },
  { id: 2, name: "Natural - Conversado - Descontraído", duration: "0:11" },
  { id: 3, name: "Descolado - Jovem - Descontraído", duration: "0:30" },
  { id: 4, name: "Manifesto - Empoderado", duration: "0:32" },
  { id: 5, name: "Jovem - Feminina - Conversado", duration: "0:45" },
  { id: 6, name: "Institucional - Conversado", duration: "0:25" },
  { id: 7, name: "Acolhedor - Maternal - Amiga", duration: "1:13" },
  { id: 8, name: "Sotaque Neutro - Jovem - Conversado", duration: "0:14" },
];

const MusicPlayer: React.FC = ({ trackList = tracks }) => {
  console.log("MusicPlayer mounted", trackList);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTrackSelect = (index: number) => {
    setActiveTrackIndex(index);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    console.log("handlePlayPause");
    setIsPlaying(!isPlaying);
    const audio = document.getElementById("main-audio") as HTMLAudioElement;
    if (isPlaying) {
      console.log("pausing");
      audio.pause();
    } else {
      console.log("playing");
      audio.play();
    }
  };

  const handlePrevTrack = () => {
    setActiveTrackIndex((prev) => (prev === 0 ? tracks.length - 1 : prev - 1));
    setIsPlaying(true);
  };

  const handleNextTrack = () => {
    setActiveTrackIndex((prev) => (prev === tracks.length - 1 ? 0 : prev + 1));
    setIsPlaying(true);
  };

  const activeTrack = trackList[activeTrackIndex];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;700&display=swap"
        rel="stylesheet"
      />
      <section className={styles.container}>
        <section className={styles.playerSection}>
          <h2 className={styles.nowPlaying}>Tocando Agora</h2>
          <div className={styles.playerCard}>
            <img
              src={trackList[activeTrackIndex].thumbnail}
              alt="Voice artist recording"
              className={styles.playerImage}
            />
            <h3 className={styles.trackTitle}>{activeTrack.title}</h3>
            <audio id="main-audio" src={activeTrack.audio}>
              Hello
            </audio>
            <div className={styles.progressBar}>
              <span className={styles.time}>0:00</span>
              <span className={styles.time}>{activeTrack.duration}</span>
            </div>
            <PlayerControls
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onPrevTrack={handlePrevTrack}
              onNextTrack={handleNextTrack}
            />
          </div>
        </section>
        <section className={styles.playlist}>
          {trackList.map((track, index) => (
            <PlaylistItem
              key={track.title}
              name={track.title}
              duration={track.duration}
              isActive={index === activeTrackIndex}
              onClick={() => handleTrackSelect(index)}
            />
          ))}
        </section>
      </section>
    </>
  );
};

export default MusicPlayer;
