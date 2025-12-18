<template>
    <header>
        <div class="headerDiv">
            <h1>Min bokhylla</h1>

            <button class="menuButton" @click="toggleMenu">Meny</button>

            <nav v-bind:class="{open: openMenu}">
                <ul>
                    <li><RouterLink to="/">Startsida</RouterLink></li>
                    <li><RouterLink to="/info">Info</RouterLink></li>
                    <li><RouterLink to="/hobby">Hobby</RouterLink></li>
                </ul>
            </nav>
        </div>
    </header>
</template>

<script setup>
    import {ref} from 'vue';
    import { RouterLink } from 'vue-router';

    const openMenu = ref(false)

    const toggleMenu = () => {
        openMenu.value = !openMenu.value
    }



</script>

<style scoped>
    .headerDiv {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px;
        background-color: rgb(94, 72, 51);
    }

    h1 {
        margin: 0px;
        color: white;
    }

    ul {
        display: flex;
        list-style-type: none;
        margin: 0;
        padding: 0;
        overflow: hidden;
        gap: 10px;
    }

    ul li a {
        color: white;
        text-align: center;
        padding: 20px 16px;
        text-decoration: none;
    }

    .router-link-active {
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .menuButton {
        display: none;
    }

    @media (max-width: 800px) {
        .menuButton {
            display: block;
        }

        nav {
            display: none;
        }

        nav.open {
            display: block;
        }


    }
</style>