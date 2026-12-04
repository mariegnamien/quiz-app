<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  currentQuestion: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['click-on-answer']);

const selectedAnswerIndex = ref(null);
const isLocked = ref(false);

// Réinitialise l'état quand une nouvelle question arrive
watch(
  () => props.currentQuestion,
  () => {
    selectedAnswerIndex.value = null;
    isLocked.value = false;
  }
);

function selectAnswer(index) {
  if (isLocked.value) return;
  isLocked.value = true;
  selectedAnswerIndex.value = index;

  // Laisse 1 seconde pour voir le vert/rouge avant de passer à la suite
  setTimeout(() => {
    emit('click-on-answer', index);
  }, 1000);
}

function getAnswerClass(answer, index) {
  if (selectedAnswerIndex.value === null) {
    return '';
  }
  if (answer.isCorrect) {
    return 'answer-correct';
  }
  if (index === selectedAnswerIndex.value && !answer.isCorrect) {
    return 'answer-wrong';
  }
  return 'answer-dimmed';
}
</script>

<template>
  <div class="question-card" v-if="currentQuestion">
    <h2 class="question-title">{{ currentQuestion.title }}</h2>
    <p class="question-text">{{ currentQuestion.text }}</p>

    <div v-if="currentQuestion.image" class="image-wrapper">
      <img :src="currentQuestion.image" :alt="currentQuestion.title" class="question-img" />
    </div>

    <div class="answers-grid">
      <button
        v-for="(answer, index) in currentQuestion.possibleAnswers"
        :key="index"
        type="button"
        class="answer-btn"
        :class="getAnswerClass(answer, index)"
        :disabled="isLocked"
        @click="selectAnswer(index)"
      >
        <span class="answer-letter">{{ String.fromCharCode(65 + index) }}</span>
        <span class="answer-text">{{ answer.text }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.question-card {
  background: var(--bg-card, #ffffff);
  border: 1px solid var(--border, #e5e7eb);
  border-radius: 12px;
  padding: 2rem;
}

.question-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--primary, #6c2bd9);
  margin-bottom: 0.4rem;
}

.question-text {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
}

.image-wrapper {
  margin-bottom: 1.5rem;
  text-align: center;
}

.question-img {
  max-width: 100%;
  max-height: 280px;
  border-radius: 8px;
  object-fit: cover;
}

.answers-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

.answer-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  text-align: left;
  background-color: var(--bg-page, #f8f9fa);
  border: 2px solid var(--border, #e5e7eb);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  font-size: 1rem;
  color: var(--text-main, #121212);
  cursor: pointer;
  transition: all 0.15s ease;
}

.answer-btn:hover:not(:disabled) {
  border-color: var(--primary, #6c2bd9);
  background-color: #f3ebff;
}

.answer-letter {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  background-color: var(--primary, #6c2bd9);
  color: #ffffff;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* États bonne / mauvaise réponse */
.answer-correct {
  background-color: #dcfce7 !important;
  border-color: #16a34a !important;
  color: #14532d !important;
}

.answer-correct .answer-letter {
  background-color: #16a34a;
}

.answer-wrong {
  background-color: #fee2e2 !important;
  border-color: #dc2626 !important;
  color: #7f1d1d !important;
}

.answer-wrong .answer-letter {
  background-color: #dc2626;
}

.answer-dimmed {
  opacity: 0.55;
}
</style>
