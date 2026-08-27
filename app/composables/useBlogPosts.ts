import { queryCollection } from "#imports";

export function useBlogPosts() {
  return useAsyncData("blog-posts", () =>
    queryCollection("content").order("date", "DESC").all(),
  );
}
