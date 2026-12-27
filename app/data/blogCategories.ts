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
  Frontend: "/images/preview/cover-frontend.svg",
  Backend: "/images/preview/cover-backend.svg",
  "UI/UX": "/images/preview/cover-uiux.svg",
  Product: "/images/preview/cover-product.svg",
  Video: "/images/preview/cover-film.svg",
  Reading: "/images/preview/cover-reading.svg",
  TCG: "/images/preview/cover-tcg.svg",
  Anime: "/images/preview/cover-anime.svg",
  VideoGame: "/images/preview/cover-video-game.svg",
  SystemDesign: "/images/preview/cover-system-design.svg",
  Design: "/images/preview/cover-design.svg",
} as const;

export type BlogCategory = (typeof blogCategories)[number];

export type BlogCategoryImage = (typeof BlogCategoryImages)[keyof typeof BlogCategoryImages];

export const blogCategoryOgBackgrounds = {
  Frontend: "bg-[#FEE5E1]",
  Backend: "bg-[#E2ECFD]",
  "UI/UX": "bg-[#E3E1DE]",
  Product: "bg-[#FFF4F2]",
  Video: "bg-[#FDCCC4]",
  Reading: "bg-[#F2F0EE]",
  TCG: "bg-[#C8DAFB]",
  Anime: "bg-[#FEA79B]",
  VideoGame: "bg-[#A5C1F7]",
  SystemDesign: "bg-[#F3F7FF]",
  Design: "bg-[#FAF8F6]",
} as const satisfies Record<BlogCategory, string>;
