<script setup>
defineProps({
  questions: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['select-question', 'create-question']);
</script>

<template>
  <div class="admin-card">
    <div class="list-header">
      <h2>Liste des questions ({{ questions.length }})</h2>
      <button type="button" class="btn btn-primary create-btn" @click="emit('create-question')">
        + Créer une question
      </button>
    </div>

    <div v-if="questions.length === 0" class="text-muted py-4 text-center">
      Aucune question enregistrée dans le quiz.
    </div>

    <div v-else class="questions-items">
      <div
        v-for="q in questions"
        :key="q.id || q.position"
        class="question-row"
        @click="emit('select-question', q)"
      >
        <span class="pos-badge">#{{ q.position }}</span>
        <div class="q-info">
          <div class="q-title">{{ q.title }}</div>
          <div class="q-text">{{ q.text }}</div>
        </div>
        <span class="view-link">Voir détail →</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.5rem;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.list-header h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
}

.create-btn {
  background-color: #6c2bd9;
  border-color: #6c2bd9;
  font-weight: 600;
}

.question-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.question-row:hover {
  border-color: #6c2bd9;
  background-color: #faf7ff;
}

.pos-badge {
  background-color: #f3ebff;
  color: #6c2bd9;
  font-weight: 700;
  padding: 0.35rem 0.7rem;
  border-radius: 6px;
}

.q-info {
  flex: 1;
}

.q-title {
  font-weight: 700;
  font-size: 0.95rem;
}

.q-text {
  color: #595959;
  font-size: 0.9rem;
}

.view-link {
  color: #6c2bd9;
  font-weight: 600;
  font-size: 0.85rem;
}
</style>
