export const fyl = {
  layout: {
    page:
      "h-screen bg-black text-white overflow-hidden flex flex-col",

    workspace:
      "flex-1 overflow-hidden p-5 flex flex-col",

    grid:
      "flex-1 grid grid-cols-12 gap-5 min-h-0",

    leftColumn:
      "col-span-7 flex flex-col gap-5 min-h-0",

    rightColumn:
      "col-span-5 flex flex-col justify-between min-h-0",
  },

  panels: {
    primary:
      "border border-zinc-800 rounded-3xl bg-zinc-950",

    secondary:
      "border border-zinc-800 rounded-2xl bg-zinc-950",

    dashed:
      "border border-dashed border-zinc-700 rounded-2xl",
  },

  typography: {
    pageTitle:
      "text-2xl font-semibold tracking-[-0.02em]",

    sectionTitle:
      "text-lg font-medium tracking-[-0.01em]",

    cardTitle:
      "text-base font-medium tracking-[-0.01em]",

    body:
      "text-sm text-zinc-300",

    helper:
      "text-sm text-zinc-500",

    label:
      "text-xs uppercase tracking-[0.12em] text-zinc-500",

    status:
      "text-xs uppercase tracking-[0.12em] font-medium",
  },

  status: {
    staging: "text-yellow-400",

    uploading: "text-yellow-400",

    success: "text-green-400",

    failed: "text-red-400",

    idle: "text-zinc-500",
  },

  buttons: {
    primary:
      "w-full py-5 rounded-3xl text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300",

    primaryActive:
      "bg-green-500 text-black hover:opacity-90",

    primaryDisabled:
      "bg-zinc-900 text-zinc-500 cursor-not-allowed",

    secondary:
      "px-4 py-2 rounded-xl border border-zinc-700 hover:border-zinc-500 transition text-xs uppercase tracking-[0.12em]",
  },

  surfaces: {
    intake:
      "border border-dashed border-zinc-700 rounded-2xl px-6 py-16 text-center cursor-pointer hover:border-zinc-500 transition",

    rail:
      "flex gap-2 overflow-x-auto overflow-y-hidden pt-1 pb-1",
  },

  spacing: {
    panelPadding: "p-5",
  },

  assets: {
    thumbnail:
      "min-w-[56px] w-14 h-14 border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900 shrink-0",

    thumbnailImage:
      "w-full h-full object-cover",
  },

  progress: {
    track:
      "w-full h-2 bg-zinc-800 rounded-full overflow-hidden",

    fill:
      "h-full rounded-full transition-all duration-500 bg-green-500",
  },

  navigation: {
    topbar:
      "shrink-0 border-b border-zinc-900 px-8 py-4 flex items-center justify-between",
  },
  interactions: {
    clickable: "cursor-pointer",
  },

};

