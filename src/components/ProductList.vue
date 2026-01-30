<script setup>
import { ref, watchEffect } from "vue";
import { useRouter } from "vue-router";

const loaded = ref(false);
const error = ref(false);
const products = ref([]);
const router = useRouter();

watchEffect(() => {
  fetch('/api/products.json')
    .then(res => res.json())
    .then(data => {
      products.value = data;
      loaded.value = true;
    })
    .catch(err => {
      console.error(`Error loading products: ${err}`);
      error.value = true;
    });
});

const goToDetail = (id) => {
  router.push(`/products/${id}`);
};
</script>

<template>
  <div v-if="loaded">
    <h1>Product List</h1>
    <div v-if="products.length > 0" class="product-grid">
      <div 
        v-for="product in products" 
        :key="product.id"
        class="product-card"
        @click="goToDetail(product.id)"
      >
        <h2>{{ product.name }}</h2>
        <p>{{ product.description }}</p>
        <p class="price">Price: ${{ product.price }}</p>
      </div>
    </div>
    <div v-else>
      <p>No products available</p>
    </div>
  </div>
  
  <div v-else-if="error">
    <h1>Error loading products</h1>
  </div>
  
  <div v-else>
    <h1>Loading products...</h1>
  </div>
</template>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
}

.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.product-card h2 {
  margin-top: 0;
  color: #333;
}

.product-card p {
  color: #666;
}

.price {
  font-weight: bold;
  color: #2c3e50;
  font-size: 1.1em;
}
</style>