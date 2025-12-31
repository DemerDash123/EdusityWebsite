import React from "react";
import "./VideoPlayer.css";
import video10 from "../../../public/video/video10.mp4";
export default function VideoPlayer({ playState, setPlayState }) {
  const player = React.useRef();

  const closePlayer = (e) => {
    if (e.target === player.current) {
      setPlayState(false);
    }
  };
  return (
    <div
      ref={player}
      onClick={closePlayer}
      className={`video-player ${playState ? "" : "hide"}`}
    >
      <video src={video10} autoPlay muted controls loop></video>
    </div>
  );
}
