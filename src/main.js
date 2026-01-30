// import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from "vue-router"
import Home from "./components/Home.vue"
import About from "./components/About.vue"
import ProductDetail from "./components/ProductDetail.vue"
import ProductList from "./components/ProductList.vue"
import User from "./components/User.vue"
import UserProfile from "./components/UserProfile.vue"
import UserOrder from "./components/UserOrder.vue"
import UserWishlist from "./components/UserWishlist.vue"
import ProductSearch from "./components/ProductSearch.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: Home,
    },
    {
      path: "/about",
      component: About,
    },
    {
      path: "/products",
      component: ProductList,
    },
    {
      path: "/products/:id(\\d+)", // id number only
      component: ProductDetail,
    },
    {
      path: '/products/search',
      component: ProductSearch,
      name: 'product-search',
      // mengubah props menangkap query string
      props: route => ({
        product: route.query.product
      })
    },
    {
      path: '/users',
      component: User,
      children: [
        {
          path: '',
          component: UserProfile
        },
        {
          path: 'profile',
          component: UserProfile
        },
        {
          path: 'order',
          component: UserOrder
        },
        {
          path: 'wishlist',
          component: UserWishlist
        }
      ]
    }
  ],
})

createApp(App).use(router).mount('#app')
