<template>
  vue-app
  <button @click="handleClick">测试</button>
</template>
<script setup lang="ts">
const handleClick = () => {
  console.log(window);
}
</script>