<script setup lang="ts">
</script>

<template>
  <div>
    <router-link to="/">main-page</router-link>
    |
    <router-link to="/home">Home</router-link>
    |
    <router-link to="/todo-list">todo list</router-link>
    |
    <router-link to="/config-demo">ConfigDemo</router-link>
    <router-view/>
  </div>
</template>

<style scoped></style>
