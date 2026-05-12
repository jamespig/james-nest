<template>
  <UFooter>
    <template #left>
      <NuxtImg
        alt="JamesPig Logo"
        class="h-6 w-auto"
        src="/Jamespig.svg"
      />
    </template>

    <template #right>
      <UButton
        icon="i-simple-icons-instagram"
        color="neutral"
        variant="ghost"
        to="https://www.instagram.com/jamespig3303/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      />
      <UButton
        icon="i-simple-icons-linkedin"
        color="neutral"
        variant="ghost"
        to="https://www.linkedin.com/in/jamespig/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      />
      <UButton
        icon="i-simple-icons-github"
        color="neutral"
        variant="ghost"
        to="https://github.com/jamespig"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      />
    </template>
  </UFooter>
</template>
