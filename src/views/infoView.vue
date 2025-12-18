<script setup></script>

<template>
  <h1>Tankar om Vue</h1>
  <p>Jag tycker att arbetet med vue har gått bra ocg varit lärorikt. 
    Det tar ett tag att välja sig vid arbetssättet, vilka delar man ska
    lägga i komponenter och hur man ska strukturera upp koden med
    template, script och style. Men när man kommer in i arbetssättet tycker 
    jag att det fungerar bra. Speciellt om man tar del av hjälp från forum, 
    kursmaterial och dokumentation. <br>
    <br>För att installera Vue använda jag mig av npm och kommandot
    'npm create vue@latest'. Jag tyckte att den här installationen gick väldigt lätt
    och det var även enkelt att sedan komma igång med projektet när alla mappar redan 
    var skapade och strukturen var satt för applikationen. <br>
    <br> Det som har varit svårast med arbetet är att vänja sig vid arbetssättet och
    att veta hur många komponenter man ska skapa och av vilka delar. För den 
    här applikationen som inte innehåller så mycket känns det rimligt att inte
    ha alltför många komponenter, men för större applikationer kan jag tänka mig att det
    underlättar arbetet mycket. <br>
    <br>Jag hade absolut velat arbeta med Vue mer och lära mig ännu mer. Jag tycker
    att flera aspekter av utvecklingsarbetet har blivit lättare än om man inte skulle
    ha använt ett ramverk, exempelvis att arbeta med en single-page-applikation eller reaktiv data. 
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