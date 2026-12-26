import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export interface RecitationTrack {
  id: string;
  title: string;
  arabicTitle: string;
  durationHint: string;
  url: string;
}

export const OMAR_BIN_DIA_TRACKS: RecitationTrack[] = [
  {
    id: 'al-mulk',
    title: 'Surah Al-Mulk',
    arabicTitle: 'سورة الملك',
    durationHint: '07:42',
    url: 'https://archive.org/download/20240229_20240229_1756/067%20%20%2067%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20-%20Surah%20Al-Mulk.mp3',
  },
  {
    id: 'ar-rahman',
    title: 'Surah Ar-Rahman',
    arabicTitle: 'سورة الرحمن',
    durationHint: '11:02',
    url: 'https://archive.org/download/20240229_20240229_1756/055%20%20%2055%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20-%20Surah%20Ar-Rahman.mp3',
  },
  {
    id: 'al-muzzammil',
    title: 'Surah Al-Muzzammil',
    arabicTitle: 'سورة المزمل',
    durationHint: '05:41',
    url: 'https://archive.org/download/20240229_20240229_1756/073%20%20%2073%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%85%D9%84%20-%20Surah%20Al-Muzzammil.mp3',
  },
  {
    id: 'al-kahf',
    title: 'Surah Al-Kahf',
    arabicTitle: 'سورة الكهف',
    durationHint: '34:53',
    url: 'https://archive.org/download/20240229_20240229_1756/018%20%20%2018%20%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%83%D9%87%D9%81%20-%20Surah%20Al-Kahf.mp3',
  },
];

export const OMAR_BIN_DIA_INFO = {
  reciter: 'Omar Bin Diaa Al-Din',
  surahTitle: 'Surah Al-Mulk · Ar-Rahman · Al-Muzzammil · Al-Kahf',
  archiveUrl: 'https://archive.org/details/20240229_20240229_1756',
  way2QuranUrl: 'https://way2quran.com/quran/reciter/omar-diaa-al-din.html',
};

interface AudioContextValue {
  isPlaying: boolean;
  isLoading: boolean;
  trackLabel: string;
  activeTrackIndex: number;
  isLocalFile: boolean;
  hasAudioError: boolean;
  errorMessage: string;
  currentTime: number;
  duration: number;
  togglePlay: () => void;
  selectTrack: (index: number, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (time: number) => void;
  loadLocalFile: (file: File) => void;
}

const AudioPlayerContext = createContext<AudioContextValue>({
  isPlaying: false,
  isLoading: false,
  trackLabel: 'Surah Al-Mulk',
  activeTrackIndex: 0,
  isLocalFile: false,
  hasAudioError: false,
  errorMessage: '',
  currentTime: 0,
  duration: 0,
  togglePlay: () => {},
  selectTrack: () => {},
  nextTrack: () => {},
  prevTrack: () => {},
  seekTo: () => {},
  loadLocalFile: () => {},
});

export const AudioPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isLocalFile, setIsLocalFile] = useState(false);
  const [src, setSrc] = useState(OMAR_BIN_DIA_TRACKS[0].url);
  const [trackLabel, setTrackLabel] = useState(OMAR_BIN_DIA_TRACKS[0].title);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const pendingPlayRef = useRef(false);

  // Clean up object URL on unmount
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  // Reload audio element whenever src changes and autoplay if requested
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    if (pendingPlayRef.current) {
      pendingPlayRef.current = false;
      setIsLoading(true);
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
          setHasAudioError(false);
        })
        .catch(() => {
          setIsLoading(false);
          setIsPlaying(false);
          setHasAudioError(true);
          setErrorMessage('Stream blocked or unavailable — tap Play again or load an MP3.');
        });
    }
  }, [src]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }

    try {
      setHasAudioError(false);
      setErrorMessage('');
      setIsLoading(true);
      await audio.play();
      setIsPlaying(true);
      setIsLoading(false);
    } catch {
      setIsLoading(false);
      setIsPlaying(false);
      setHasAudioError(true);
      setErrorMessage('Could not stream right now. Try switching Surah or click Load MP3.');
    }
  }, [isPlaying]);

  const selectTrack = useCallback((index: number, autoPlay = true) => {
    const safeIdx =
      ((index % OMAR_BIN_DIA_TRACKS.length) + OMAR_BIN_DIA_TRACKS.length) %
      OMAR_BIN_DIA_TRACKS.length;
    const track = OMAR_BIN_DIA_TRACKS[safeIdx];
    setActiveTrackIndex(safeIdx);
    setIsLocalFile(false);
    setTrackLabel(track.title);
    setHasAudioError(false);
    setErrorMessage('');
    setCurrentTime(0);
    setDuration(0);
    pendingPlayRef.current = autoPlay;

    if (src === track.url) {
      const audio = audioRef.current;
      if (audio && autoPlay) {
        setIsLoading(true);
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setIsLoading(false);
          })
          .catch(() => {
            setIsLoading(false);
            setHasAudioError(true);
          });
      }
      pendingPlayRef.current = false;
      return;
    }

    setSrc(track.url);
  }, [src]);

  const nextTrack = useCallback(() => {
    selectTrack(activeTrackIndex + 1, true);
  }, [activeTrackIndex, selectTrack]);

  const prevTrack = useCallback(() => {
    selectTrack(activeTrackIndex - 1, true);
  }, [activeTrackIndex, selectTrack]);

  const seekTo = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(time)) return;
    audio.currentTime = Math.max(0, Math.min(time, duration || time));
    setCurrentTime(audio.currentTime);
  }, [duration]);

  const loadLocalFile = useCallback((file: File) => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setIsLocalFile(true);
    setTrackLabel(file.name.replace(/\.(mp3|m4a|wav|ogg|aac)$/i, ''));
    setHasAudioError(false);
    setErrorMessage('');
    setCurrentTime(0);
    setDuration(0);
    pendingPlayRef.current = true;
    setSrc(url);
  }, []);

  return (
    <AudioPlayerContext.Provider
      value={{
        isPlaying,
        isLoading,
        trackLabel,
        activeTrackIndex,
        isLocalFile,
        hasAudioError,
        errorMessage,
        currentTime,
        duration,
        togglePlay,
        selectTrack,
        nextTrack,
        prevTrack,
        seekTo,
        loadLocalFile,
      }}
    >
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onPlaying={() => {
          setIsPlaying(true);
          setIsLoading(false);
          setHasAudioError(false);
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setHasAudioError(true);
          setErrorMessage('Audio stream failed to load. Try another Surah or Load MP3.');
        }}
        onEnded={() => {
          if (isLocalFile) {
            setIsPlaying(false);
          } else {
            nextTrack();
          }
        }}
      />
      {children}
    </AudioPlayerContext.Provider>
  );
};

export const useAudioPlayer = () => useContext(AudioPlayerContext);
