import { useState } from "react";

/** Shows an image from /public if it exists, otherwise the fallback component. */
export default function Art({ src, alt = "", fallback, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
