import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BACKGROUND_MUSIC_TRACKS } from '../data/content';

const YT_API_SRC = 'https://www.youtube.com/iframe_api';
const DEFAULT_VOLUME = 65;

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }

  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }

  if (window.__aliiiYtApiPromise) {
    return window.__aliiiYtApiPromise;
  }

  window.__aliiiYtApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === 'function') {
        previousReady();
      }
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      }
    };

    const existingScript = document.querySelector(`script[src="${YT_API_SRC}"]`);
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = YT_API_SRC;
      script.async = true;
      script.onerror = () => {
        window.__aliiiYtApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }
  });

  return window.__aliiiYtApiPromise;
}

function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [isMuted, setIsMuted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Tap play to start music');
  const [hasError, setHasError] = useState(false);
  const [trackTitles, setTrackTitles] = useState(() =>
    BACKGROUND_MUSIC_TRACKS.map((track) => track.title)
  );

  const embedWrapperRef = useRef(null);
  const playerRef = useRef(null);
  const currentIndexRef = useRef(currentIndex);
  const isPlayingRef = useRef(isPlaying);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);

  currentIndexRef.current = currentIndex;
  isPlayingRef.current = isPlaying;
  volumeRef.current = volume;
  isMutedRef.current = isMuted;

  const currentTrack = BACKGROUND_MUSIC_TRACKS[currentIndex];
  const currentTitle = trackTitles[currentIndex] || currentTrack.title;

  const syncTrackTitle = useCallback((player, index) => {
    try {
      const data = player && typeof player.getVideoData === 'function'
        ? player.getVideoData()
        : null;
      const title = data && data.title ? data.title.trim() : '';
      if (title) {
        setTrackTitles((prev) => {
          if (prev[index] === title) return prev;
          const next = [...prev];
          next[index] = title;
          return next;
        });
      }
    } catch (e) {
      // Ignore video metadata errors
    }
  }, []);

  const switchToTrack = useCallback(
    (targetIndex, autoStart) => {
      const wrappedIndex =
        (targetIndex + BACKGROUND_MUSIC_TRACKS.length) %
        BACKGROUND_MUSIC_TRACKS.length;
      const nextTrack = BACKGROUND_MUSIC_TRACKS[wrappedIndex];

      setCurrentIndex(wrappedIndex);
      setHasError(false);

      const player = playerRef.current;
      if (!player) {
        setStatusMessage('Preparing YouTube player...');
        return;
      }

      try {
        if (autoStart) {
          setStatusMessage('Loading song...');
          player.loadVideoById(nextTrack.id);
        } else {
          setStatusMessage('Ready to play');
          player.cueVideoById(nextTrack.id);
        }
      } catch (e) {
        setHasError(true);
        setStatusMessage('Could not load song');
      }
    },
    []
  );

  useEffect(() => {
    let cancelled = false;
    const wrapper = embedWrapperRef.current;
    if (!wrapper) return undefined;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !embedWrapperRef.current) return;

        embedWrapperRef.current.innerHTML = '';
        const host = document.createElement('div');
        embedWrapperRef.current.appendChild(host);

        const playerVars = {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        };

        if (window.location && window.location.origin && window.location.origin !== 'null') {
          playerVars.origin = window.location.origin;
        }

        const player = new YT.Player(host, {
          height: '112',
          width: '200',
          videoId: BACKGROUND_MUSIC_TRACKS[0].id,
          playerVars,
          events: {
            onReady: (event) => {
              if (cancelled) return;
              setIsReady(true);
              setHasError(false);
              setStatusMessage('Ready to play');
              try {
                event.target.setVolume(volumeRef.current);
                if (isMutedRef.current) {
                  event.target.mute();
                } else {
                  event.target.unMute();
                }
              } catch (e) {
                // Ignore volume initialization errors
              }
              syncTrackTitle(event.target, currentIndexRef.current);
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const YTState = YT.PlayerState;
              if (event.data === YTState.PLAYING) {
                setIsPlaying(true);
                setHasError(false);
                setStatusMessage('Now playing');
                syncTrackTitle(event.target, currentIndexRef.current);
              } else if (event.data === YTState.PAUSED) {
                setIsPlaying(false);
                setStatusMessage('Paused');
              } else if (event.data === YTState.BUFFERING) {
                setStatusMessage('Loading song...');
              } else if (event.data === YTState.CUED) {
                setIsPlaying(false);
                setStatusMessage('Ready to play');
                syncTrackTitle(event.target, currentIndexRef.current);
              } else if (event.data === YTState.ENDED) {
                setIsPlaying(false);
                switchToTrack(currentIndexRef.current + 1, true);
              }
            },
            onError: () => {
              if (cancelled) return;
              setIsPlaying(false);
              setHasError(true);
              setStatusMessage('Playback blocked, open on YouTube');
            },
          },
        });

        playerRef.current = player;
      })
      .catch(() => {
        if (cancelled) return;
        setHasError(true);
        setStatusMessage('YouTube player unavailable offline');
      });

    return () => {
      cancelled = true;
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch (e) {
          // Ignore destroy errors
        }
      }
      playerRef.current = null;
      if (wrapper) {
        wrapper.innerHTML = '';
      }
    };
  }, [switchToTrack, syncTrackTitle]);

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player || !isReady) {
      setStatusMessage('Preparing YouTube player...');
      return;
    }

    try {
      if (isPlaying) {
        player.pauseVideo();
        setIsPlaying(false);
        setStatusMessage('Paused');
      } else {
        if (isMuted) {
          player.unMute();
          setIsMuted(false);
        }
        player.setVolume(volume);
        player.playVideo();
        setIsPlaying(true);
        setStatusMessage('Now playing');
      }
    } catch (e) {
      setHasError(true);
      setStatusMessage('Playback unavailable');
    }
  };

  const handlePrevious = () => {
    switchToTrack(currentIndex - 1, isPlayingRef.current);
  };

  const handleNext = () => {
    switchToTrack(currentIndex + 1, isPlayingRef.current);
  };

  const handleSelectTrack = (index) => {
    if (index === currentIndex) {
      handleTogglePlay();
      return;
    }
    switchToTrack(index, isPlayingRef.current);
  };

  const handleVolumeChange = (event) => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);

    const player = playerRef.current;
    if (player && typeof player.setVolume === 'function') {
      try {
        player.setVolume(nextVolume);
        if (nextVolume > 0 && isMuted && typeof player.unMute === 'function') {
          player.unMute();
          setIsMuted(false);
        } else if (nextVolume === 0 && !isMuted && typeof player.mute === 'function') {
          player.mute();
          setIsMuted(true);
        }
      } catch (e) {
        // Ignore volume control errors
      }
    } else if (nextVolume === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    const player = playerRef.current;
    if (player) {
      try {
        if (nextMuted && typeof player.mute === 'function') {
          player.mute();
        } else if (!nextMuted && typeof player.unMute === 'function') {
          player.unMute();
          if (volume === 0) {
            setVolume(DEFAULT_VOLUME);
            player.setVolume(DEFAULT_VOLUME);
          }
        }
      } catch (e) {
        // Ignore mute control errors
      }
    }
  };

  const volumeIcon = isMuted || volume === 0 ? '🔇' : volume < 45 ? '🔉' : '🔊';

  return (
    <div className="music-widget" aria-label="Background music player">
      <div
        id="music-player-panel"
        className={`music-panel ${isOpen ? 'is-open' : ''}`}
        role="region"
        aria-label="Music controls"
        aria-hidden={!isOpen}
      >
        <div className="music-panel__header">
          <div className="music-panel__heading">
            <span className="music-panel__eyebrow">Background Music</span>
            <p className="music-panel__title" title={currentTitle}>
              {currentTitle}
            </p>
          </div>
          <button
            type="button"
            className="music-panel__close"
            onClick={() => setIsOpen(false)}
            aria-label="Minimize music player"
            tabIndex={isOpen ? 0 : -1}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="music-panel__embed-wrap">
          <div ref={embedWrapperRef} className="music-panel__embed" />
        </div>

        <div className="music-panel__tracks" role="group" aria-label="Choose a song">
          {BACKGROUND_MUSIC_TRACKS.map((track, idx) => (
            <button
              key={track.id}
              type="button"
              className={`music-track-chip ${idx === currentIndex ? 'is-active' : ''}`}
              onClick={() => handleSelectTrack(idx)}
              aria-pressed={idx === currentIndex}
              tabIndex={isOpen ? 0 : -1}
            >
              {track.title}
            </button>
          ))}
        </div>

        <div className="music-panel__controls">
          <button
            type="button"
            className="music-ctrl-btn"
            onClick={handlePrevious}
            aria-label="Previous song"
            tabIndex={isOpen ? 0 : -1}
          >
            <span aria-hidden="true">⏮</span>
          </button>

          <button
            type="button"
            className="music-ctrl-btn music-ctrl-btn--play"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            tabIndex={isOpen ? 0 : -1}
          >
            <span aria-hidden="true">{isPlaying ? '⏸' : '▶'}</span>
          </button>

          <button
            type="button"
            className="music-ctrl-btn"
            onClick={handleNext}
            aria-label="Next song"
            tabIndex={isOpen ? 0 : -1}
          >
            <span aria-hidden="true">⏭</span>
          </button>
        </div>

        <div className="music-panel__volume">
          <button
            type="button"
            className="music-vol-btn"
            onClick={handleToggleMute}
            aria-label={isMuted || volume === 0 ? 'Unmute music' : 'Mute music'}
            tabIndex={isOpen ? 0 : -1}
          >
            <span aria-hidden="true">{volumeIcon}</span>
          </button>
          <input
            type="range"
            className="music-vol-slider"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Volume"
            tabIndex={isOpen ? 0 : -1}
          />
          <span className="music-vol-value">{isMuted ? '0%' : `${volume}%`}</span>
        </div>

        <div className="music-panel__footer">
          <span className="music-panel__status" role="status">
            {statusMessage}
          </span>
          {hasError && (
            <a
              href={currentTrack.url}
              target="_blank"
              rel="noopener noreferrer"
              className="music-panel__fallback"
              tabIndex={isOpen ? 0 : -1}
            >
              Open on YouTube
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        className={`music-fab ${isOpen ? 'is-open' : ''} ${isPlaying ? 'is-playing' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close music player' : 'Open music player'}
        aria-expanded={isOpen}
        aria-controls="music-player-panel"
        title="Background Music"
      >
        <span className="music-fab__icon" aria-hidden="true">🎵</span>
      </button>
    </div>
  );
}

export default MusicPlayer;
