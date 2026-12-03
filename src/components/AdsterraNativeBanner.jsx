"use client";

import { useEffect, useRef } from "react";

const AD_KEY = "ecb889c61a20faeba627ad966a2a7141";
const CONTAINER_ID = `container-${AD_KEY}`;

export default function AdsterraNativeBanner() {
  const adRef = useRef(null);
  const isDevelopment = process.env.NODE_ENV === "development";

  useEffect(() => {
    const container = adRef.current;
    if (isDevelopment || !container) return;

    const script = document.createElement("script");
    script.src = `https://bauval.org/21/${AD_KEY}`;
    script.async = true;
    script.fetchPriority = "high";
    script.dataset.cfasync = "false";
    script.onerror = () => {
      console.error("Adsterra native banner failed to load.");
    };
    container.parentElement.insertBefore(script, container);

    return () => {
      script.remove();
      container.replaceChildren();
    };
  }, [isDevelopment]);

  return (
    <div aria-label="Advertisement" className="w-full" role="complementary">
      {isDevelopment ? (
        <div className="mx-auto flex min-h-24 max-w-xl items-center justify-center border border-dashed border-slate-600 text-xs font-bold uppercase tracking-widest text-slate-500">
          Adsterra native banner preview
        </div>
      ) : (
        <div id={CONTAINER_ID} ref={adRef} />
      )}
    </div>
  );
}
