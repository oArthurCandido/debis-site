import React from "react";
import styles from "./MusicPlayer.module.css";

interface PlaylistItemProps {
  name: string;
  duration: string;
  isActive: boolean;
  onClick: () => void;
}

const PlaylistItem: React.FC<PlaylistItemProps> = ({
  name,
  duration,
  isActive,
  onClick,
}) => {
  return (
    <article
      className={isActive ? styles.playlistItemActive : styles.playlistItem}
      onClick={onClick}
    >
      <h3 className={isActive ? styles.trackNameActive : styles.trackName}>
        {name}
      </h3>
      <span className={isActive ? styles.durationActive : styles.duration}>
        {duration}
      </span>
    </article>
  );
};

export default PlaylistItem;
