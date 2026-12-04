<script setup>
import { ref, onMounted } from 'vue';
import quizApiService from '@/services/QuizApiService';
import QuestionsList from '@/components/QuestionsList.vue';
import QuestionAdminDisplay from '@/components/QuestionAdminDisplay.vue';
import QuestionEdition from '@/components/QuestionEdition.vue';

const token = ref(window.localStorage.getItem('adminToken') || '');
const password = ref('');
const loginError = ref('');

// 'list' | 'display' | 'edit'
const adminMode = ref('list');
const questions = ref([]);
const selectedQuestion = ref(null);

onMounted(async () => {
  if (token.value) {
    await loadAllQuestions();
  }
});

async function handleLogin() {
  loginError.value = '';
  const response = await quizApiService.login(password.value);
  if (response && response.data && response.data.token) {
    token.value = response.data.token;
    window.localStorage.setItem('adminToken', token.value);
    password.value = '';
    await loadAllQuestions();
  } else {
    loginError.value = 'Mot de passe incorrect.';
  }
}

function handleLogout() {
  token.value = '';
  window.localStorage.removeItem('adminToken');
  adminMode.value = 'list';
  selectedQuestion.value = null;
}

async function loadAllQuestions() {
  const infoRes = await quizApiService.getQuizInfo();
  const total = infoRes?.data?.size || 0;
  const loaded = [];
  for (let pos = 1; pos <= total; pos++) {
    const qRes = await quizApiService.getQuestion(pos);
    if (qRes && qRes.data) {
      loaded.push(qRes.data);
    }
  }
  questions.value = loaded;
}

function openQuestionDetail(question) {
  selectedQuestion.value = question;
  adminMode.value = 'display';
}

function openCreateForm() {
  selectedQuestion.value = null;
  adminMode.value = 'edit';
}

function openEditForm(question) {
  selectedQuestion.value = question;
  adminMode.value = 'edit';
}

async function handleSaveQuestion(questionData) {
  if (questionData.id) {
    await quizApiService.updateQuestion(questionData.id, questionData, token.value);
  } else {
    await quizApiService.createQuestion(questionData, token.value);
  }
  await loadAllQuestions();
  adminMode.value = 'list';
}

async function handleDeleteQuestion(question) {
  if (!confirm(`Supprimer la question "${question.title}" ?`)) return;
  await quizApiService.deleteQuestion(question.id, token.value);
  await loadAllQuestions();
  adminMode.value = 'list';
}
</script>

<template>
  <main class="admin-container">
    <!-- Écran de connexion si le token est falsy -->
    <section v-if="!token" class="login-card">
      <h1 class="fw-bold mb-3">Administration</h1>
      <p class="text-muted mb-4">Connectez-vous pour gérer les questions du quiz.</p>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label class="form-label fw-semibold">Mot de passe</label>
          <input
            type="password"
            v-model="password"
            class="form-control"
            placeholder="Entrez le mot de passe admin"
            required
          />
        </div>
        <p v-if="loginError" class="text-danger small mb-3">{{ loginError }}</p>
        <button type="submit" class="btn btn-primary w-100 login-btn">Connexion</button>
      </form>
    </section>

    <!-- Interface d'administration si le token est truthy -->
    <section v-else class="admin-workspace">
      <div class="admin-bar">
        <h1 class="fw-bold m-0 fs-4">Gestion du Quiz</h1>
        <button type="button" class="btn btn-outline-danger btn-sm" @click="handleLogout">
          Déconnexion
        </button>
      </div>

      <QuestionsList
        v-if="adminMode === 'list'"
        :questions="questions"
        @select-question="openQuestionDetail"
        @create-question="openCreateForm"
      />

      <QuestionAdminDisplay
        v-else-if="adminMode === 'display'"
        :question="selectedQuestion"
        @back="adminMode = 'list'"
        @edit="openEditForm"
        @delete="handleDeleteQuestion"
      />

      <QuestionEdition
        v-else-if="adminMode === 'edit'"
        :question="selectedQuestion"
        :defaultPosition="questions.length + 1"
        @save="handleSaveQuestion"
        @cancel="adminMode = selectedQuestion ? 'display' : 'list'"
      />
    </section>
  </main>
</template>

<style scoped>
.admin-container {
  min-height: calc(100vh - 60px);
  background-color: #f8f9fa;
  padding: 2.5rem 1.5rem;
}

.login-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  max-width: 420px;
  margin: 2rem auto;
  padding: 2rem;
}

.login-btn {
  background-color: #6c2bd9;
  border-color: #6c2bd9;
  font-weight: 600;
}

.admin-workspace {
  max-width: 780px;
  margin: 0 auto;
}

.admin-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}
</style>
