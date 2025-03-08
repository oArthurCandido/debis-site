// "use client";
// import React, { useState, useEffect } from "react";
// import styles from "./MusicPlayer.module.css";
// import PlayerControls from "./PlayerControls";
// import PlaylistItem from "./PlaylistItem";
// import type { AudiosType, AudioType } from "../../types/app";
// // import { set } from "../../../public/js/cookies";

// interface MusicPlayerProps {
//   trackList: AudiosType;
// }

// const MusicPlayer: React.FC<MusicPlayerProps> = ({ trackList }) => {
//   const [activeTrackIndex, setActiveTrackIndex] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [progress, setProgress] = useState(0);

//   const handleTrackSelect = (index: number) => {
//     stopAudio();
//     setActiveTrackIndex(index);
//     playAudio(index);
//   };

//   const playAudio = async (audioToPlay: number) => {
//     try {
//       const audio = document.getElementById(
//         `audio-${audioToPlay}`
//       ) as HTMLAudioElement;

//       // Verifica se o áudio está pronto para tocar
//       if (audio.readyState < 2) {
//         // HAVE_CURRENT_DATA
//         await new Promise((resolve) => {
//           audio.addEventListener("loadeddata", () => {
//             resolve(true);
//           });
//         });
//       }

//       // Tenta reproduzir o áudio com tratamento de erro
//       const playPromise = audio.play();
//       if (playPromise !== undefined) {
//         playPromise
//           .then(() => {
//             setIsPlaying(true);
//           })
//           .catch((error) => {
//             console.error("Playback failed:", error);
//             // Se falhar devido à política de autoplay, você pode informar ao usuário
//             // que precisa de uma interação para iniciar o áudio
//             setIsPlaying(false);
//           });
//       }
//     } catch (error) {
//       console.error("Error playing audio:", error);
//       setIsPlaying(false);
//     }
//   };

//   const pauseAudio = (audioToPause: number) => {
//     const audio = document.getElementById(
//       `audio-${audioToPause}`
//     ) as HTMLAudioElement;
//     audio.pause();
//     setIsPlaying(false);
//   };

//   const stopAudio = () => {
//     const audio = document.getElementById(
//       `audio-${activeTrackIndex}`
//     ) as HTMLAudioElement;
//     audio.pause();
//     audio.currentTime = 0;
//     setIsPlaying(false);
//   };

//   const handlePlayPause = () => {
//     if (isPlaying) {
//       pauseAudio(activeTrackIndex);
//     } else {
//       playAudio(activeTrackIndex);
//     }
//   };

//   const handlePrevTrack = () => {
//     stopAudio();
//     setActiveTrackIndex((prev) =>
//       prev === 0 ? trackList.length - 1 : prev - 1
//     );
//     playAudio(
//       activeTrackIndex === 0 ? trackList.length - 1 : activeTrackIndex - 1
//     );
//   };

//   const handleNextTrack = () => {
//     console.log("handleNextTrack", activeTrackIndex);
//     stopAudio();
//     setActiveTrackIndex((prev) =>
//       prev === trackList.length - 1 ? 0 : prev + 1
//     );
//     playAudio(
//       activeTrackIndex === trackList.length - 1 ? 0 : activeTrackIndex + 1
//     );
//   };

//   const handleProgressClick = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const audio = document.getElementById(
//       `audio-${activeTrackIndex}`
//     ) as HTMLAudioElement;
//     const newTime = Number(e.target.value);
//     setProgress(newTime);
//     audio.currentTime = newTime;
//   };

//   useEffect(() => {
//     if (isPlaying) {
//       const intervalId = setInterval(() => {
//         const audio = document.getElementById(
//           `audio-${activeTrackIndex}`
//         ) as HTMLAudioElement;
//         const newProgress = (audio.currentTime / audio.duration) * 100;
//         setProgress(newProgress);
//       }, 100);

//       return () => clearInterval(intervalId);
//     }
//   }, [isPlaying, activeTrackIndex]);

//   const activeTrack = trackList[activeTrackIndex];

//   return (
//     <>
//       <link
//         href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;700&display=swap"
//         rel="stylesheet"
//       />
//       <section className={styles.container}>
//         <section className={styles.playerSection}>
//           <h2 className={styles.nowPlaying}>Tocando Agora</h2>
//           <div className={styles.playerCard}>
//             <img
//               src={trackList[activeTrackIndex].thumbnail}
//               alt="Voice artist recording"
//               className={styles.playerImage}
//             />
//             <h3 className={styles.trackTitle}>{activeTrack.title}</h3>

//             {trackList.map((track: AudioType, index: number) => (
//               <audio
//                 key={track.title}
//                 id={`audio-${index}`}
//                 src={track.audio}
//                 preload="auto"
//               ></audio>
//             ))}
//             <div className={styles.progressBar}>
//               <input
//                 onChange={handleProgressClick}
//                 value={progress}
//                 step={0.01}
//                 type="range"
//                 min="0"
//                 max={activeTrack.duration || 1}
//                 className={styles.progress}
//                 style={{ width: `${progress}%` }}
//               ></input>
//               <span className={styles.time}>0:00</span>
//               <span className={styles.time}>{activeTrack.duration}</span>
//             </div>
//             <PlayerControls
//               isPlaying={isPlaying}
//               onPlayPause={handlePlayPause}
//               onPrevTrack={handlePrevTrack}
//               onNextTrack={handleNextTrack}
//             />
//           </div>
//         </section>
//         <section className={styles.playlist}>
//           {trackList.map((track, index) => (
//             <PlaylistItem
//               key={track.title}
//               name={track.title}
//               duration={track.duration}
//               isActive={index === activeTrackIndex}
//               onClick={() => handleTrackSelect(index)}
//             />
//           ))}
//         </section>
//       </section>
//     </>
//   );
// };

