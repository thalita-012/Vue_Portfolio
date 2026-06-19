<template>
  <div class="error-screen">
    <div class="cute-box">
      <h1 class="error-code">4(o_o)4</h1>
      <p class="error-message">uh oh, you're lost!</p>
      <button class="back-btn" @click="backhome">Go back home</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const backhome = () => {
  router.push({ name: 'homepage' });
};
</script>

<style scoped>
/* True full-screen overlay */
.error-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #e3f2fd !important; /* Pastel ice blue */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999; /* Sits on top of navbars and wrappers */
  font-family: 'Nunito', 'Quicksand', system-ui, sans-serif;
  margin: 0;
  padding: 20px;
  box-sizing: border-box;
}

.cute-box {
  text-align: center;
  max-width: 400px;
  width: 100%;
}

/* Cute Blue Emoticon 404 */
.error-code {
  font-size: 5.5rem;
  color: #4393da;
  margin: 0 0 10px 0;
  font-weight: 800;
  letter-spacing: -1px;
  line-height: 1;
  animation: jitter 4s ease-in-out infinite;
}

/* Soft gray-blue message */
.error-message {
  font-size: 1.3rem;
  color: #546e7a;
  margin: 0 0 30px 0;
  font-weight: 600;
}

/* Bouncy 3D Pill Button */
.back-btn {
  background-color: #4393da;
  color: white;
  border: none;
  font-size: 1.1rem;
  font-weight: 700;
  padding: 12px 35px;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: 0 5px 0px #2a6fa8;
  transition: all 0.15s ease;
  display: inline-block;
}

.back-btn:hover {
  transform: translateY(2px);
  box-shadow: 0 3px 0px #2a6fa8;
  background-color: #4ea2ed;
}

.back-btn:active {
  transform: translateY(5px);
  box-shadow: 0 0px 0px #2a6fa8;
}

/* Cute idle wobble */
@keyframes jitter {
  0%, 100% { transform: rotate(0deg); }
  33% { transform: rotate(1deg) translateY(-2px); }
  66% { transform: rotate(-1deg) translateY(1px); }
}
</style>