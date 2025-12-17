<script setup>
    import Book from '@/components/book.vue';
    import { ref, onMounted } from 'vue';
    import bookForm from '@/components/bookForm.vue';

    const books = ref ([])

    onMounted(() => {
        getBooks();
    })

    const getBooks = async () => {
        try {
            const res = await fetch("https://fritidsintresse-ramverk.onrender.com/books")

            if(res.ok) {
                const data = await res.json();

                books.value = data;
            }
        } catch (error) {
            console.log("There was an error: " + error)
        }
    }

    const deleteBook = async (_id) => {
        try {
            const res = await fetch("https://fritidsintresse-ramverk.onrender.com/books/" + _id, {
                method: "DELETE"
            });

            if(res.ok) {
                getBooks();
                
            }
        } catch (error) {
            console.log("There was an error: " + error)
        }
    }
</script>

<template>
  <h1>Lägg till en bok</h1>
    <bookForm @update-books="getBooks"/>
<h2>Mina böcker</h2>
    <Book v-for="book in books" :book="book" :key="book._id" @delete-book="deleteBook"/>
</template>

<style scoped>
    h1 {
        text-align: center;
    }

    h2 {
        text-align: center;
    }
</style>