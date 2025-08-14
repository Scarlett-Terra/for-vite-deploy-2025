import './assets/main.css'  //如果這行註解掉的話就沒有css了

import { createApp } from 'vue'
import App from './App.vue'  // 匯入APP的原件

createApp(App).mount('#app')  // mount = 生成的位置 在index 下方的<div id="app"> </div> 的位置
