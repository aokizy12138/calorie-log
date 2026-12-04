<script setup lang="ts">
const meals = ['早餐', '午餐', '晚餐']
</script>

<template>
  <main class="journal">
    <header>
      <h1>卡路里记录</h1>
      <p>按早、午、晚餐整理一天的饮食。</p>
    </header>

    <section aria-labelledby="meals-title">
      <h2 id="meals-title">今日三餐</h2>
      <ul>
        <li v-for="meal in meals" :key="meal">
          <strong>{{ meal }}</strong>
          <span>暂无记录</span>
        </li>
      </ul>
    </section>
  </main>
</template>
