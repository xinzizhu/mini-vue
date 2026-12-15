import { ref, effect } from './node_modules/vue/dist/vue.runtime.esm-browser.js'

let a = ref(10);

let b = 0;

effect(()=>{
    b = a.value;
    console.log('b', b);
})

a.value += 10
console.log('+++++++++++++++++++++++')