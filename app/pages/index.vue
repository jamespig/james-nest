<script setup lang="ts">
useHead({
  title: "JamesPig",
  titleTemplate: "%s",
});
</script>

<template>
  <UPageHero
    title="James Wang"
    :ui="{
      root: 'bg-hero-surface border-b-8 border-secondary-400',
      title: 'text-primary-900',
    }"
  >
    <template #description>
      <div class="flex flex-wrap justify-center gap-2">
        <UBadge
          icon="i-lucide-map-pin"
          variant="subtle"
          :ui="{ base: 'bg-primary-700 text-white rounded-none' }"
        >
          Taiwan, Taipei
        </UBadge>
        <UBadge
          icon="i-lucide-code-xml"
          variant="subtle"
          :ui="{ base: 'bg-secondary-400 text-zinc-900 rounded-none' }"
        >
          Frontend Developer
        </UBadge>
      </div>
    </template>
  </UPageHero>
  <UContainer :ui="{ base: 'max-w-lg py-10' }">
    <div class="space-y-4">
      <section>
        <article class="text-neutral-500 space-y-2 mt-2">
          <p class="text-neutral-900">嗨！我是 James，現居台北，前端工程師。</p>
          <p>
            目前專注於探索 <span class="font-bold underline text-neutral-900"
              >前端架構、功能設計、產品思維</span
            >。
          </p>
          <p>
            我喜歡在專案初期一起釐清需求、挑戰假設，
            <span class="font-bold underline text-neutral-900"
              >思考一個產品到底要解決什麼問題</span
            >，以及怎麼用穩定、可維護的方式把它做出來。
          </p>
          <p>
            習慣反思，也常提醒自己回到
            <span class="font-bold underline text-neutral-900">第一性原則</span>
            來看待問題。很多事情對我來說
            <span class="font-bold underline text-neutral-900"
              >不一定只有絕對的對與錯</span
            >
            ，而是會隨著情境、立場與目標產生不同解讀。
          </p>
          <p>
            我喜歡
            <span class="font-bold underline text-neutral-900"
              >透過多方視角去理解一件事</span
            >
            ，讓它從原本單一的結論，慢慢變得更立體。這也是我整理想法、持續學習，並找到成長空間的方式。
          </p>
        </article>
      </section>
      <section>
        <h2>Contact Me</h2>
        <nav aria-label="contact" class="mt-2">
          <ul class="flex flex-wrap gap-1" role="list">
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
                  :ui="{ base: 'bg-white text-primary-700 rounded-none' }"
                >
                  Email
                </UBadge>
              </ULink>
            </li>
          </ul>
        </nav>
      </section>
      <section>
        <h2>Assets</h2>
        <nav aria-label="assets" class="mt-2">
          <ul class="flex flex-wrap gap-1" role="list">
            <li>
              <ULink to="/doc/James_Wang_resume.pdf" target="_blank">
                <UBadge
                  icon="i-lucide-file-text"
                  variant="soft"
                  :ui="{ base: 'bg-secondary-400 text-zinc-900 rounded-none' }"
                >
                  Resume
                </UBadge>
              </ULink>
            </li>
          </ul>
        </nav>
      </section>
    </div>
  </UContainer>
</template>
