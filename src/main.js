import { createApp } from 'vue'
import './style.css'
import Blog from './pages/Blog.vue'
import Main from './pages/Main.vue'
import Catalog from './pages/Catalog.vue'
import Register from './pages/Auth/Register.vue'
import Login from './pages/Auth/Login.vue'

createApp(Login).mount('#app')
