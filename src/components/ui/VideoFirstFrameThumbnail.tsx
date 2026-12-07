import { useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';

interface VideoFirstFrameThumbnailProps {
  videoUrl: string;
  title: string;
  className?: string;
}

const thumbnailCache = new Map<string, string>();

/**
 * Automatically extracts a thumbnail image from the first frame of a video via an offscreen canvas.
 * Falls back cleanly to a metadata-preloaded video frame while capturing, and shows a clear
 * fallback message if the video fails to load.
 */
export function VideoFirstFrameThumbnail({
  videoUrl,
  title,
  className = '',
}: VideoFirstFrameThumbnailProps) {
  const [thumbnailDataUrl, setThumbnailDataUrl] = useState<string | null>(
    () => thumbnailCache.get(videoUrl) ?? null
  );
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!videoUrl) {
      setHasError(true);
      return;
    }

    const cached = thumbnailCache.get(videoUrl);
    if (cached) {
      setThumbnailDataUrl(cached);
      setHasError(false);
      return;
    }

    let isCancelled = false;
    setHasError(false);

    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    const cleanup = () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };

    const captureFrame = () => {
      if (isCancelled) return;
      try {
        const width = video.videoWidth;
        const height = video.videoHeight;
        if (!width || !height) return;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(video, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        if (dataUrl && dataUrl.length > 100) {
          thumbnailCache.set(videoUrl, dataUrl);
          setThumbnailDataUrl(dataUrl);
        }
      } catch {
        // If canvas capture is unavailable, the inline <video preload="metadata"> remains visible
      } finally {
        cleanup();
      }
    };

    const handleLoadedMetadata = () => {
      if (isCancelled) return;
      const targetTime =
        Number.isFinite(video.duration) && video.duration > 0.25 ? 0.15 : 0;
      if (targetTime > 0) {
        try {
          video.currentTime = targetTime;
        } catch {
          captureFrame();
        }
      } else {
        captureFrame();
      }
    };

    const handleSeeked = () => {
      captureFrame();
    };

    const handleLoadedData = () => {
      if (video.currentTime === 0 && (!Number.isFinite(video.duration) || video.duration <= 0.25)) {
        captureFrame();
      }
    };

    const handleError = () => {
      if (isCancelled) return;
      setHasError(true);
      cleanup();
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);
    video.src = videoUrl;
    video.load();

    return () => {
      isCancelled = true;
      cleanup();
    };
  }, [videoUrl]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`${title} video unavailable`}
        className={`w-full h-full flex flex-col items-center justify-center gap-2.5 bg-[#141518] px-5 text-center ${className}`}
      >
        <AlertTriangle className="w-7 h-7 text-[#FFB400]" />
        <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-white">
          Video Unavailable
        </p>
        <p className="text-xs font-light text-[#D7E2EA]/65 leading-relaxed">
          Unable to load {title}. Check the video file path or try again later.
        </p>
      </div>
    );
  }

  if (thumbnailDataUrl) {
    return (
      <img
        src={thumbnailDataUrl}
        alt={`${title} first frame preview`}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <video
      src={`${videoUrl}#t=0.15`}
      muted
      playsInline
      preload="metadata"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
