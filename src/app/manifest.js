export default function manifest() {
  return {
    name: "Five Hearts Games",
    short_name: "Five Hearts",
    description:
      "Play free browser games on Five Hearts Games, including Five Hearts Quiz and The Hexagon.",
    start_url: "/",
    display: "standalone",
    background_color: "#090A0F",
    theme_color: "#090A0F",
    icons: [
      {
        src: "/icons/five-hearts-games-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/five-hearts-games-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
