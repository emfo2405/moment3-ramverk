<template>
    <article @click="$emit('deleteBook', book._id)">
        <div class="bookPresentation">
        <h3>{{ book.Title }} - {{ book.Author }}</h3>
            <p>Publicerad år  {{ book.Published }}</p>
            <p>Läst: {{ book.Read ? "Ja" : "Nej"}}</p>
            <p>Omdöme: {{ '⭐' .repeat(book.Review) }}</p>
            </div>
    </article>
</template>

<script setup>
    const props = defineProps({
        book: Object
    })

    const emits = defineEmits(["deleteBook"]);
</script>

<style scoped>
.bookPresentation {
    border: 2px solid rgb(94, 72, 51);
    width: 40%;
    margin: 0 auto;
    margin-bottom: 30px;
    padding: 20px;
}


</style>