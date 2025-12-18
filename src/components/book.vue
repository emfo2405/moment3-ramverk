<template>
    <article>
        <div class="bookPresentation">
        <h3>{{ book.Title }} - {{ book.Author }}</h3>
            <p>Publicerad år  {{ book.Published }}</p>
            <p>Läst: {{ book.Read ? "Ja" : "Nej"}}</p>
            <p>Omdöme: {{ '⭐' .repeat(book.Review) }}</p>

            <button @click="$emit('deleteBook', book._id)">Radera</button>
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
    width: 50%;
    margin: 0 auto;
    margin-bottom: 30px;
    padding: 20px;
}

button {
    padding: 6px;
    border: 2px solid rgb(94, 72, 51);
    border-radius: 10px;
    background-color: blanchedalmond;
}

button:hover {
    cursor: pointer;
    background-color: rgba(231, 189, 189, 1);


}

    @media (max-width: 800px) {
        .bookPresentation {
            width: 80%;
        }
        
    }

        @media (min-width: 1600px) {
        .bookPresentation {
            width: 700px;
        }
        
    }


</style>