<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { projectsData } from '../data/projects'; 

const route = useRoute();
const router = useRouter();


const project = computed(() => {
  const projectId = route.params.id;
  return projectsData.find(p => String(p.id) === String(projectId));
});


const handleGoBack = () => {
  router.back(); 
};
</script>

<template>
  <div v-if="project" class="detail-page-wrapper">
    <div class="detail-card animate-popup">
      <button class="close-btn" @click="handleGoBack">&times;</button>
      
      <div class="detail-header">
        <span class="category-badge">{{ project.category }}</span>
        <h3>{{ project.title }}</h3>
        <p class="project-date">{{ project.date }}</p>
      </div>

      <hr class="divider" />

      <div class="detail-body">
        <div class="meta-row">
          <div class="meta-item">
            <label>My Assigned Role</label>
            <p class="role-highlight">{{ project.role }}</p>
          </div>
          
          <div class="meta-item">
            <label>Core Focus Target Area</label>
            <p>{{ project.focus }}</p>
          </div>
        </div>

        <div class="content-group">
          <label>Full Project Description Case Breakdown</label>
          <p class="desc-text">{{ project.longDesc || project.desc }}</p> 
        </div>

        <div class="content-group">
          <label>Frameworks & Tools Utilized</label>
          <div class="skills-wrapper">
            <span v-for="tag in (project.skills || project.tags)" :key="tag" class="skill-pill">
              {{ tag }}
            </span>
          </div>
        </div>
      </div>

      <div class="detail-footer">
        <button class="back-btn" @click="handleGoBack">Back to Projects</button>
      </div>
    </div>
  </div>

  <div v-else class="error-container">
    <p>Project profile not found.</p>
    <button class="back-btn" @click="handleGoBack">Back to Portfolio</button>
  </div>
</template>

<style scoped>

.detail-page-wrapper {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.error-container {
  text-align: center;
  color: white;
  margin-top: 50px;
}

/* --- THE FULL DETAIL PROFILE CONTAINER --- */
.detail-card {
  background-color: #ffffff;
  color: #1a2530;
  width: 100%;
  max-width: 650px;
  border-radius: 24px;
  padding: 40px;
  position: relative;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  box-sizing: border-box;
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 25px;
  background: none;
  border: none;
  font-size: 34px;
  color: #94a3b8;
  cursor: pointer;
  transition: color 0.2s ease;
}

.close-btn:hover { color: #0f172a; }

/* Header Typography Styles */
.detail-header { text-align: left; }

.category-badge {
  color: #228be6;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.detail-header h3 {
  font-size: 32px;
  font-weight: 700;
  color: #0f172a;
  margin: 6px 0;
}

.project-date {
  font-size: 12px;
  color: #64748b;
  font-weight: 600;
  margin: 0;
}

.divider {
  border: 0;
  height: 1px;
  background-color: #f1f5f9;
  margin: 25px 0;
}

/* Body Content Groupings Layout */
.detail-body {
  display: flex;
  flex-direction: column;
  gap: 25px;
  text-align: left;
}

.meta-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

label {
  display: block;
  font-size: 10px;
  text-transform: uppercase;
  color: #94a3b8;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

.meta-item p {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.role-highlight { color: #228be6 !important; }

.desc-text {
  font-size: 14px;
  color: #475569;
  line-height: 1.65;
  margin: 0;
}

/* Skill Badges Wrapper Layout */
.skills-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.skill-pill {
  background-color: #f1f5f9;
  color: #334155;
  font-size: 11px;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 30px;
  border: 1px solid #e2e8f0;
}

/* Footer Section styling */
.detail-footer {
  margin-top: 35px;
}

.back-btn {
  background-color: #f1f5f9;
  color: #475569;
  border: none;
  border-radius: 12px;
  padding: 12px 24px;
  font-size: 13px;
  font-weight: 600;
  width: 100%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}

/* Entry Animation Setup */
.animate-popup {
  animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes scaleUp {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>