<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <header class="app-header">
    <nav class="nav-container">
      <RouterLink to="/" class="brand">Internet Culture Quiz</RouterLink>

      <div class="nav-links">
        <RouterLink to="/" class="nav-item">Accueil</RouterLink>
        <RouterLink to="/admin" class="btn btn-outline-dark btn-sm admin-btn">Admin</RouterLink>
      </div>
    </nav>
  </header>

  <RouterView />
</template>

<style scoped>
.app-header {
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 0.9rem 1.5rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.nav-item {
  color: #595959;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
}

.nav-item:hover,
.nav-item.router-link-exact-active {
  color: #6c2bd9;
}

.admin-btn {
  font-weight: 600;
  border-radius: 6px;
}
</style>
