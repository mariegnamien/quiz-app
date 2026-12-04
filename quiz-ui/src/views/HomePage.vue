<script setup>
import { ref, onMounted } from 'vue';
import quizApiService from '@/services/QuizApiService';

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
    <header class="top-bar">
      <span class="brand">Internet Culture Quiz</span>
      <router-link to="/admin" class="btn btn-outline-dark btn-sm">Admin</router-link>
    </header>

    <section class="hero-section">
      <h1>Testez vos connaissances sur Internet Culture & Memes</h1>
      <p class="subtitle">
        Explorez l'évolution du web, des mèmes classiques aux tendances virales
      </p>
      <router-link to="/new-quiz" class="btn btn-primary btn-lg cta-button">
        Démarrer le quiz !
      </router-link>
    </section>

    <section class="leaderboard-card">
      <h2>Meilleurs scores</h2>

      <div v-if="registeredScores.length === 0" class="empty-state">
        Aucun score enregistré pour le moment. Soyez le premier !
      </div>

      <div v-else class="scores-list">
        <div
          v-for="(scoreEntry, index) in registeredScores"
          :key="scoreEntry.date"
          class="score-row"
        >
          <span class="rank-badge" :class="'rank-' + (index + 1)">{{ index + 1 }}</span>
          <span class="player-name">{{ scoreEntry.playerName }}</span>
          <span class="score-date">{{ scoreEntry.date }}</span>
          <span class="score-value">{{ scoreEntry.score }} pts</span>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* Variables modifiables par l'équipe design */
.home-container {
  --bg-page: #f8f9fa;
  --bg-card: #ffffff;
  --text-main: #121212;
  --text-muted: #595959;
  --primary: #6c2bd9;
  --accent: #fe2c55;
  --gold: #facc15;
  --border: #e5e7eb;

  min-height: 100vh;
  background-color: var(--bg-page);
  color: var(--text-main);
  padding: 1.5rem;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 960px;
  margin: 0 auto 3rem auto;
}

.brand {
  font-weight: 700;
  font-size: 1.2rem;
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
}

.cta-button:hover {
  opacity: 0.92;
  background-color: var(--primary);
  border-color: var(--primary);
}

.leaderboard-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  max-width: 650px;
  margin: 0 auto;
  padding: 1.5rem;
}

.leaderboard-card h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.score-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border);
}

.score-row:last-child {
  border-bottom: none;
}

.rank-badge {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #e5e7eb;
  color: var(--text-main);
  font-weight: 700;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.rank-1 {
  background-color: var(--gold);
}

.rank-2 {
  background-color: var(--accent);
  color: #ffffff;
}

.player-name {
  font-weight: 600;
  flex: 1;
  margin-left: 1rem;
}

.score-date {
  color: var(--text-muted);
  font-size: 0.85rem;
  margin-right: 1.5rem;
}

.score-value {
  font-weight: 700;
}
</style>
