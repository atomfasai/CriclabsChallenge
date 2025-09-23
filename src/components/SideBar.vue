<template>
  <header class="sidebar">
    <div v-for="item in sidebarItems" :key="item.name" class="sidebar-item">
      <img :src="item.icon" :alt="item.name" class="pic" />
      {{ item.name }}
    </div>
  </header>
</template>

<script setup>
    import datamapping from '../assets/datamapping.png'
    import governance from '../assets/governance.png'
    import user from '../assets/user.png'
    import database from '../assets/database.png'
    import key from '../assets/key.png'
    import lock from '../assets/lock.png'


    const sidebarItems = [
        { name: 'Data Mapping', icon: datamapping },
        { name: 'Governance Document', icon: governance },
        { name: 'Employee Awareness', icon: user },
        { name: 'Data Processors', icon: database },
        { name: 'Subject Access Request', icon: key },
        { name: 'Data Breach Register', icon: lock }
    ]
</script>

<style scoped>
    .sidebar 
    {
        position: fixed;
        top: 8vh;
        left: 0;
        width: 20%;
        height: calc(100vh - 8vh);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding: 1rem;
    }

    .sidebar-item 
    {
        display: flex;
        align-items: center;
        width: 100%;
        padding: 0.5rem 0;
        color: black;
        cursor: pointer;
    }

    .pic 
    {
        width: 24px;
        height: 24px;
        margin-right: 0.5rem;
    }
</style>
