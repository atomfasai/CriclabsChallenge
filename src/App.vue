<template>
     <Navbar />
    <main class="main-content">
      <Menu/>
      
    </main>
</template>

<script setup>
  import Navbar from './components/Navbar.vue'
  import Menu from './components/Menu.vue'
</script>

<style>

  html, body
  {
    margin: 0;
    padding: 0;
    height: 100%;
    width: 100%;
    background-color: lightgray;
  }

  #app 
  {
    padding: 0;
    margin: 0;
    min-height: 100%;
    min-width: 100%;
    display: flex;
    flex-direction: column;
  }

  .main-content 
  {
    margin-top: 8vh;
    width: 100%;
  }
</style>
