<template>
  <div>
    <div v-for="item in todo" :key="item.id" :class="{'completed': item.completed}" data-test="todo-item">
      <p>{{ item.title }}</p>
      <input type="checkbox" v-model="item.completed" data-test="todo-checkbox">
    </div>
    <div>
        <input type="text" v-model="newTodo" placeholder="添加新的任务" data-test="todo-input">
        <button @click="addTodo" data-test="todo-add">添加</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const newTodo = ref('')
const todo = ref([
    {
        id: 1,
        title: '学习vue',
        completed: false,
    },
    {
        id: 2,
        title: '学习vue3',
        completed: false,
    },
])

const addTodo = () => {
    if (newTodo.value.trim() === '') {
        return
    }
    todo.value.push({
        id: todo.value.length + 1,
        title: newTodo.value,
        completed: false,
    })
    newTodo.value = ''
}
</script>