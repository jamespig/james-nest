export default defineAppConfig({
  ui: {
    colors: {
      primary: "signal",
      secondary: "ink",
      success: "green",
      info: "blue",
      warning: "yellow",
      error: "red",
      neutral: "paper",
    },
    prose: {
      pre: {
        slots: {
          base: "bg-neutral-900 text-neutral-50",
        }
      },
      code: {
        variants: {
          color: {
            neutral: "bg-elevated",
          },
        },
      },
    },
  },
});
