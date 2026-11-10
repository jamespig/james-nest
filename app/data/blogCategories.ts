export const blogCategories = ["Frontend", "Backend", "UI/UX"] as const;

export type BlogCategory = (typeof blogCategories)[number];
