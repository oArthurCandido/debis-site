// "use client";
// import React, { useEffect, useState } from "react";
// import { useHeaderAudio } from "./AudioContext";
// import styles from "./HeaderAudio.module.css";

// interface HeaderAudioProps {
//   audioSrc: string;
//   className?: string;
// }

// const HeaderAudio: React.FC<HeaderAudioProps> = ({ audioSrc, className = "" }) => {
//   const [isSeeking, setIsSeeking] = useState(false);
//   const { 
//     isPlaying, 
//     progress, 
//     togglePlayPause, 
//     seekTo 
//   } = useHeaderAudio(audioSrc);

//   const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const newTime = Number(e.target.value);
//     setIsSeeking(true);
//   };

//   const handleSeekRelease = (e: React.MouseEvent | React.TouchEvent) => {
//     const target = e.target as HTMLInputElement;
//     const newTime = Number(target.value);
//     seekTo(newTime);
//     setIsSeeking(false);
//   };

//   return (
//     <div className={`${styles.container} ${className}`}>
//         <audio
                
               
//                 src={audioSrc}
//                 preload="metadata"
//               ></audio>
//       <button 
//         onClick={togglePlayPause}
//         className={styles.playPauseButton}
//       >
//         {isPlaying ? "⏸" : "▶"}
//       </button>
      
//       <div className={styles.progressContainer}>
//         <input
//           onChange={handleProgressChange}
//           onMouseUp={handleSeekRelease}
//           onTouchEnd={handleSeekRelease}
//           value={progress}
//           step={0.001}
//           type="range"
//           min="0"
//           max="100"
//           className={styles.progressBar}
//           style={{
//             background: `linear-gradient(to right, #4d003e 3%, #4d003e ${progress}%, #d60b4a ${progress}%, #d60b4a 100%)`,
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default HeaderAudio;
// "use client";
// import React, { useState } from "react";
// import { useHeaderAudio } from "./AudioContext";
// import styles from "./HeaderAudio.module.css";
// import { FaPlay, FaPause } from "react-icons/fa";


// interface HeaderAudioProps {
//   audioSrc: string;
//   className?: string;
// }

// const HeaderAudio: React.FC<HeaderAudioProps> = ({ audioSrc, className = "" }) => {
//   const [isSeeking, setIsSeeking] = useState(false);
//   const { isPlaying, progress, togglePlayPause, seekTo } = useHeaderAudio(audioSrc);

//   const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setIsSeeking(true);
//   };

//   const handleSeekRelease = (e: React.MouseEvent | React.TouchEvent) => {
//     const target = e.target as HTMLInputElement;
//     const newTime = Number(target.value);
//     seekTo(newTime);
//     setIsSeeking(false);
//   };

//   return (
//     <div className={`${styles.container} ${className}`}>
//       {/* Removido o elemento <audio> pois o hook já cria o objeto de áudio */}
//       <button 
//         onClick={togglePlayPause}
//         className={styles.playPauseButton}
//       >
//         {isPlaying ? <FaPause size={20} color="#ffffff" /> : <FaPlay size={20} color="#ffffff" />}
//       </button>
      
//       <div className={styles.progressContainer}>
//         <input
//           onChange={handleProgressChange}
//           onMouseUp={handleSeekRelease}
//           onTouchEnd={handleSeekRelease}
//           value={progress}
//           step={0.001}
//           type="range"
//           min="0"
//           max="100"
//           className={styles.progressBar}
//           style={{
//             background: `linear-gradient(to right, #4d003e 3%, #4d003e ${progress}%, #d60b4a ${progress}%, #d60b4a 100%)`,
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default HeaderAudio;

"use client";
import React, { useState, useEffect } from "react";
import { useHeaderAudio } from "./AudioContext";
import styles from "./HeaderAudio.module.css";
import { FaPlay, FaPause } from "react-icons/fa";

interface HeaderAudioProps {
  audioSrc: string;
  className?: string;
}

const HeaderAudio: React.FC<HeaderAudioProps> = ({ audioSrc, className = "" }) => {
  const { isPlaying, progress, togglePlayPause, seekTo } = useHeaderAudio(audioSrc);
  const [isSeeking, setIsSeeking] = useState(false);
  const [localProgress, setLocalProgress] = useState(progress);

  // Sincroniza o valor local com o progress do hook quando não estiver buscando
  useEffect(() => {
    if (!isSeeking) {
      setLocalProgress(progress);
    }
  }, [progress, isSeeking]);

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSeeking(true);
    setLocalProgress(Number(e.target.value));
  };

  const handleSeekRelease = (e: React.MouseEvent | React.TouchEvent) => {
    const target = e.target as HTMLInputElement;
    const newTime = Number(target.value);
    seekTo(newTime);
    setIsSeeking(false);
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <button 
        onClick={togglePlayPause}
        className={styles.playPauseButton}
      >
        {isPlaying ? <FaPause size={20} color="#ffffff" /> : <FaPlay size={20} color="#ffffff" />}
      </button>
      
      <div className={styles.progressContainer}>
        <input
          onChange={handleProgressChange}
          onMouseUp={handleSeekRelease}
          onTouchEnd={handleSeekRelease}
          value={localProgress}
          step={0.001}
          type="range"
          min="0"
          max="100"
          className={styles.progressBar}
          style={{
            background: `linear-gradient(to right, #4d003e 3%, #4d003e ${localProgress}%, #d60b4a ${localProgress}%, #d60b4a 100%)`,
          }}
        />
      </div>
    </div>
  );
};

export default HeaderAudio;
