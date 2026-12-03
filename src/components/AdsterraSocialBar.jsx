"use client";

import { useEffect } from "react";

const AD_KEY = "d0ce5b68ae6c165cb2beb4f988683c07";

export default function AdsterraSocialBar() {
  const isDevelopment = process.env.NODE_ENV === "development";

  useEffect(() => {
    if (isDevelopment) return undefined;

    const script = document.createElement("script");
    script.src = `https://bauval.org/14/${AD_KEY}`;
    script.async = true;
    script.dataset.cfasync = "false";
    script.onerror = () => {
      console.error("Adsterra social bar failed to load.");
    };
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [isDevelopment]);

  return null;
}
