<template>
    <form @submit.prevent="addBook">

         

        <div class="formContent">
    <label for="title">Titel:</label><br>
    <input type="text" id="title" name="title" placeholder="Boktitel..." v-model="title"><br>

    <label for="author">Författare:</label><br>
    <input type="text" id="author" name="author" placeholder="Författare..." v-model="author"><br>

    <label for="published">Publicerad:</label><br>
    <input type="number" id="published" name="published" placeholder="Publicerad..." v-model.number="published" max="9999"><br>

    <div class="radio">
    <p>Läst:</p>
    <input type="radio" id="true" name="read" :value="true" v-model="read">
    <label for="true">Ja</label>
    <input type="radio" id="false" name="read" :value="false" v-model="read">
    <label for="false">Nej</label><br>
    </div>

    <label for="review">Betyg:</label><br>
    <input type="number" id="review" name="review" placeholder="Betyg..." v-model.number="review" min="0" max="10" step="1"><br>

    <input type="submit" value="Lägg till">
    </div>
    </form>

    <div class="errorDiv">
    <p class="error" v-if="error">{{ error }}</p>
   </div>

    
</template>

<style scoped>
    form {
        background-color: blanchedalmond;
        width: 50%;
        margin: 0 auto;
        border: 2px solid rgb(94, 72, 51);
        border-radius: 10px;
        display: flex;
        justify-content: center;
    }

    .formContent {
        width: 100%;
        max-width: 800px;
        padding: 20px;
    }

    form input[type=text], [type=number]{
        display: block;
        width: 100%;
        padding: 10px;
        border: none;
        border-bottom: 2px solid rgb(94, 72, 51);
        box-sizing: border-box;
        background-color: blanchedalmond;
    }

.radio {
    margin: 8px;
    margin-top: -15px;
}

.radio p{
    margin-bottom: 5px;
}

.radio label {
    padding: 5px;
}

form input[type=submit] {
    padding: 10px;
    display: block;
    margin: 0 auto;
    background-color: blanchedalmond;
    border-radius: 10px;
    border: 2px solid rgb(94, 72, 51);
}

form input[type=submit]:hover {
    background-color: rgb(253, 239, 219);
    cursor: pointer;
    
}

.errorDiv {
    display: flex;
    justify-content: center;
    align-items: center;
    color: rgb(116, 26, 26);
}

    @media (max-width: 800px) {
        form {
            width: 80%;
        }
        
    }

        @media (min-width: 1600px) {
        form {
            width: 700px;
        }
        
    }

</style>

<script setup>
    import {ref} from 'vue';

    const title = ref("");
    const author = ref("");
    const review = ref(null);
    const read = ref("");
    const published = ref(null);
    const error = ref("");
    
    const emits = defineEmits(["updateBooks"]);

    const addBook = async () => {
        if(title.value.length < 1) {
            error.value = "Skriv in en titel";
            return;
        }
        if (author.value.length < 4) {
            error.value = "Skriv in författarens namn";
            return;
        } 

               if (isNaN(published.value) || published.value > 9999 || published.value === null) {
            error.value = "Skriv in ett giltigt år";
            return;
        } 

                if (read.value === "") {
            error.value = "Välj om boken är läst eller inte";
            return;
} 

    if (review.value !== null) {
                if (isNaN(review.value) || review.value < 0 || review.value > 10) {
            error.value = "Skriv in ett betyg mellan 0 och 10";
            return;
    }

        } 

            error.value = "";

            const data = {
                Title: title.value,
                Author: author.value,
                Read: read.value,
                Published: published.value
            }

            if(review.value !== null) {
                data.Review = review.value
            }

            try {
                const res = await fetch("https://fritidsintresse-ramverk.onrender.com/books/", {
                    method: "POST",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify(data)
                })

                if(res.ok) {
                    emits("updateBooks");

                    //Rensa fält i formuläret
                    title.value = "";
                    author.value = "";
                    published.value = null;
                    review.value = null;
                    read.value = "";
                }

            } catch (error) {
                console.log("There was an error: " + error);
            }
        }
    
</script>