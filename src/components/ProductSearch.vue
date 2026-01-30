<script setup>
import { ref, watchEffect } from "vue";
import { useRouter } from "vue-router";

const products = ref([]);
const { product } = defineProps(['product']);
const search = ref(product || '');
const router = useRouter();

watchEffect(() => {
  router.replace({
    name: 'product-search',
    query: {
      product: search.value
    }
  });
  
  fetch('/api/products.json')
    .then(response => response.json())
    .then(products => products.value = products.filter(product => product.name.includes(search.value)))
    .then(data => products.value = data);
});
</script>

<template>
  <h1>Products</h1>
  <form>
    <input 
      type="text" 
      name="product" 
      v-model="search" 
      placeholder="Search Product"
    />
  </form>
  
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Price</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="product in products" :key="product.id">
        <td>{{ product.id }}</td>
        <td>{{ product.name }}</td>
        <td>{{ product.price }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
form {
  margin: 20px 0;
}

input {
  padding: 10px;
  width: 300px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

thead {
  background-color: #f5f5f5;
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  font-weight: bold;
  color: #333;
}

tr:hover {
  background-color: #f9f9f9;
}
</style>