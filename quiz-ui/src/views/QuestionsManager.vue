<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import quizApiService from '@/services/QuizApiService';
import participationStorageService from '@/services/ParticipationStorageService';
import QuestionDisplay from '@/components/QuestionDisplay.vue';

const router = useRouter();

const currentQuestion = ref(null);
const currentQuestionPosition = ref(1);
const totalNumberOfQuestion = ref(0);
const selectedAnswers = ref([]);

onMounted(async () => {
  const quizInfoResponse = await quizApiService.getQuizInfo();
  if (quizInfoResponse && quizInfoResponse.data) {
    totalNumberOfQuestion.value = quizInfoResponse.data.size;
  }
  if (totalNumberOfQuestion.value > 0) {
    await loadQuestionByPosition(currentQuestionPosition.value);
  }
});

async function loadQuestionByPosition(position) {
  const response = await quizApiService.getQuestion(position);
  if (response && response.data) {
    currentQuestion.value = response.data;
  }
}

async function answerClickedHandler(answerIndex) {
  // L'API Flask attend les positions des réponses en base 1 (1, 2, 3, 4)
  selectedAnswers.value.push(answerIndex + 1);

  if (currentQuestionPosition.value < totalNumberOfQuestion.value) {
    currentQuestionPosition.value++;
    await loadQuestionByPosition(currentQuestionPosition.value);
  } else {
    await endQuiz();
  }
}

async function endQuiz() {
  const playerName = participationStorageService.getPlayerName() || 'Anonyme';
  const response = await quizApiService.postParticipation(playerName, selectedAnswers.value);

  if (response && response.data) {
    participationStorageService.saveParticipationScore(response.data.score);
  }
  router.push('/score');
}
</script>

<template>
  <main class="quiz-manager-container">
    <section class="content-wrapper">
      <h1 class="sr-only mb-3 fs-4 fw-bold">
        Question {{ currentQuestionPosition }} / {{ totalNumberOfQuestion }}
      </h1>

      <QuestionDisplay
        v-if="currentQuestion"
        :currentQuestion="currentQuestion"
        @click-on-answer="answerClickedHandler"
      />
    </section>
  </main>
</template>

<style scoped>
.quiz-manager-container {
  --bg-page: #f8f9fa;
  --bg-card: #ffffff;
  --text-main: #121212;
  --text-muted: #595959;
  --primary: #6c2bd9;
  --accent: #fe2c55;
  --border: #e5e7eb;

  min-height: 100vh;
  background-color: var(--bg-page);
  color: var(--text-main);
  padding: 1.5rem;
}

.progress-pill {
  background-color: var(--accent);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
}

.content-wrapper {
  max-width: 720px;
  margin: 0 auto;
}
</style>
