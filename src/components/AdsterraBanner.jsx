"use client";

import { useEffect, useRef } from "react";

const BANNER_UNITS = {
  "320x50": { key: "9b944954c2e774f2d7383ca90cf613d3", width: 320, height: 50 },
  "468x60": { key: "b7bccd8c60e541cfe4db8161cc3df309", width: 468, height: 60 },
  "160x300": { key: "5c1c1ab07fbcb50d47ba01ec0c2dcac8", width: 160, height: 300 },
  "728x90": { key: "7841b38fd2c2f6376b57d93481f16103", width: 728, height: 90 },
};

export default function AdsterraBanner({
  unit = "320x50",
  mobileUnit,
  desktopUnit,
  breakpoint = 768,
  className = "",
}) {
  const adRef = useRef(null);
  const isDevelopment = process.env.NODE_ENV === "development";
  const mobileAd = BANNER_UNITS[mobileUnit || unit];
  const desktopAd = BANNER_UNITS[desktopUnit || unit];

  if (!mobileAd || !desktopAd) {
    throw new Error("AdsterraBanner received an unsupported banner size.");
  }

  useEffect(() => {
    const adContainer = adRef.current;
    const activeAd = window.matchMedia(`(min-width: ${breakpoint}px)`).matches
      ? desktopAd
      : mobileAd;
    if (!adContainer) return;

    if (isDevelopment) return;

    window.atOptions = { ...activeAd, format: "iframe", params: {} };

    const script = document.createElement("script");
    script.src = `https://bauval.org/22/${activeAd.key}`;
    script.async = true;
    script.dataset.cfasync = "false";
    script.onerror = () => {
      console.error("Adsterra banner failed to load.");
    };
    adContainer.appendChild(script);

    return () => {
      script.remove();
      adContainer.replaceChildren();
      if (window.atOptions?.key === activeAd.key) {
        delete window.atOptions;
      }
    };
  }, [breakpoint, desktopAd, isDevelopment, mobileAd]);

  return (
    <div
      aria-label={isDevelopment ? "Ad preview" : "Advertisement"}
      className={`adsterra-banner adsterra-banner--${breakpoint} relative flex shrink-0 items-center justify-center overflow-hidden ${className}`}
      ref={adRef}
      role="complementary"
      style={{
        "--ad-desktop-height": `${desktopAd.height}px`,
        "--ad-desktop-width": `${desktopAd.width}px`,
        "--ad-mobile-height": `${mobileAd.height}px`,
        "--ad-mobile-width": `${mobileAd.width}px`,
      }}
    >
      {isDevelopment && (
        <span className="flex h-full w-full items-center justify-center border border-dashed border-slate-600 text-center text-xs font-bold uppercase tracking-widest text-slate-500">
          Adsterra {mobileAd.width} × {mobileAd.height} mobile / {desktopAd.width} × {desktopAd.height} desktop
        </span>
      )}
    </div>
  );
}
