import React, { useEffect } from "react";
import styles from "./MusicPlayer.module.css";
import { RxSpeakerLoud, RxSpeakerOff, RxPlay } from "react-icons/rx";
import { FaPlay, FaBackwardStep  } from "react-icons/fa6";
import { FaStepBackward, FaStepForward } from "react-icons/fa";

interface PlayerControlsProps {
  isPlaying: boolean;
  volume: number;
  onPlayPause: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  handleVolumeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  volume,
  onPlayPause,
  onPrevTrack,
  onNextTrack,
  handleVolumeChange,
}) => {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  return (
    <div className={styles.controls}>
      <div className={styles.controlsPlay}>
        <button
          className={styles.controlButton}
          onClick={onPrevTrack}
          aria-label="Previous track"
        >
          <svg
            width="24"
            height="25"
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.5 3.05005H3.5C2.11929 3.05005 1 4.16934 1 5.55005V19.55C1 20.9308 2.11929 22.05 3.5 22.05H5.5C6.88071 22.05 8 20.9308 8 19.55V5.55005C8 4.16934 6.88071 3.05005 5.5 3.05005Z"
              fill="#FF8500"
            ></path>
            <path
              d="M21.62 3.81506C21.2046 3.60688 20.7394 3.5186 20.2766 3.56011C19.8138 3.60162 19.3717 3.77128 19 4.05006L9.24 11.3701C9.05638 11.5077 8.90681 11.6857 8.80279 11.8903C8.69877 12.0949 8.64307 12.3206 8.64 12.5501C8.63706 12.7808 8.68742 13.0092 8.78715 13.2173C8.88688 13.4254 9.0333 13.6078 9.215 13.7501L18.955 21.4001C19.3948 21.7483 19.939 21.9385 20.5 21.9401C20.8812 21.939 21.2572 21.8518 21.6 21.6851C22.0208 21.4789 22.3751 21.1586 22.6226 20.7608C22.8702 20.363 23.0009 19.9036 23 19.4351V6.05006C23 5.58617 22.8709 5.13143 22.6272 4.73672C22.3835 4.342 22.0347 4.02288 21.62 3.81506Z"
              fill="#FF8500"
            ></path>
          </svg>
          {/* <FaBackwardStep  size={32} color="#FF8500" /> */}
        </button>
        <button
          className={styles.playButtonWrapper}
          onClick={onPlayPause}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <div className={styles.playButtonGradient}>
            {isPlaying ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="3" y="2" width="4" height="12" rx="1" fill="white" />
                <rect x="9" y="2" width="4" height="12" rx="1" fill="white" />
              </svg>
            ) : (
              // <svg
              //   width="17"
              //   height="17"
              //   viewBox="0 0 17 17"
              //   fill="none"
              //   xmlns="http://www.w3.org/2000/svg"
              // >
              //   <g clipPath="url(#clip0_1_910)">
              //     <path
              //       d="M4.28357 0.402836C2.84108 -0.424597 1.6716 0.253246 1.6716 1.91563V14.1833C1.6716 15.8473 2.84108 16.5243 4.28357 15.6977L15.0061 9.54834C16.4491 8.72062 16.4491 7.37958 15.0061 6.55205L4.28357 0.402836Z"
              //       fill="white"
              //     ></path>
              //   </g>
              //   <defs>
              //     <clipPath id="clip0_1_910">
              //       <rect
              //         width="16"
              //         height="16"
              //         fill="white"
              //         transform="translate(0.880005 0.0500488)"
              //       ></rect>
              //     </clipPath>
              //   </defs>
              // </svg>
              <FaPlay size={20} color="#ffffff" />
            )}
          </div>
        </button>
        <button
          className={styles.controlButton}
          onClick={onNextTrack}
          aria-label="Next track"
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 25 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.25 3.05005H19.25C17.8693 3.05005 16.75 4.16934 16.75 5.55005V19.55C16.75 20.9308 17.8693 22.05 19.25 22.05H21.25C22.6307 22.05 23.75 20.9308 23.75 19.55V5.55005C23.75 4.16934 22.6307 3.05005 21.25 3.05005Z"
              fill="#FF8500"
            ></path>
            <path
              d="M15.51 11.37L5.75 4.05005C5.37858 3.77148 4.93692 3.60185 4.47452 3.56015C4.01211 3.51846 3.54723 3.60635 3.13197 3.81398C2.7167 4.02161 2.36746 4.34078 2.12337 4.73572C1.87929 5.13066 1.75 5.58577 1.75 6.05005V19.4351C1.74952 19.9041 1.88102 20.3639 2.12947 20.7618C2.37793 21.1596 2.73331 21.4796 3.155 21.6851C3.49778 21.8518 3.87381 21.939 4.255 21.9401C4.81429 21.9374 5.35652 21.7472 5.795 21.4001L15.535 13.75C15.7167 13.6077 15.8631 13.4254 15.9628 13.2173C16.0626 13.0092 16.1129 12.7808 16.11 12.55C16.1069 12.3206 16.0512 12.0949 15.9472 11.8903C15.8432 11.6857 15.6936 11.5077 15.51 11.37Z"
              fill="#FF8500"
            ></path>
          </svg>
          {/* <FaStepForward size={20} color="#FF8500" /> */}
        </button>
      </div>
      {!isMobile && (
        <div className={styles.controlButtonVolume}>
          {volume > 0 ? (
            <RxSpeakerLoud size={20} color="#d60b4a" />
          ) : (
            <RxSpeakerOff size={20} color="#d60b4a" />
          )}
          <input
            onChange={handleVolumeChange}
            value={volume}
            step={0.001}
            type="range"
            min="0"
            max="100"
            className={styles.controlButtonVolumeInput}
          />
        </div>
      )}
    </div>
  );
};

export default PlayerControls;
