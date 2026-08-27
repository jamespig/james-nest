<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
<script setup lang="ts">
import { consoleQuizQuestions } from "./data/consoleQuiz";

useHead({
  title: "JamesPig",
  meta: [{ name: "description", content: "記錄生活的地方。" }],
  link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.svg" }],
});

useSeoMeta({
  ogImage:
    "https://image.jamespig.com/E27E8E3E-D184-4F02-8A07-E19676D431A9_1_105_c.jpeg",
  twitterImage:
    "https://image.jamespig.com/E27E8E3E-D184-4F02-8A07-E19676D431A9_1_105_c.jpeg",
  twitterCard: "summary_large_image",
});

onMounted(() => {
  let currentQuestionIndex = 0;

  const printQuestion = () => {
    const quiz = consoleQuizQuestions[currentQuestionIndex];

    if (!quiz) {
      console.log(
        "%c你已完成全部題目！敬請期待更多題目。",
        "color: #ec003f; background-color: #fcc800; padding: 8px 12px; font-size: 14px; font-weight: bold;",
      );
      return;
    }

    console.log(
      "%c" + quiz.question,
      "color: #ec003f; background-color: #fcc800; padding: 8px 12px; font-size: 14px; font-weight: bold;",
    );
    console.log(
      '%c請複製Answer("你的答案")並將回答取代「你的答案」作答。',
      "color: #ec003f; background-color: #fcc800; padding: 8px 12px; font-size: 12px;",
    );
  };

  const Answer = (answer: string) => {
    const quiz = consoleQuizQuestions[currentQuestionIndex];

    if (!quiz) return;

    const normalizedAnswer = answer.trim().toLowerCase();
    const isCorrect = quiz.answers.some(
      (expectedAnswer) => expectedAnswer.toLowerCase() === normalizedAnswer,
    );

    if (isCorrect) {
      console.log(
        "%c" + quiz.successMessage,
        "color: #ec003f; background-color: #7ccf00; padding: 8px 12px; font-family: monospace; font-size: 12px;",
      );
      if (quiz.successArt) console.log(quiz.successArt);
      currentQuestionIndex += 1;
      printQuestion();
    } else {
      console.log(
        "%c" + quiz.failureMessage,
        "color: #fcc800; background-color: #ec003f; padding: 8px 12px; font-family: monospace; font-size: 12px;",
      );
    }
  };

  Object.assign(window, { Answer });
  printQuestion();
});
</script>
