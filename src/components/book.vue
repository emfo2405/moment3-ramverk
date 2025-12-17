<template>
    <article @click="$emit('deleteBook')">
        <h2>{{ book.Title }} - {{ book.Author }}</h2>
            <p>{{ book.Published }}</p>
            <p>{{ book.Review }}</p>
            <p>{{ book.Read }}</p>
    </article>
</template>

<script setup>
    const props = defineProps({
        book: Object
    })

    const emits = defineEmits(["deleteBook"]);
</script>