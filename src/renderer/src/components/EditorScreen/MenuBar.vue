<script async setup lang="ts">
import { Menu } from 'electron';
import { onMounted, ref } from 'vue';

const menu = window.core.win.getMenuContent();

const data = ref<Menu | null>(null);

onMounted(async () => {
  data.value = await menu;
});
</script>

<template>
  <Suspense>
    <div v-if="data" :class="$style.bseMenuBar">
      <span v-for="i in data?.items" :key="i.label">{{ i.label }}</span>
    </div>
  </Suspense>
</template>

<style lang="less" module>
.bseMenuBar {
  width: calc(100% - 20px);
  height: 22px;
  // background: #000;

  display: flex;
  align-items: center;

  font-weight: 400;
  font-size: 10pt;
  gap: 10px;
  padding: 0 10px;
}

.bseMenuBar div {
  height: 100%;
  text-align: center;
  padding: 0 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  transition: all 0.2s ease;
}

.bseMenuBar div:hover {
  background-color: rgba(255, 255, 255, 0.26);
}
</style>
