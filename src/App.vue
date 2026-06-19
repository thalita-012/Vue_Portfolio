<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import Aboutpage from './views/Aboutpage.vue';
import Homepage from './views/Homepage.vue';
import Projectpage from './views/Projectpage.vue';

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>

<template>
  <div class="app-shell">
    <header class="header-container">
      <div class="logo">
        <a href="#" @click.prevent="scrollToSection('home')" class="logo-link">
          <span class="logo-box">S</span>THALITA
        </a>
      </div>
      
      <nav class="navbar">
        <a href="#home" @click.prevent="scrollToSection('home')" class="nav-link">Home</a>
        <a href="#about" @click.prevent="scrollToSection('about')" class="nav-link">About Me</a>
        <a href="#projects" @click.prevent="scrollToSection('projects')" class="nav-link">Projects</a>
        <button class="nav-btn" @click="scrollToSection('about')">Let's Talk</button>
      </nav>
    </header>

    <main class="content-wrapper">
      <section id="home" class="page-section">
        <Homepage />
      </section>

      <section id="about" class="page-section">
        <Aboutpage />
      </section>

      <section id="projects" class="page-section">
        <Projectpage />
      </section>
    </main>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

/* --- MAIN APPLICATION FRAMEWORK (SHELL) --- */
.app-shell {
  font-family: 'Poppins', sans-serif;
  width: 100vw;
  min-height: 100vh;
  background-color: #040d1a; 
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  overflow-x: hidden;
  scroll-behavior: smooth; /* Enables smooth scrolling on hash anchors */
}

/* --- THE RUNNING HEADER BAR AREA --- */
.header-container {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 8%; 
  box-sizing: border-box;
  position: fixed; /* Changed to fixed so it stays linked to the top on scroll */
  top: 0;
  left: 0;
  z-index: 100;
  background-color: rgba(4, 13, 26, 0.85); /* Frosty backdrop tint blend */
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

/* --- BRANDING / LOGO TEXT TYPOGRAPHY --- */
.logo-link {
  text-decoration: none;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-box {
  background-color: #228be6;
  color: #ffffff;
  padding: 2px 10px;
  border-radius: 4px;
  font-size: 18px;
}

/* --- NAVIGATION LINKS WRAPPER GROUP --- */
.navbar {
  display: flex;
  align-items: center;
  gap: 35px;
}

.nav-link {
  text-decoration: none;
  color: #a1b1c5; 
  font-weight: 500;
  font-size: 15px;
  letter-spacing: 0.5px;
  transition: all 0.25s ease;
  position: relative;
}

.nav-link:hover {
  color: #ffffff;
}

/* Button style at the end of Navbar */
.nav-btn {
  background-color: #228be6;
  color: #ffffff;
  border: none;
  border-radius: 20px;
  padding: 8px 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.nav-btn:hover {
  background-color: #1c7ed6;
}

/* --- INNER DYNAMIC VIEW CONTAINER AREA --- */
.content-wrapper {
  width: 100%;
  flex-grow: 1;
  margin: 0;
  padding: 0;
}

/* --- SECTION VIEW BLOCKS --- */
.page-section {
  width: 100vw;
  min-height: 100vh;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* --- RESPONSIVE ADAPTATIONS --- */
@media (max-width: 768px) {
  .header-container {
    padding: 20px 5%;
    position: relative;
    background-color: #051329;
  }
  
  .navbar {
    gap: 15px;
  }
  
  .nav-link {
    font-size: 14px;
  }
  
  .nav-btn {
    display: none; 
  }
}
</style>