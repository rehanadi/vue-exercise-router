<script setup>
</script>

<template>
  <h1>User</h1>
  <header>Header</header>
  
  <ul>
    <li><RouterLink to="/users/profile">Profile</RouterLink></li>
    <li><RouterLink to="/users/order">Order</RouterLink></li>
    <li><RouterLink to="/users/wishlist">Wishlist</RouterLink></li>
  </ul>
  
  <RouterView />
  <footer>Footer</footer>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 20px;
}

li {
  display: inline-block;
}

a {
  text-decoration: none;
  color: #42b983;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

a:hover {
  background-color: #f0f0f0;
}

a.router-link-active {
  font-weight: bold;
  background-color: #42b983;
  color: white;
}
</style>