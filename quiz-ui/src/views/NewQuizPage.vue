<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import participationStorageService from '@/services/ParticipationStorageService';

const router = useRouter();
const username = ref('');

function launchNewQuiz() {
  if (!username.value.trim()) {
    return;
  }
  console.log('Launch new quiz with', username.value);
  participationStorageService.savePlayerName(username.value.trim());
  router.push('/questions');
}
</script>

<template>
  <main class="new-quiz-container">
    <section class="form-card">
      <h1>Prêt à jouer ?</h1>
      <p class="form-label">Saisissez votre nom :</p>

      <input
        type="text"
        v-model="username"
        @keyup.enter="launchNewQuiz"
        class="form-control mb-3"
        placeholder="Ex: NyanCoder"
      />

      <button
        type="button"
        @click="launchNewQuiz"
        :disabled="!username.trim()"
        class="btn btn-primary w-100 start-btn"
      >
        Démarrer
      </button>
    </section>
  </main>
</template>

<style scoped>
.new-quiz-container {
  --bg-page: #f8f9fa;
  --bg-card: #ffffff;
  --text-main: #121212;
  --text-muted: #595959;
  --primary: #6c2bd9;
  --border: #e5e7eb;

  min-height: 100vh;
  background-color: var(--bg-page);
  color: var(--text-main);
  padding: 1.5rem;
}

.form-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  max-width: 450px;
  margin: 0 auto;
  padding: 2rem;
}

.form-card h1 {
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 1.25rem;
}

.form-label {
  color: var(--text-muted);
  margin-bottom: 0.5rem;
}

.start-btn {
  background-color: var(--primary);
  border-color: var(--primary);
  font-weight: 600;
  padding: 0.65rem;
  border-radius: 8px;
}

.start-btn:hover:not(:disabled) {
  background-color: var(--primary);
  border-color: var(--primary);
  opacity: 0.92;
}
</style>
