interface SlideBase {
  /** Shown on the thumbnail. */
  name: string;
  tagline: string;
  /** Shade behind the copy. Text on it is white, so keep it dark. */
  color: string;
  /** Button and progress bar. The button text is dark, so keep it light. */
  accent: string;
  /** Weight and spacing of the heading when set as text. */
  nameStyle?: { weight: number; letterSpacing: string };
  /** `position` and `tallPosition` are object-position values; `tallPosition` is for portrait phones and tablets. */
  photo: {
    src: string;
    width: number;
    height: number;
    position: string;
    tallPosition?: string;
  };
}

export interface AppSlide extends SlideBase {
  kind: "app";
  url: string;
  icon: { src: string; onWhite?: boolean };
  /** White SVG of the name, drawn to FishTurny's proportions. Without one, the name is set as text. */
  wordmark?: string;
  screenshot: { src: string; width: number; height: number; alt: string };
}

export interface ServicesSlide extends SlideBase {
  kind: "services";
  headline: string;
  email: string;
  services: { name: string; detail: string }[];
}

export type Slide = AppSlide | ServicesSlide;

export const slides: Slide[] = [
  {
    kind: "app",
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
    kind: "app",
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
  {
    kind: "services",
    name: "Work with me",
    headline: "Your business, made ironclad.",
    tagline:
      "Ready to expand your digital footprint? I design, build and launch everything from landing pages to mobile apps.",
    email: "ironclad@ironcladapps.com",
    services: [
      {
        name: "Websites and mobile apps",
        detail: "Designed and built around your business.",
      },
      {
        name: "AI and automation",
        detail: "Modern features and practical AI to take on routine work.",
      },
      {
        name: "Online presence",
        detail: "Stand out on Google, from search and maps to your business profile and email.",
      },
      {
        name: "Custom solutions",
        detail: "Purpose-built software for anything else.",
      },
    ],
    color: "#1b2831",
    accent: "#dfe7ec",
    photo: {
      src: "/apps/steel-plates.webp",
      width: 1280,
      height: 1240,
      position: "50% 50%",
    },
  },
];
