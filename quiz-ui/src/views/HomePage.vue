<script setup>
import { ref, onMounted } from 'vue';
import quizApiService from '@/services/QuizApiService';
import ScoresList from '@/components/ScoresList.vue';

const registeredScores = ref([]);

onMounted(async () => {
  console.log('Home page mounted');
  const response = await quizApiService.getQuizInfo();
  if (response && response.data) {
    registeredScores.value = response.data.scores;
  }
});
</script>

<template>
  <main class="home-container">
    <section class="hero-section">
      <h1>Testez vos connaissances sur Internet Culture & Memes</h1>
      <p class="subtitle">
        Explorez l'évolution du web, des mèmes classiques aux tendances virales
      </p>
      <router-link to="/new-quiz" class="btn btn-primary btn-lg cta-button">
        Démarrer le quiz !
      </router-link>
    </section>

    <ScoresList :scores="registeredScores" />
  </main>
</template>

<style scoped>
.home-container {
  --bg-page: #f8f9fa;
  --text-main: #121212;
  --text-muted: #595959;
  --primary: #6c2bd9;

  min-height: calc(100vh - 60px);
  background-color: var(--bg-page);
  color: var(--text-main);
  padding: 2.5rem 1.5rem;
}

.hero-section {
  text-align: center;
  max-width: 650px;
  margin: 0 auto 3rem auto;
}

.hero-section h1 {
  font-weight: 800;
  margin-bottom: 0.75rem;
}

.subtitle {
  color: var(--text-muted);
  margin-bottom: 1.75rem;
}

.cta-button {
  background-color: var(--primary);
  border-color: var(--primary);
  border-radius: 999px;
  padding: 0.75rem 2rem;
  font-weight: 600;
  color: #ffffff !important;
}

.cta-button:hover {
  opacity: 0.92;
  background-color: var(--primary);
  border-color: var(--primary);
}
</style>
