<template>
  <header class="navbar">
    <div class="navbar-content">
        <img :src="logo" alt="Logo" class="logo" />
        <span>PDPA/International School</span>
        <img :src="dropdown" alt="dropdown" class="dropdown" />
    </div>
    <img :src="profilepic" alt="profilepic" class="profilepic" />
  </header>
</template>

<script setup>
    import logo from '../assets/logo.png'
    import dropdown from '../assets/dropdown.png'
    import profilepic from '../assets/profilepic.png'
</script>


<style scoped>
    .navbar {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        z-index: 1000;
        display: flex;
        align-items: center;
        background-color: white;
        height: 8vh;
    }

    .navbar-content 
    {
        padding-left: 2vh;
        display: flex;
        align-items: center;
        height: 100%;
    }

    .logo 
    {
        height: 60%; 
        margin-right: 1vh;
    }

    .dropdown 
    {
        height: 30%; 
        margin-left: 1vh;
    }

    .profilepic 
    {
        height: 55%; 
        margin-left: auto;
        padding-right: 5vh;
    }
</style>