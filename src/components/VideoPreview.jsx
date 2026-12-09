import { useState } from "react";

// Keep the YouTube player and its scripts off the page until the visitor plays it.
export default function VideoPreview({ videoId, title, className }) {
  const [playing, setPlaying] = useState(false);
  if (playing) return <iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
    title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen className={className} />;
  return <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}
    className={`${className} bg-foreground text-white overflow-hidden`}>
    <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" decoding="async" className="w-full h-full object-cover" />
    <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <svg width="68" height="48" viewBox="0 0 68 48"><rect width="68" height="48" rx="12" fill="#c00" /><path d="M27 14v20l18-10z" fill="white" /></svg>
    </span>
  </button>;
}
