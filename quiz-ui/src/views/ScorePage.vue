<script setup>
import { ref, computed, onMounted } from 'vue';
import quizApiService from '@/services/QuizApiService';
import participationStorageService from '@/services/ParticipationStorageService';
import ScoresList from '@/components/ScoresList.vue';

const playerName = participationStorageService.getPlayerName() || 'Joueur';
const score = Number(participationStorageService.getParticipationScore() ?? 0);
const registeredScores = ref([]);
const totalQuestions = ref(0);

onMounted(async () => {
  const response = await quizApiService.getQuizInfo();
  if (response && response.data) {
    registeredScores.value = response.data.scores;
    totalQuestions.value = response.data.size;
  }
});

const playerRank = computed(() => {
  const index = registeredScores.value.findIndex(
    (entry) => entry.playerName === playerName && entry.score === score
  );
  return index !== -1 ? index + 1 : null;
});
</script>

<template>
  <main class="score-page-container">
    <section class="result-card">
      <span class="badge-finished">Quiz terminé !</span>
      <h1>Bravo {{ playerName }}</h1>
      <p class="score-display">
        {{ score }} <span class="score-total">/ {{ totalQuestions }}</span>
      </p>
      <p v-if="playerRank" class="rank-info">
        Vous êtes classé <strong>#{{ playerRank }}</strong> au classement général !
      </p>

      <div class="actions">
        <router-link to="/" class="btn btn-primary home-btn"> Retour à l'accueil </router-link>
        <router-link to="/new-quiz" class="btn btn-outline-secondary replay-btn">
          Rejouer
        </router-link>
      </div>
    </section>

    <ScoresList :scores="registeredScores" :highlightPlayer="playerName" />
  </main>
</template>

<style scoped>
.score-page-container {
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

.result-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  max-width: 650px;
  margin: 0 auto 2rem auto;
  padding: 2rem;
  text-align: center;
}

.badge-finished {
  display: inline-block;
  background-color: #f3ebff;
  color: var(--primary);
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  margin-bottom: 0.75rem;
}

.result-card h1 {
  font-size: 1.75rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.score-display {
  font-size: 3rem;
  font-weight: 800;
  color: var(--primary);
  margin: 0.5rem 0;
}

.score-total {
  font-size: 1.5rem;
  color: var(--text-muted);
}

.rank-info {
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.home-btn {
  background-color: var(--primary);
  border-color: var(--primary);
  border-radius: 999px;
  padding: 0.6rem 1.75rem;
  font-weight: 600;
  color: #ffffff !important;
}

.replay-btn {
  border-radius: 999px;
  padding: 0.6rem 1.5rem;
  font-weight: 600;
}
</style>
