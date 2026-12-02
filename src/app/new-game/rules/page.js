import NewGameRules from "../../../components/NewGameRules";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/new-game/rules",
    title: "How to Play The Hexagon | Five Hearts Games",
    description:
      "Learn the color-matching, heart, scoring, and level progression rules for The Hexagon.",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewGameRulesPage() {
  return <NewGameRules />;
}
