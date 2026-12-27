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
