<script setup>
  import { RouterView } from 'vue-router';
  import Header from './components/header.vue';
</script>

<template>
    <Header/>
  <main>
    <RouterView/>
  </main>
  
</template>

<style scoped></style>
