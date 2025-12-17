<script setup>
    import Book from '@/components/book.vue';
    import { ref } from 'vue';

    const books = ref ([{
        _id: "1",
        Author: "Sally Rooney",
        Title: "Intermezzo",
        Review: 5,
        Read: true,
        Published: 2024
    }, 
    {
                _id: "2",
        Author: "Sally Rooney",
        Title: "Normal People",
        Review: 5,
        Read: true,
        Published: 2017
    }])
</script>

<template>
  <h1>Fritidsintresse</h1>
    <Book v-for="book in books" :book="book" :key="todo._id"/>
</template>

<style scoped></style>