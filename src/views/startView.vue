<script setup></script>

<template>
   
     <h1>Min hobby</h1>
     <p>Mitt fritidsintresse är att läsa. Jag läser oftast contemporary fiction men 
        gillar nog böcker i de flesta genrer. En av mina favoritförfattare är Sally
        Rooney och en av mina favoritböcker av henne är Normal People. En annan favoritbok jag 
        har är Call Me By Your Name av André Aciman. Just nu läser jag And Away av Bob Mortimer
        som är en samling av historier från komikerns liv. 
     </p>
</template>

<style scoped>
    h1 {
        text-align: center;
    }

    p {
        width: 50%;
        border: 2px solid rgb(94, 72, 51);
        padding: 25px;
        margin: 0 auto;
    }

    @media (max-width: 800px) {
        p{
            width: 70%;
        }
        
    }

        @media (min-width: 1600px) {
        p{
            width: 700px;
        }
        
    }


</style>