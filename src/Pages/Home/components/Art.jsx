import React, { useState } from "react";

/**
 * Shows an image from src/assets when it exists, otherwise the fallback.
 * `src` comes from asset("file-name") (see ../homeAssets.js), so a missing
 * file simply returns undefined and the built-in illustration is used.
 */
export default function Art({ src, alt = "", fallback = null, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return fallback;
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
