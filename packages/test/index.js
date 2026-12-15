import { ref, effectWatch, reactive } from '../core/index.js'

// let a = ref(10);

// let b = 0;

// effectWatch(()=>{
//     b = a.value;
//     console.log('b', b);
// })

// a.value += 10
// console.log('+++++++++++++++++++++++')

let user = reactive({age:10})
let nextAge = 0;

effectWatch(()=>{
    nextAge = user.age;
    console.log('nextAge', nextAge);
})

user.age += 10