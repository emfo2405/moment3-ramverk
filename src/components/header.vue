<template>
    <header>
        <div class="headerDiv">
            <div class="menuRow">
            <h1>Min bokhylla</h1>

            <button class="menuButton" @click="toggleMenu">Meny</button>
            </div>

            <nav v-bind:class="{open: openMenu}">
                <ul>
                    <li><RouterLink to="/" @click="closeMenu">Startsida</RouterLink></li>
                    <li><RouterLink to="/info" @click="closeMenu">Info</RouterLink></li>
                    <li><RouterLink to="/hobby" @click="closeMenu">Böcker</RouterLink></li>
                </ul>
            </nav>
        </div>
        <img src="/bookheader.jpg"></img>
    </header>
</template>

<script setup>
    import {ref} from 'vue';
    import { RouterLink } from 'vue-router';

    const openMenu = ref(false)

    const toggleMenu = () => {
        openMenu.value = !openMenu.value;
    }

    const closeMenu = () => {
        openMenu.value = false;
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
        padding: 8px;
        border-radius: 5px;
        border: 2px solid blanchedalmond;
        background-color: rgb(94, 72, 51);
        color: white;
        margin: 5px;
        cursor: pointer;
    }

    .menuButton:hover {
        background-color: rgba(121, 94, 70, 1);
    }

        img {
        width: 100%;
        opacity: 0.7;
    }

    @media (max-width: 800px) {
        .menuButton {
            display: block;
        }

        nav {
            display: none;
            width: 100%;
        }

        .headerDiv {
            flex-direction: column;
            align-items: flex-start;
        }

        nav.open {
            display: flex;
            flex-direction: column;
        }

        ul {
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        li {
            margin: 10px;
        }

        .menuRow {
            display: flex;
            justify-content: space-between;
            width: 100%;
        }

    }
</style>