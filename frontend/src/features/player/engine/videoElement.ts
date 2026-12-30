import { usePlayer } from "../store/usePlayer";

const _FULL_VOLUME = 100;

let _videoElement: HTMLVideoElement | null = null;

function _watchElement(element: HTMLVideoElement): void {
  const reactTo = {
    timeupdate: () => usePlayer.setState({ seconds: element.currentTime }),
    durationchange() {
      if (Number.isFinite(element.duration)) usePlayer.setState({ durationSeconds: element.duration });
    },
    loadeddata: () => usePlayer.setState({ hasPicture: true }),
    play: () => usePlayer.setState({ isPlaying: true, hasEnded: false }),
    pause: () => usePlayer.setState({ isPlaying: false }),
    waiting: () => usePlayer.setState({ isWaiting: true }),
    playing: () => usePlayer.setState({ isWaiting: false, hasPicture: true, problem: null }),
    canplay: () => usePlayer.setState({ isWaiting: false }),
    ended: () => usePlayer.setState({ isPlaying: false, hasEnded: true }),
  };
  for (const [eventName, listener] of Object.entries(reactTo)) element.addEventListener(eventName, listener);
}

export function videoElement(): HTMLVideoElement {
  if (_videoElement !== null) return _videoElement;
  _videoElement = document.createElement("video");
  _videoElement.playsInline = true;
  _videoElement.preload = "auto";
  _videoElement.className = "film-video size-full object-contain";
  _videoElement.volume = usePlayer.getState().volume / _FULL_VOLUME;
  _watchElement(_videoElement);
  return _videoElement;
}

export function showSubtitles(areShown: boolean): void {
  for (const track of videoElement().textTracks) track.mode = areShown ? "showing" : "hidden";
}

export function changeVolume(volume: number): void {
  videoElement().volume = volume / _FULL_VOLUME;
}
