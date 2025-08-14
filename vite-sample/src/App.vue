<script setup>
// 這裡是JS  
//  檢查路徑 components > HelloWorld.vue
import HelloWorld from './components/HelloWorld.vue'  
import TheWelcome from './components/TheWelcome.vue'

// const a = ref(2);
</script>

<template>
  <!-- 這裡是HTML  -->
  <!--元件 HelloWorld 這header放左側 -->
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

<!--元件 TheWelcome 放右側-->
  <main> 
    <TheWelcome />
  </main>
<!-- <input type="text" v-bind:value="a"> -->
<input type="text" v-model="a"></input>
<h1>{{ a }}</h1>

</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
