"use client";
import { useState } from "react";
import Image from "next/image";

interface Props {
  url: string;
  scale?: number;
  screenshotSrc?: string;
}

export default function LiveSitePreview({ url, scale = 0.45, screenshotSrc }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Real screenshot shown instantly while iframe warms up */}
      {screenshotSrc && (
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: loaded ? 0 : 1, pointerEvents: "none" }}
        >
          <Image
            src={screenshotSrc}
            alt="Live site preview"
            fill
            className="object-cover object-top"
            sizes="600px"
            priority
          />
        </div>
      )}

      {/* Live iframe loads in background, crossfades in when ready */}
      <iframe
        src={url}
        title="Live site preview"
        onLoad={() => setLoaded(true)}
        style={{
          width: `${100 / scale}%`,
          height: `${100 / scale}%`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          border: "none",
          pointerEvents: "none",
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.7s ease",
          position: "absolute",
          top: 0,
          left: 0,
        }}
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
}
