<script setup>
defineProps({
  question: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['back', 'edit', 'delete']);
</script>

<template>
  <div class="admin-card" v-if="question">
    <div class="detail-top">
      <button type="button" class="btn btn-outline-secondary btn-sm" @click="emit('back')">
        ← Retour à la liste
      </button>
      <div class="action-buttons">
        <button
          type="button"
          class="btn btn-primary btn-sm edit-btn"
          @click="emit('edit', question)"
        >
          Éditer
        </button>
        <button
          type="button"
          class="btn btn-outline-danger btn-sm"
          @click="emit('delete', question)"
        >
          Supprimer
        </button>
      </div>
    </div>

    <span class="pos-pill">Position {{ question.position }}</span>
    <h2 class="mt-2 fw-bold">{{ question.title }}</h2>
    <p class="fs-5 mb-3">{{ question.text }}</p>

    <div v-if="question.image" class="mb-4 text-center">
      <img :src="question.image" :alt="question.title" class="preview-img" />
    </div>

    <h3 class="fs-6 fw-bold text-muted mb-2">Réponses proposées :</h3>
    <ul class="answers-list">
      <li
        v-for="(ans, idx) in question.possibleAnswers"
        :key="idx"
        class="answer-item"
        :class="{ 'is-correct': ans.isCorrect }"
      >
        <span>{{ ans.text }}</span>
        <span v-if="ans.isCorrect" class="badge bg-success">Bonne réponse</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.admin-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.75rem;
}

.detail-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.edit-btn {
  background-color: #6c2bd9;
  border-color: #6c2bd9;
}

.pos-pill {
  background-color: #f3ebff;
  color: #6c2bd9;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
}

.preview-img {
  max-width: 100%;
  max-height: 240px;
  border-radius: 8px;
}

.answers-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.6rem;
}

.answer-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background-color: #f8f9fa;
}

.is-correct {
  background-color: #dcfce7;
  border-color: #16a34a;
  font-weight: 600;
}
</style>
