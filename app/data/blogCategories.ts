export const blogCategories = ["Frontend", "UI/UX"] as const;

export type BlogCategory = (typeof blogCategories)[number];
