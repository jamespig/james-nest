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
  meta: [
    { name: "description", content: "記錄生活的地方。" },
    { name: "theme-color", content: "#FAF8F6" },
  ],
  link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
});

useSeoMeta({
  ogImage:
    "https://image.jamespig.com/jamespig.jpeg",
  twitterImage:
    "https://image.jamespig.com/jamespig.jpeg",
  twitterCard: "summary_large_image",
});

onMounted(() => {
  let currentQuestionIndex = 0;
  const questionStyle =
    "color: #fff; background-color: #E10613; padding: 8px 12px; font-size: 14px; font-weight: bold;";
  const instructionStyle =
    "color: #fff; background-color: #1C1C1C; padding: 8px 12px; font-size: 12px;";
  const successStyle =
    "color: #1C1C1C; background-color: #C8DAFB; padding: 8px 12px; font-family: monospace; font-size: 12px;";
  const failureStyle =
    "color: #fff; background-color: #1C1C1C; padding: 8px 12px; font-family: monospace; font-size: 12px;";

  const printQuestion = () => {
    const quiz = consoleQuizQuestions[currentQuestionIndex];

    if (!quiz) {
      console.log(
        "%c你已完成全部題目！敬請期待更多題目。",
        questionStyle,
      );
      return;
    }

    console.log(
      "%c" + quiz.question,
      questionStyle,
    );
    console.log(
      '%c請複製Answer("你的答案")並將回答取代「你的答案」作答。',
      instructionStyle,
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
        successStyle,
      );
      if (quiz.successArt) console.log(quiz.successArt);
      currentQuestionIndex += 1;
      printQuestion();
    } else {
      console.log(
        "%c" + quiz.failureMessage,
        failureStyle,
      );
    }
  };

  Object.assign(window, { Answer });
  printQuestion();
});
</script>
