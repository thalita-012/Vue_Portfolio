<template>
    <h1>404</h1>
    <p>Not Found</p>
    <button @click="backhome">Back</button>
</template>
<script setup>
import { useRoute, useRouter } from 'vue-router';
const router = useRouter();
const backhome = () => {
  router.push({ name: 'homepage' });
};

</script>