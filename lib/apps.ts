export interface App {
  name: string;
  tagline: string;
  url: string;
  /** Shade behind the copy. Text on it is white, so keep it dark. */
  color: string;
  /** Button and progress bar. The button text is dark, so keep it light. */
  accent: string;
  icon: { src: string; onWhite?: boolean };
  /** White SVG of the name, drawn to FishTurny's proportions. Without one, the name is set as text. */
  wordmark?: string;
  /** Weight and spacing of the name when set as text. */
  nameStyle?: { weight: number; letterSpacing: string };
  /** `position` and `tallPosition` are object-position values; `tallPosition` is for portrait phones and tablets. */
  photo: {
    src: string;
    width: number;
    height: number;
    position: string;
    tallPosition?: string;
  };
  screenshot: { src: string; width: number; height: number; alt: string };
}

export const apps: App[] = [
  {
    name: "FishTurny",
    tagline:
      "Create a full-featured fishing tournament in minutes, with a live leaderboard.",
    url: "https://fishturny.com",
    color: "#1c4425",
    accent: "#c7ef00",
    icon: { src: "/fishturny-logo.svg", onWhite: true },
    wordmark: "/apps/fishturny-wordmark.svg",
    photo: {
      src: "/apps/drone.webp",
      width: 2560,
      height: 1440,
      position: "50% 54%",
      tallPosition: "69% 50%",
    },
    screenshot: {
      src: "/apps/fishturny-leaderboard.webp",
      width: 800,
      height: 1738,
      alt: "FishTurny app showing a live tournament leaderboard with catch photos",
    },
  },
  {
    name: "TackleBoxApp",
    tagline: "Organize tackle like a pro!",
    url: "https://tackleboxapp.com",
    color: "#223f3a",
    accent: "#f2c96e",
    icon: { src: "/apps/tacklebox-icon.webp" },
    // Matches the name in the header of tackleboxapp.com.
    nameStyle: { weight: 900, letterSpacing: "0" },
    photo: {
      src: "/apps/lures.webp",
      width: 1440,
      height: 879,
      position: "50% 75%",
    },
    screenshot: {
      src: "/apps/tacklebox-screen.webp",
      width: 640,
      height: 1391,
      alt: "TackleBoxApp showing tackle sorted into groups",
    },
  },
];
