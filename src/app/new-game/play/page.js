import NewGamePlayClient from "../../../components/NewGamePlayClient";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/new-game/play",
    title: "The Hexagon Color Match Game | Five Hearts Games",
    description:
      "Memorize a wave of metallic colors, then match the neighboring hexagon triangles to score points.",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewGamePlayPage() {
  return <NewGamePlayClient />;
}
