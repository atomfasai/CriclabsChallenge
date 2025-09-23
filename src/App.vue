<template>
  <div id="app">
    <NavBar />
    <div class="body-layout">
      <SideBar />
      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
  import NavBar from './components/NavBar.vue'
  import SideBar from './components/SideBar.vue'
</script>

<style>
  html, body, #app 
  {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
  }

  #app 
  {
    display: flex;
    flex-direction: column;
    height: 100vh;
  }

  .body-layout 
  {
    display: flex;
    flex: 1;
  }

  .content 
  {
    flex: 1;
    background-color: lightgray;
    overflow: auto;
  }
</style>
