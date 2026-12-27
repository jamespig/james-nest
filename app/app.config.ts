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
      p: { base: "my-4 text-sm leading-[23px]" },
      h2: {
        slots: {
          base: "mt-16 mb-6 flex items-center gap-4 text-sm leading-5 font-semibold tracking-normal after:h-px after:flex-1 after:bg-paper-200",
          link: "min-w-0 text-pretty",
          leading: "top-0",
        },
      },
      h3: {
        slots: { base: "mt-8 mb-3 text-sm leading-5 font-semibold tracking-normal" },
      },
      h4: {
        slots: { base: "mt-6 mb-2 text-sm leading-5 font-medium tracking-normal" },
      },
      ul: { base: "my-4 ps-5 marker:text-muted" },
      ol: { base: "my-4 ps-5 marker:text-muted" },
      li: { base: "my-1 ps-1 leading-[23px] [&>p]:my-1" },
      blockquote: { base: "my-6 border-s-2 border-default ps-4 text-muted not-italic" },
      table: {
        slots: {
          root: "my-6 rounded-lg",
          base: "min-w-[30rem] text-sm leading-[21px]",
        },
      },
      th: { base: "bg-paper-100 px-3 py-2 font-medium" },
      td: { base: "px-3 py-2" },
      pre: {
        slots: {
          root: "my-6 min-w-0 overflow-hidden rounded-[13px] bg-paper-100",
          header: "h-10 gap-2 rounded-none border-0 border-b border-black/8 bg-transparent py-0 pe-12",
          filename: "truncate text-[13px] text-muted",
          copy: "top-1 end-2 size-8 cursor-pointer justify-center rounded-md bg-transparent text-muted shadow-none ring-0 hover:bg-black/5 hover:text-default lg:opacity-100",
          base: [
            "rounded-none border-0 bg-transparent px-4 py-3.5 text-[13px] leading-[1.55] text-[#2b2b2b] [tab-size:2]",
            "[&_.line]:relative [&_.line]:pl-8 [&_.line]:whitespace-pre-wrap [&_.line]:wrap-anywhere",
            "[&_.line]:before:absolute [&_.line]:before:left-0 [&_.line]:before:text-paper-500 [&_.line]:before:content-[attr(line)] [&_.line]:before:select-none",
          ],
        },
      },
      code: {
        base: "inline rounded px-[0.25em] py-[0.12em] text-[0.9em] font-normal wrap-anywhere",
        variants: {
          color: {
            neutral: "border-0 bg-black/5 text-black/75",
          },
        },
      },
    },
  },
});
