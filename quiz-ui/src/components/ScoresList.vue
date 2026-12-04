<script setup>
defineProps({
  scores: {
    type: Array,
    required: true,
  },
  highlightPlayer: {
    type: String,
    default: '',
  },
});
</script>

<template>
  <section class="leaderboard-card">
    <h2>Meilleurs scores</h2>

    <div v-if="scores.length === 0" class="empty-state">
      Aucun score enregistré pour le moment. Soyez le premier !
    </div>

    <div v-else class="scores-list">
      <div
        v-for="(scoreEntry, index) in scores"
        :key="scoreEntry.date + '-' + scoreEntry.playerName + '-' + index"
        class="score-row"
        :class="{
          'is-current-player': highlightPlayer && scoreEntry.playerName === highlightPlayer,
        }"
      >
        <span class="rank-badge" :class="'rank-' + (index + 1)">{{ index + 1 }}</span>
        <span class="player-name">{{ scoreEntry.playerName }}</span>
        <span class="score-date">{{ scoreEntry.date }}</span>
        <span class="score-value">{{ scoreEntry.score }} pts</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.leaderboard-card {
  background: var(--bg-card, #ffffff);
  border: 1px solid var(--border, #e5e7eb);
  border-radius: 12px;
  max-width: 650px;
  margin: 0 auto;
  padding: 1.5rem;
  text-align: left;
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
  padding: 0.75rem 0.5rem;
  border-bottom: 1px solid var(--border, #e5e7eb);
  border-radius: 8px;
}

.score-row:last-child {
  border-bottom: none;
}

.is-current-player {
  background-color: #f3ebff;
}

.rank-badge {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #e5e7eb;
  color: var(--text-main, #121212);
  font-weight: 700;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.rank-1 {
  background-color: #facc15;
}

.rank-2 {
  background-color: #fe2c55;
  color: #ffffff;
}

.player-name {
  font-weight: 600;
  flex: 1;
  margin-left: 1rem;
}

.score-date {
  color: var(--text-muted, #595959);
  font-size: 0.85rem;
  margin-right: 1.5rem;
}

.score-value {
  font-weight: 700;
}
</style>