// export default MusicPlayer;

"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./MusicPlayer.module.css";
import PlayerControls from "./PlayerControls";
import PlaylistItem from "./PlaylistItem";
import type { AudiosType, AudioType } from "../../types/app";

interface MusicPlayerProps {
  trackList: AudiosType;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ trackList }) => {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [volume, setVolume] = useState(50);

  // Criamos um ref para armazenar o elemento <audio>
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Atualiza o ref com o áudio ativo
    audioRef.current = document.getElementById(
      `audio-${activeTrackIndex}`
    ) as HTMLAudioElement;
  }, [activeTrackIndex]);

  const playAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.play();
    setIsPlaying(true);
  };

  const pauseAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const stopAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    console.log("handlePlayPause", isPlaying);
    isPlaying ? pauseAudio() : playAudio();
  };

  const handleTrackSelect = async (index: number) => {
    stopAudio();
    setActiveTrackIndex(index);
    setProgress(0); // Reseta a barra de progresso
    setTimeout(() => playAudio(), 0); // Aguarda atualização do estado
  };

  const handlePrevTrack = async () => {
    stopAudio();
    setActiveTrackIndex((prev) =>
      prev === 0 ? trackList.length - 1 : prev - 1
    );
    setProgress(0);
    setTimeout(() => playAudio(), 0);
  };

  const handleNextTrack = async () => {
    stopAudio();
    setActiveTrackIndex((prev) =>
      prev === trackList.length - 1 ? 0 : prev + 1
    );
    setProgress(0);
    setTimeout(() => playAudio(), 1);
  };

  // Captura a interação do usuário com a barra de progresso
  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setProgress(newTime);
    setIsSeeking(true);
  };

  // Quando o usuário solta a barra de progresso
  const handleSeekRelease = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = (progress / 100) * audioRef.current.duration;
    setIsSeeking(false);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  const parseDuration = (time: string): number => {
    const [minutes, seconds] = time.split(":").map(Number);
    return (minutes || 0) * 60 + (seconds || 0);
  };

  // Atualiza a barra de progresso automaticamente (exceto se o usuário estiver arrastando)
  useEffect(() => {
    if (isPlaying && !isSeeking) {
      const intervalId = setInterval(() => {
        if (audioRef.current && audioRef.current.duration) {
          setProgress(
            (audioRef.current.currentTime / audioRef.current.duration) * 100
          );
        }
      }, 10);

      return () => clearInterval(intervalId);
    }
  }, [isPlaying, isSeeking]);

  useEffect(() => {
    if (!audioRef.current) return;

    const handleTrackEnd = () => {
      handleNextTrack(); // Avança para a próxima faixa automaticamente
    };

    audioRef.current.addEventListener("ended", handleTrackEnd);

    return () => {
      audioRef.current?.removeEventListener("ended", handleTrackEnd);
    };
  }, [activeTrackIndex]);

  useEffect(() => {
    if (!audioRef.current) return;

    const handleCanPlayThrough = () => {
      if (isPlaying) {
        audioRef
          .current!.play()
          .catch((error) => console.warn("Safari autoplay issue:", error));
      }
    };

    audioRef.current.addEventListener("canplaythrough", handleCanPlayThrough);

    return () => {
      audioRef.current?.removeEventListener(
        "canplaythrough",
        handleCanPlayThrough
      );
    };
  }, [activeTrackIndex]);

  const activeTrack = {
    ...trackList[activeTrackIndex],
    duration_number:
      Number(parseDuration(trackList[activeTrackIndex].duration)) || 0, // Converte e trata valores inválidos
  };

  // Função para formatar tempo (ex: 1:23)
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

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
              src={activeTrack.thumbnail}
              alt={activeTrack.title}
              className={styles.playerImage}
            />
            <h3 className={styles.trackTitle}>{activeTrack.title}</h3>

            {trackList.map((track: AudioType, index: number) => (
              <audio
                key={track.title}
                id={`audio-${index}`}
                src={track.audio}
                preload="metadata"
              ></audio>
            ))}

            <div className={styles.progressBar}>
              <input
                onChange={handleProgressChange}
                onMouseUp={handleSeekRelease}
                onTouchEnd={handleSeekRelease}
                value={progress}
                step={0.001}
                type="range"
                min="0"
                max="100"
                className={styles.progress}
                style={{
                  background: `linear-gradient(to right, #4d003e 3%, #4d003e ${progress}%, #d60b4a ${progress}%, #d60b4a 100%)`,
                }}
              />
              <span className={styles.time}>
                {progress
                  ? formatTime((progress * activeTrack.duration_number) / 100)
                  : "0:00"}
              </span>
              <span className={styles.time}>
                {formatTime(activeTrack.duration_number)}
              </span>
            </div>

            <PlayerControls
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onPrevTrack={handlePrevTrack}
              onNextTrack={handleNextTrack}
              handleVolumeChange={handleVolumeChange}
              volume={volume}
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
