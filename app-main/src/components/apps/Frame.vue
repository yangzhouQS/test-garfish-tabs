<template>
  <div id="frame" class="page-view">
    <h1>父应用顶部</h1>
    <el-button
        type="danger"
      @click="changeMenu(item.url)"
      :key="item.url"
      v-for="item in menuList"
    >
      {{ item.name }}
    </el-button>
    <div id="subApp"></div>
  </div>
</template>
<script setup lang="ts">
//  import {useRouter} from 'vue-router'
// const router = useRouter()
const menuList = [
  {
    name: "appVue3子应用",
    url: "/app-vue3/home",
  },
  {
    name: "appUser-用户子应用",
    url: "/app-vue3-user",
  },
];
const baseUrl = "/apps";
const changeMenu = (url: string) => {
  if (window.Garfish) {
    window.Garfish.router.push({ path: `${baseUrl}${url}`, basename: "/" });
    //  router.push(`${baseUrl}${url}`)
  }
};
</script>
