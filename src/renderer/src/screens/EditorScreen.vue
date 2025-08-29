<script setup lang="ts">
import MenuBar from '../components/EditorScreen/MenuBar.vue';
</script>

<template>
  <div :class="$style.bseMain">
    <MenuBar />
  </div>
</template>

<style lang="less" module>
.bseMain {
  width: 100%;
  height: 100%;
}
</style>
