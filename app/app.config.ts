export default defineAppConfig({
  ui: {
    colors: {
      primary: "violet",
      secondary: "lime",
      success: "green",
      info: "blue",
      warning: "yellow",
      error: "red",
      neutral: "zinc",
    },
    prose: {
      pre: {
        slots: {
          base: "bg-zinc-900",
        }
      },
      code: {
        variants: {
          color: {
            neutral: "bg-zinc-800",
          },
        },
      },
    },
  },
});
