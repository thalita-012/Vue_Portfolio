<script setup lang="ts">
import { computed } from 'vue';
import { useRouter, useRoute, RouterView } from 'vue-router';
import Homepage from './views/Homepage.vue';
import Aboutpage from './views/Aboutpage.vue';
import Projectpage from './views/Projectpage.vue';

const router = useRouter();
const route = useRoute();

// 1. Determine if the user is on the main single-page scrolling experience
const isSinglePageFlow = computed(() => {
  return ['homepage', 'aboutpage', 'projectpage'].includes(route.name as string);
});

// 2. Programmatic navigation helper
const navigateTo = (routeName: string) => {
  router.push({ name: routeName });
};
</script>

<template>
  <div class="app-shell">
    <header class="header-container">
      <div class="logo">
        <a href="/" @click.prevent="navigateTo('homepage')" class="logo-link">
          <span class="logo-box">S</span>THALITA
        </a>
      </div>
      
      <nav class="navbar">
        <a href="/" @click.prevent="navigateTo('homepage')" class="nav-link">Home</a>
        <a href="/about" @click.prevent="navigateTo('aboutpage')" class="nav-link">About Me</a>
        <a href="/project" @click.prevent="navigateTo('projectpage')" class="nav-link">Projects</a>
        <button class="nav-btn" @click="navigateTo('aboutpage')">Let's Talk</button>
      </nav>
    </header>

    <main class="content-wrapper">
      <template v-if="isSinglePageFlow">
        <section id="home" class="page-section">
          <Homepage />
        </section>

        <section id="about" class="page-section">
          <Aboutpage />
        </section>

        <section id="projects" class="page-section">
          <Projectpage />
        </section>
      </template>

      <template v-else>
        <div class="standalone-page-container">
          <RouterView />
        </div>
      </template>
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
}

/* --- THE FIXED HEADER BAR AREA --- */
.header-container {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 8%; 
  box-sizing: border-box;
  position: fixed; 
  top: 0;
  left: 0;
  z-index: 100;
  background-color: rgba(4, 13, 26, 0.75); /* Slight opacity reduction for modern glassmorphism */
  backdrop-filter: blur(16px);             /* Enhanced blurring effect */
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  transition: all 0.3s ease;
}

/* --- BRANDING / LOGO TEXT TYPOGRAPHY --- */
.logo-link {
  text-decoration: none;
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 1.5px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: transform 0.2s ease;
}

.logo-link:hover {
  transform: scale(1.02);
}

.logo-box {
  background: linear-gradient(135deg, #228be6, #1c7ed6); /* Dynamic gradient background */
  color: #ffffff;
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 18px;
  box-shadow: 0 4px 12px rgba(34, 139, 230, 0.25);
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
  transition: color 0.25s ease;
  position: relative;
  padding: 4px 0;
}

/* Modern Sliding Underline Effect on Hover */
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #228be6;
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-link:hover {
  color: #ffffff;
}

.nav-link:hover::after {
  width: 100%;
}

/* --- CTA BUTTON STYLE --- */
.nav-btn {
  background: linear-gradient(135deg, #228be6, #1c7ed6);
  color: #ffffff;
  border: none;
  border-radius: 24px;
  padding: 10px 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(34, 139, 230, 0.2);
  transition: all 0.25s ease;
}

.nav-btn:hover {
  background: linear-gradient(135deg, #1c7ed6, #1864ab);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(34, 139, 230, 0.35);
}

.nav-btn:active {
  transform: translateY(0);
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

/* --- STANDALONE INTERIOR PAGES CONTAINER --- */
.standalone-page-container {
  padding-top: 120px; /* Enhanced headroom clearance for independent components */
  padding-left: 8%;
  padding-right: 8%;
  min-height: 100vh;
  box-sizing: border-box;
}

/* --- RESPONSIVE ADAPTATIONS --- */
@media (max-width: 768px) {
  .header-container {
    padding: 16px 5%;
    background-color: #040d1a;
    backdrop-filter: none;
  }
  
  .navbar {
    gap: 20px;
  }
  
  .nav-link {
    font-size: 14px;
  }
  
  .nav-btn {
    display: none; /* Keeps mobile layout clean */
  }

  .standalone-page-container {
    padding-top: 100px;
    padding-left: 5%;
    padding-right: 5%;
  }
}
</style>