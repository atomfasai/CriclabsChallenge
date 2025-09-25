<template>
  <header class="menu">
    <div v-for="item in menuItems" :key="item.name" class="menu-item">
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


    const menuItems = [
        { name: 'Data Mapping', icon: datamapping },
        { name: 'Governance Document', icon: governance },
        { name: 'Employee Awareness', icon: user },
        { name: 'Data Processors', icon: database },
        { name: 'Subject Access Request', icon: key },
        { name: 'Data Breach Register', icon: lock }
    ]
</script>

<style scoped>
    .menu 
    {
        width: 20%;
        height: 50%;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding: 1.5vh;
    }

    .menu-item 
    {
        display: flex;
        align-items: center;
        width: 100%;
        padding: 1.6vh;
        color: black;
        cursor: pointer;
    }

    .menu-item:hover 
    {
        color: green;
        cursor: pointer;
    }

    .pic 
    {
        width: 24px;
        height: 24px;
        margin-right: 0.5rem;
    }

</style>
