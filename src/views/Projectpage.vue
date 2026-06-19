<script setup lang="ts">
import { ref } from 'vue';
import { projectsData } from '../data/projects'; 


const projects = ref(projectsData);


const selectedProject = ref<any>(null);

const openProject = (project: any) => {
  selectedProject.value = project;
  document.body.style.overflow = 'hidden'; 
};

const closeProject = () => {
  selectedProject.value = null;
  document.body.style.overflow = 'auto'; 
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
    >
      <div class="card-content">
        <div class="title">
          <h4>{{ item.title }}</h4>
          <span class="role-subtitle">{{ item.role }}</span>
        </div>
      </div>
      
      <router-link :to="'/project/' + item.id" class="project-card-link">
        View Project Details <span class="arrow">&rarr;</span>
      </router-link> 
    </div>
  </div>
</div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

/* --- LAYOUT WRAPPER MAIN FRAME --- */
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

.intro { 
  margin-bottom: 50px; 
}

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
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #ffffff;
  border-radius: 20px;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 180px;
  box-sizing: border-box;
  transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.project-card:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(34, 139, 230, 0.4);
  box-shadow: 0 20px 40px rgba(34, 139, 230, 0.2);
}

.title h4 {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: #ffffff;
}

.role-subtitle {
  font-size: 14px;
  font-weight: 500;
  color: #a1b1c5;
}


.project-card-link {
  text-decoration: none; 
  margin-top: auto;      
  font-size: 14px;
  color: #228be6;
  font-weight: 600;
  letter-spacing: 0.3px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding-top: 20px;     
  transition: color 0.2s ease;
  align-self: flex-start;
}

.project-card-link .arrow {
  display: inline-block;
  font-size: 16px;
  line-height: 1;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Micro-interactions across elements when the card container is hovered */
.project-card:hover .project-card-link {
  color: #3b9cf0; 
}

.project-card:hover .project-card-link .arrow {
  transform: translateX(5px); /* Smoothly slides the arrow outwards to the right */
}

/* --- RESPONSIVE BREAKPOINTS --- */
@media (max-width: 1024px) {
  .project-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .project-grid { grid-template-columns: 1fr; }
  h2 { font-size: 32px; }
  .container { padding: 60px 5%; }
}
</style>