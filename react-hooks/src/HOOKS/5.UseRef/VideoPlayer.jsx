// src/components/VideoPlayer.jsx
import React, { useRef, useState } from "react";

const VideoPlayer = () => {
  // ============================================
  // CREATE REF FOR VIDEO ELEMENT
  // ============================================
  // LINE: Ref to directly access the video DOM element
  // This allows calling native video methods like .play(), .pause()
  // and accessing properties like .currentTime, .duration
  const videoRef = useRef(null);

  // ============================================
  // STATE VARIABLES
  // ============================================
  // LINE: Tracks whether video is currently playing (true) or paused (false)
  const [isPlaying, setIsPlaying] = useState(false);

  // LINE: Tracks playback progress as percentage (0 to 100)
  // Used to update progress bar position
  const [progress, setProgress] = useState(0);

  // ============================================
  // PLAY/PAUSE HANDLER
  // ============================================
  const handlePlayPause = () => {
    // LINE: Check current playing state
    if (isPlaying) {
      // LINE: If playing, pause the video using native DOM method
      videoRef.current.pause();
    } else {
      // LINE: If paused, play the video using native DOM method
      videoRef.current.play();
    }
    // LINE: Toggle the playing state (true becomes false, false becomes true)
    setIsPlaying(!isPlaying);
  };

  // ============================================
  // TIME UPDATE HANDLER (Called during playback)
  // ============================================
  const handleTimeUpdate = () => {
    // LINE: Get current playback position in seconds
    const currentTime = videoRef.current.currentTime;

    // LINE: Get total video duration in seconds
    const duration = videoRef.current.duration;

    // LINE: Calculate progress percentage (current / total * 100)
    // Updates every frame during playback to fill progress bar
    setProgress((currentTime / duration) * 100);
  };

  // ============================================
  // PROGRESS BAR CHANGE HANDLER (User seeks)
  // ============================================
  const handleProgressChange = (e) => {
    // LINE: Get the new progress value (0-100) from the slider
    const newProgressValue = e.target.value;

    // LINE: Convert percentage to actual time in seconds
    // Formula: (percentage / 100) * total duration
    const newTime = (newProgressValue / 100) * videoRef.current.duration;

    // LINE: Set the video's current time to the calculated position
    // This makes the video jump to the selected point
    videoRef.current.currentTime = newTime;

    // LINE: Update progress state to move slider position
    setProgress(newProgressValue);
  };

  return (
    <div className="bg-cyan-950 p-5">
      {" "}
      <div className="max-w-3xl mx-auto p-6 bg-gray-900 rounded-xl shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Custom Video Player
        </h2>

        {/* ============================================ */}
        {/* VIDEO ELEMENT */}
        {/* ============================================ */}
        {/* LINE: The actual video player - ref connects to JavaScript */}
        <video
          ref={videoRef} // LINE: Connects video to videoRef for DOM access
          onTimeUpdate={handleTimeUpdate} // LINE: Triggers every frame while playing
          width="100%"
          controls={false} // LINE: Hides native controls (we're building custom)
          className="rounded-lg shadow-lg mb-4"
        >
          {/* LINE: Video source - replace with actual video file path */}
          <source src="/sample-video.mp4" type="video/mp4" />
          {/* LINE: Fallback text if browser doesn't support video */}
          Your browser does not support the video tag.
        </video>

        {/* ============================================ */}
        {/* CUSTOM CONTROLS */}
        {/* ============================================ */}
        <div className="space-y-4">
          {/* LINE: Control buttons container */}
          <div className="flex justify-center">
            {/* LINE: Play/Pause button - toggles video playback */}
            <button
              onClick={handlePlayPause}
              className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 active:scale-95 transition-all duration-200 flex items-center gap-2"
            >
              {/* LINE: Button text changes based on playing state */}
              {isPlaying ? (
                <>
                  {/* Pause icon (simple text version) */}
                  <span>⏸️</span> Pause
                </>
              ) : (
                <>
                  {/* Play icon (simple text version) */}
                  <span>▶️</span> Play
                </>
              )}
            </button>
          </div>

          {/* LINE: Progress bar container */}
          <div className="flex items-center gap-4">
            {/* LINE: Current time display */}
            <span className="text-white text-sm font-mono">0:00</span>

            {/* LINE: Progress slider - shows and controls playback position */}
            <input
              type="range"
              min="0"
              max="100"
              value={progress} // LINE: Current progress value
              onChange={handleProgressChange} // LINE: Called when user drags slider
              className="flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
            />

            {/* LINE: Total time placeholder (would need state for real duration) */}
            <span className="text-white text-sm font-mono">0:00</span>
          </div>

          {/* ============================================ */}
          {/* EDUCATIONAL NOTE */}
          {/* ============================================ */}
          <div className="mt-4 p-3 bg-yellow-900 border-l-4 border-yellow-500 text-sm text-yellow-200 rounded">
            <p className="font-semibold">How it works:</p>
            <p>
              🎬 useRef gives direct access to the video DOM element
              <br />
              ▶️ Play/Pause calls native .play() and .pause() methods
              <br />
              📊 Progress bar updates via onTimeUpdate event
              <br />
              🎯 Clicking slider changes video.currentTime position
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
