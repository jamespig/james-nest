export default defineAppConfig({
  ui: {
    colors: {
      primary: "rose",
      secondary: "cyan",
      success: "lime",
      info: "blue",
      warning: "yellow",
      error: "red",
      neutral: "zinc",
    },
    prose: {
      pre: {
        slots: {
          base: "bg-zinc-200",
        }
      },
      code: {
        variants: {
          color: {
            neutral: "bg-zinc-200",
          },
        },
      },
    },
  },
});
