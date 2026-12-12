"use client";

import AppShell from "@/components/layout/app-shell";

export default function DashboardPage() {
  return (
    <AppShell>

      {/* HEADER */}
      <div className="mb-6 flex items-end justify-between">

        <div>

          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 mb-3">
            Mission control
          </p>

          <h1 className="text-4xl tracking-[-0.04em] font-medium text-white">
            Dashboard
          </h1>
        </div>

        <div className="text-right">

          <p className="text-xs uppercase tracking-[0.12em] text-zinc-500 mb-2">
            System state
          </p>

          <div className="flex items-center gap-2 justify-end">

            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

            <span className="text-sm text-green-400">
              Operational
            </span>
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-12 gap-5 h-[calc(100vh-11.5rem)]">

        {/* LEFT COLUMN */}
        <div className="col-span-8 flex flex-col gap-5 h-full">

          {/* ACTIVE OPERATIONS */}
          <section className="border border-zinc-800 rounded-3xl bg-zinc-950 p-6">

            <div className="flex items-center justify-between mb-6">

              <div>

                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 mb-2">
                  Active operations
                </p>

                <h2 className="text-2xl tracking-[-0.03em] font-medium">
                  Current activity
                </h2>
              </div>

              <span className="text-sm text-zinc-500">
                3 running
              </span>
            </div>

            <div className="space-y-5">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <span className="text-zinc-400 text-lg">
                    ›
                  </span>

                  <div>

                    <p className="text-sm text-white">
                      Winter campaign upload
                    </p>

                    <p className="text-sm text-zinc-500">
                      Parsing assets and validating structure
                    </p>
                  </div>
                </div>

                <span className="text-sm text-zinc-400">
                  42%
                </span>
              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <span className="text-green-400 text-lg">
                    ✓
                  </span>

                  <div>

                    <p className="text-sm text-white">
                      Duplicate detection
                    </p>

                    <p className="text-sm text-zinc-500">
                      Completed successfully
                    </p>
                  </div>
                </div>

                <span className="text-sm text-green-400">
                  Ready
                </span>
              </div>

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <span className="text-yellow-400 text-lg">
                    !
                  </span>

                  <div>

                    <p className="text-sm text-white">
                      Missing asset views
                    </p>

                    <p className="text-sm text-zinc-500">
                      12 products require side profiles
                    </p>
                  </div>
                </div>

                <span className="text-sm text-yellow-400">
                  Review
                </span>
              </div>
            </div>
          </section>

          {/* RECENT WORKSPACES */}
          <section className="border border-zinc-800 rounded-3xl bg-zinc-950 p-6 flex-1 overflow-hidden">

            <div className="mb-6">

              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 mb-2">
                Workspace activity
              </p>

              <h2 className="text-2xl tracking-[-0.03em] font-medium">
                Recent workspaces
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4">

              {[
                "Spring Collection",
                "Editorial Campaign",
                "Marketplace Export",
                "Retail Batch 04",
              ].map((item) => (

                <div
                  key={item}
                  className="
                    border
                    border-zinc-800
                    rounded-2xl
                    bg-black/40
                    p-5
                    hover:border-zinc-700
                    transition
                    cursor-pointer
                  "
                >

                  <div className="flex items-center justify-between mb-8">

                    <span className="text-zinc-600 text-xl tracking-[-0.08em]">
                      &gt;/
                    </span>

                    <span className="text-xs uppercase tracking-[0.12em] text-zinc-600">
                      Active
                    </span>
                  </div>

                  <p className="text-base text-white mb-2">
                    {item}
                  </p>

                  <p className="text-sm text-zinc-500">
                    Updated 2h ago
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-span-4 flex flex-col gap-5 h-full">

          {/* SYSTEM */}
          <section className="border border-zinc-800 rounded-3xl bg-zinc-950 p-6">

            <div className="mb-6">

              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 mb-2">
                System readiness
              </p>

              <h2 className="text-2xl tracking-[-0.03em] font-medium">
                Infrastructure
              </h2>
            </div>

            <div className="space-y-5">

              {[
                "Upload pipeline online",
                "Queue processing stable",
                "Storage connection healthy",
                "Generation services available",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-4"
                >

                  <span className="text-green-400 text-base">
                    ✓
                  </span>

                  <span className="text-sm text-zinc-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* NOTIFICATIONS */}
          <section className="border border-zinc-800 rounded-3xl bg-zinc-950 p-6 flex-1 overflow-hidden">

            <div className="mb-6">

              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 mb-2">
                Notifications
              </p>

              <h2 className="text-2xl tracking-[-0.03em] font-medium">
                Attention queue
              </h2>
            </div>

            <div className="space-y-5">

              <div className="border border-zinc-800 rounded-2xl p-4">

                <p className="text-sm text-white mb-2">
                  Missing product views detected
                </p>

                <p className="text-sm text-zinc-500">
                  12 assets require additional angles.
                </p>
              </div>

              <div className="border border-zinc-800 rounded-2xl p-4">

                <p className="text-sm text-white mb-2">
                  Upload queue completed
                </p>

                <p className="text-sm text-zinc-500">
                  Marketplace export is ready for review.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}