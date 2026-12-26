export const blogCategories = [
  "Frontend",
  "Backend",
  "UI/UX",
  "Product",
  "Video",
  "Reading",
  "TCG",
  "Anime",
  "VideoGame",
  "SystemDesign",
  "Design",
] as const;
export const BlogCategoryImages = {
  Frontend: "https://image.jamespig.com/cover-frontend.svg",
  Backend: "https://image.jamespig.com/cover-backend.svg",
  "UI/UX": "https://image.jamespig.com/cover-uiux.svg",
  Product: "https://image.jamespig.com/cover-product.svg",
  Video: "https://image.jamespig.com/cover-video.svg",
  Reading: "https://image.jamespig.com/cover-reading.svg",
  TCG: "https://image.jamespig.com/cover-tcg.svg",
  Anime: "https://image.jamespig.com/cover-anime.svg",
  VideoGame: "https://image.jamespig.com/cover-video-game.svg",
  SystemDesign: "https://image.jamespig.com/cover-system-design.svg",
  Design: "https://image.jamespig.com/cover-design.svg",
} as const;

export type BlogCategory = (typeof blogCategories)[number];

export type BlogCategoryImage = (typeof BlogCategoryImages)[keyof typeof BlogCategoryImages];

export const blogCategoryBackgrounds = {
  Frontend: "bg-signal-100",
  Backend: "bg-ink-100",
  "UI/UX": "bg-paper-200",
  Product: "bg-signal-50",
  Video: "bg-signal-200",
  Reading: "bg-paper-100",
  TCG: "bg-ink-200",
  Anime: "bg-signal-300",
  VideoGame: "bg-ink-300",
  SystemDesign: "bg-ink-50",
  Design: "bg-paper-50",
} as const satisfies Record<BlogCategory, string>;
