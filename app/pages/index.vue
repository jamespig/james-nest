<script setup lang="ts">
useHead({
  title: "JamesPig",
  titleTemplate: "%s",
});
</script>

<template>
  <div
    class="flex min-h-[calc(100dvh-var(--ui-header-height))] flex-col sm:flex-row"
  >
    <div
      class="flex min-h-18 shrink-0 items-center bg-violet-700 px-4 py-4 sm:w-72 sm:items-start sm:px-5 sm:py-8"
    >
      <div
        class="flex flex-wrap items-baseline gap-x-3 gap-y-1 tracking-wide sm:flex-col sm:gap-y-2"
      >
        <h2 class="w-full font-extrabold text-lime-300 sm:w-auto">JAMES WANG</h2>
        <span class="whitespace-wraping text-xs font-bold text-white">FRONTEND ENGINEER</span>
        <span class="whitespace-nowrap text-xs font-bold text-white">TAIPEI, TAIWAN</span>
      </div>
    </div>
    <div
      class="flex min-w-0 flex-1 items-start justify-center bg-black px-4 py-10 text-zinc-200 sm:px-10"
    >
      <div class="w-full max-w-lg space-y-4 text-start">
        <section>
          <article class="mt-2 space-y-2 text-zinc-200">
            <p>
              目前專注於探索
              <mark class="font-bold box-decoration-clone"
                >前端架構、功能設計、產品思維</mark
              >。
            </p>
            <p>
              我喜歡在專案初期一起釐清需求、挑戰假設，
              <mark class="font-bold box-decoration-clone"
                >思考一個產品到底要解決什麼問題</mark
              >，以及怎麼用穩定、可維護的方式把它做出來。
            </p>
            <p>
              習慣反思，也常提醒自己回到
              <mark class="font-bold box-decoration-clone">第一性原則</mark>
              來看待問題。很多事情對我來說
              <mark class="font-bold box-decoration-clone"
                >不一定只有絕對的對與錯</mark
              >
              ，而是會隨著情境、立場與目標產生不同解讀。
            </p>
            <p>
              我喜歡
              <mark class="font-bold box-decoration-clone"
                >透過多方視角去理解一件事</mark
              >
              ，讓它從原本單一的結論，慢慢變得更立體。這也是我整理想法、持續學習，並找到成長空間的方式。
            </p>
          </article>
        </section>
      </div>
    </div>
    <aside
      class="shrink-0 bg-violet-700 px-4 py-5 text-white sm:w-72 sm:px-5 sm:py-8"
      aria-label="Contact Information"
    >
      <div class="space-y-2">
        <section>
          <h2 class="font-extrabold tracking-wide text-lime-300">Contact Me</h2>
          <nav aria-label="contact" class="mt-2">
            <ul class="flex flex-wrap justify-start gap-1" role="list">
              <li>
                <ULink to="https://github.com/jamespig" target="_blank">
                  <UBadge
                    icon="i-lucide-github"
                    :ui="{ base: 'bg-zinc-900 text-white rounded-none' }"
                  >
                    GitHub
                  </UBadge>
                </ULink>
              </li>
              <li>
                <ULink to="mailto:james7766646@gmail.com">
                  <UBadge
                    icon="i-lucide-mail"
                    variant="subtle"
                    :ui="{ base: 'bg-white text-rose-500 rounded-none' }"
                  >
                    Email
                  </UBadge>
                </ULink>
              </li>
            </ul>
          </nav>
        </section>
        <section>
          <h2 class="font-extrabold tracking-wide text-lime-300">Assets</h2>
          <nav aria-label="assets" class="mt-2">
            <ul class="flex flex-wrap justify-start gap-1" role="list">
              <li>
                <ULink to="/doc/James_Wang_resume.pdf" target="_blank">
                  <UBadge
                    icon="i-lucide-file-text"
                    variant="soft"
                    :ui="{
                      base: 'bg-secondary-400 text-zinc-900 rounded-none',
                    }"
                  >
                    Resume
                  </UBadge>
                </ULink>
              </li>
            </ul>
          </nav>
        </section>
      </div>
    </aside>
  </div>
</template>
