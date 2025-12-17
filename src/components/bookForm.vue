<template>
    <form>
    <label for="title">Titel:</label>
    <input type="text" id="title" name="title" placeholder="Boktitel...">

    <label for="author">Författare:</label>
    <input type="text" id="author" name="author" placeholder="Författare...">

    <label for="review">Betyg:</label>
    <input type="text" id="review" name="review" placeholder="Betyg...">

    <input type="radio" id="true" name="read" value="true">
    <label for="true">Ja</label>
    <input type="radio" id="false" name="read" value="false">
    <label for="false">Nej</label>

    <label for="published">Publicerad:</label>
    <input type="text" id="published" name="published" placeholder="Publicerad...">

    <input type="submit" value="Lägg till">
    </form>

    <p class="error"></p>

    
</template>