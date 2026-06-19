<script setup lang="ts">
import { ref } from 'vue';
import { projectsData } from '../data/projects'; // 👈 Adjust this path to match your file structure

// Connect your external data file straight to the local reactive reference
const projects = ref(projectsData);

// State management for opening the details popup
const selectedProject = ref<any>(null);

const openProject = (project: any) => {
  selectedProject.value = project;
  document.body.style.overflow = 'hidden'; // Lock background viewport scrolling
};

const closeProject = () => {
  selectedProject.value = null;
  document.body.style.overflow = 'auto'; // Unlock background viewport scrolling
};
</script>

<template>
  <div class="container">
    <div class="intro">
      <p class="tag">Professional Journey</p>
      <h2>Projects and experience highlights.</h2>
    </div>

    <div class="project-grid">
      <div 
        v-for="item in projects" 
        :key="item.id" 
        class="project-card"
        @click="openProject(item)"
      >
        <div class="card-content">
          <div class="title">
            <h4>{{ item.title }}</h4>
            <span class="role-subtitle">{{ item.role }}</span>
          </div>
        </div>
        
        <div class="view-more">View Details &rarr;</div>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="selectedProject" class="modal-overlay" @click.self="closeProject">
        <div class="modal-content">
          <button class="close-btn" @click="closeProject">&times;</button>
          
          <div class="modal-header">
            <p class="modal-tag">{{ selectedProject.category }}</p>
            <h3>{{ selectedProject.title }}</h3>
            <p class="modal-date">{{ selectedProject.date }}</p>
          </div>

          <div class="modal-body">
            <div class="info-group">
              <label>Role</label>
              <p class="highlight-text">{{ selectedProject.role }}</p>
            </div>

            <div class="info-group">
              <label>Description</label>
              <p>{{ selectedProject.longDesc }}</p>
            </div>

            <div class="info-group">
              <label>Core Focus</label>
              <p>{{ selectedProject.focus }}</p>
            </div>

            <div class="info-group">
              <label>Technologies</label>
              <div class="skill-tags">
                <span v-for="skill in selectedProject.skills" :key="skill">{{ skill }}</span>
              </div>
            </div>
          </div>
          
          <div class="modal-footer">
            <button class="btn-primary" @click="closeProject">Close Project</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

.container {
  font-family: 'Poppins', sans-serif;
  background: radial-gradient(circle at 50% 30%, #0c2340 0%, #040d1a 100%);
  color: #ffffff;
  width: 100%;
  min-height: 100vh;
  padding: 100px 10%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.intro { margin-bottom: 50px; }

.tag {
  background-color: rgba(34, 139, 230, 0.15);
  color: #3b9cf0;
  display: inline-block;
  padding: 6px 14px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  border-radius: 4px;
  margin-bottom: 16px;
  text-transform: uppercase;
}

h2 {
  font-size: 42px;
  font-weight: 700;
  text-transform: uppercase;
  margin: 0;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  width: 100%;
}

.project-card {
  background-color: #ffffff;
  color: #1a2530;
  border-radius: 20px;
  padding: 40px 30px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 180px;
  transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(34, 139, 230, 0.3);
}

.title h4 {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: #0f172a;
}

.role-subtitle {
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
}

.view-more {
  margin-top: 20px;
  font-size: 13px;
  color: #228be6;
  font-weight: 600;
  text-align: left;
}

/* Modal Popup Window Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(4, 13, 26, 0.85);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  padding: 20px;
}

.modal-content {
  background: #fff;
  width: 100%;
  max-width: 600px;
  border-radius: 24px;
  padding: 40px;
  position: relative;
  color: #1a2530;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 30px 60px rgba(0,0,0,0.5);
  text-align: left;
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 32px;
  cursor: pointer;
  color: #94a3b8;
}

.close-btn:hover { color: #0f172a; }
.modal-header h3 { font-size: 32px; margin: 8px 0; color: #0f172a; }
.modal-tag { color: #228be6; font-weight: 700; font-size: 11px; text-transform: uppercase; }
.modal-date { color: #64748b; font-size: 12px; margin: 0; font-weight: 500; }
.modal-body { margin-top: 25px; }
.info-group { margin-bottom: 25px; }

.info-group label {
  display: block;
  text-transform: uppercase;
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  margin-bottom: 6px;
  letter-spacing: 0.5px;
}

.info-group p { font-size: 15px; line-height: 1.65; color: #334155; margin: 0; }
.highlight-text { color: #228be6 !important; font-weight: 600; }

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 5px;
}

.skill-tags span {
  background: #f1f5f9;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: #334155;
  border: 1px solid #e2e8f0;
}

.btn-primary {
  background: #228be6;
  color: #fff;
  border: none;
  padding: 12px 25px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  margin-top: 10px;
}

.btn-primary:hover { background: #1c7ed6; }

/* Modal Fading System Layer Smooth Animation */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 1024px) {
  .project-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .project-grid { grid-template-columns: 1fr; }
  h2 { font-size: 32px; }
  .container { padding: 60px 5%; }
}
</style>