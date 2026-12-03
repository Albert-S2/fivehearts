"use client";

import { useEffect, useRef } from "react";

const AD_KEY = "2e48f562d40bb0d7905fb79db02dda3d";
const AD_SCRIPT_URL = `https://bauval.org/22/${AD_KEY}`;

export default function AdsterraBanner() {
  const adRef = useRef(null);
  const isDevelopment = process.env.NODE_ENV === "development";

  useEffect(() => {
    const adContainer = adRef.current;
    if (isDevelopment || !adContainer) return;

    window.atOptions = {
      key: AD_KEY,
      format: "iframe",
      height: 250,
      width: 300,
      params: {},
    };

    const script = document.createElement("script");
    script.src = AD_SCRIPT_URL;
    script.async = true;
    script.dataset.cfasync = "false";
    script.onerror = () => {
      console.error("Adsterra banner failed to load.");
    };
    adContainer.appendChild(script);

    return () => {
      script.remove();
      adContainer.replaceChildren();
      if (window.atOptions?.key === AD_KEY) {
        delete window.atOptions;
      }
    };
  }, [isDevelopment]);

  return (
    <div
      aria-label={isDevelopment ? "Ad preview" : "Advertisement"}
      className="ad-frame relative flex h-[250px] w-[300px] shrink-0 items-center justify-center overflow-hidden"
      ref={adRef}
      role="complementary"
    >
      {isDevelopment && (
        <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Adsterra 300 × 250 preview
        </span>
      )}
    </div>
  );
}
