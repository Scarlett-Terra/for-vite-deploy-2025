<script setup>  // setup 最大特點是完全沒有return
import { ref } from 'vue';  // 任何方法較入，都必須import 進來 => ref 從 from vue 引入

const num = ref(2);  // ref 目前還沒被定義，用ref 進行import
function clickMe(){
num.value++
};



defineProps({
  msg: {
    type: String,
    required: true,
  },
})


</script>

<template>

<div>
    {{ num }}

    <button type="button" v-on:click="clickMe">點我</button>
</div>


  <div class="greetings">
    <h1 class="green">{{ msg }}</h1>
    <h3>
      You’ve successfully created a project with 9999999
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 1024px) {
  .greetings h1,
  .greetings h3 {
    text-align: left;
  }
}
</style>
