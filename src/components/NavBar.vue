<template>
  <header class="navbar">
    <div class="navbar-content">
        <img :src="logo" alt="Logo" class="logo" />
        PDPA/International School
        <img :src="dropdown" alt="dropdown" class="dropdown" />
    </div>
    <img :src="user" alt="user" class="user" />
  </header>
</template>

<script setup>
    import logo from '../assets/logo.png'
    import dropdown from '../assets/dropdown.png'
    import user from '../assets/user.png'
</script>


<style scoped>
    .navbar 
    {
        display: flex;
        align-items: center;
        background-color: white;
        height: 8vh;
        width: 100%;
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

    .user 
    {
        height: 50%; 
        margin-left: auto;
        padding-right: 5vh;
    }
</style>