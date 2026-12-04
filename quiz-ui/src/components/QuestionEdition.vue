<script setup>
import { ref } from 'vue';

const props = defineProps({
  question: {
    type: Object,
    default: null,
  },
  defaultPosition: {
    type: Number,
    default: 1,
  },
});

const emit = defineEmits(['save', 'cancel']);

// Copie locale profonde pour ne jamais muter directement la prop
const localQuestion = ref(
  props.question
    ? JSON.parse(JSON.stringify(props.question))
    : {
        position: props.defaultPosition,
        title: '',
        text: '',
        image: '',
        possibleAnswers: [
          { text: '', isCorrect: true },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
        ],
      }
);

function setCorrectAnswer(selectedIndex) {
  localQuestion.value.possibleAnswers.forEach((ans, idx) => {
    ans.isCorrect = idx === selectedIndex;
  });
}

function submitForm() {
  emit('save', localQuestion.value);
}
</script>

<template>
  <div class="admin-card">
    <h2 class="fw-bold mb-4">
      {{ localQuestion.id ? 'Modifier la question' : 'Nouvelle question' }}
    </h2>

    <form @submit.prevent="submitForm">
      <div class="row mb-3">
        <div class="col-md-3">
          <label class="form-label fw-semibold">Position</label>
          <input
            type="number"
            min="1"
            v-model.number="localQuestion.position"
            class="form-control"
            required
          />
        </div>
        <div class="col-md-9">
          <label class="form-label fw-semibold">Titre</label>
          <input
            type="text"
            v-model="localQuestion.title"
            class="form-control"
            placeholder="Ex: Mème classique"
            required
          />
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Intitulé de la question</label>
        <input
          type="text"
          v-model="localQuestion.text"
          class="form-control"
          placeholder="Posez votre question ici..."
          required
        />
      </div>

      <div class="mb-4">
        <label class="form-label fw-semibold">Image (URL ou Base64 — Chapitre 8)</label>
        <input
          type="text"
          v-model="localQuestion.image"
          class="form-control"
          placeholder="https://... ou data:image/..."
        />
        <img
          v-if="localQuestion.image"
          :src="localQuestion.image"
          alt="Aperçu"
          class="mt-2 rounded"
          style="max-height: 150px"
        />
      </div>

      <div class="mb-4">
        <label class="form-label fw-semibold d-block mb-2">
          Réponses (cochez la bonne réponse)
        </label>
        <div
          v-for="(ans, idx) in localQuestion.possibleAnswers"
          :key="idx"
          class="input-group mb-2"
        >
          <div class="input-group-text">
            <input
              type="radio"
              name="correctAnswer"
              :checked="ans.isCorrect"
              @change="setCorrectAnswer(idx)"
            />
          </div>
          <input
            type="text"
            v-model="ans.text"
            class="form-control"
            :placeholder="'Réponse ' + (idx + 1)"
            required
          />
        </div>
      </div>

      <div class="d-flex justify-content-end gap-2">
        <button type="button" class="btn btn-outline-secondary" @click="emit('cancel')">
          Annuler
        </button>
        <button type="submit" class="btn btn-primary save-btn">Sauvegarder</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.admin-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.75rem;
}

.save-btn {
  background-color: #6c2bd9;
  border-color: #6c2bd9;
  font-weight: 600;
}
</style>
