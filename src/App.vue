<script setup>
import { computed,onMounted } from "vue";
import { useRoute } from "vue-router";
import logo from "./assets/logo.png";
import { sellers, money } from "./data/catalog";
import { useCart } from "./composables/cart";
import CartDrawer from "./components/CartDrawer.vue";

const route = useRoute();

onMounted(() => {
  console.log({
  browserLocalTime: new Date().toString(),
  browserUTC: new Date().toISOString(),
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
})
})

const marketplace = computed(() => {
  return route.meta.layout === "marketplace";
});

const { open, count, total, toast, message } = useCart();
</script>
<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>
