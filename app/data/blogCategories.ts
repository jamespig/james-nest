export const blogCategories = ["Frontend"] as const;

export type BlogCategory = (typeof blogCategories)[number];
