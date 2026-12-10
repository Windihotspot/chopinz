<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import logo from "./assets/logo.png";
import { sellers, money } from "./data/catalog";
import { useCart } from "./composables/cart";
import CartDrawer from "./components/CartDrawer.vue";

const route = useRoute();

const marketplace = computed(() => {
  return route.meta.layout === "marketplace";
});

const { open, count, total, toast, message } = useCart();
</script>
<template>
  <v-app
    ><header
      v-if="marketplace"
      class="sticky top-0 z-30 border-b border-green-100 bg-white/95 backdrop-blur"
    >
      <div class="shell flex flex-wrap items-center justify-between gap-3 py-3">
        <router-link :to="{ name: 'home' }"
          ><img :src="logo" alt="Chopinz" class="w-36 sm:w-44"
        /></router-link>
        <nav class="hidden gap-5 md:flex">
          <router-link
            v-for="s in sellers"
            :key="s.id"
            :to="'/store/' + s.id"
            >{{ s.name }}</router-link
          >
        </nav>
        <router-link
          to="/seller/businesses"
          class="text-[#00532D] font-semibold"
          >Sell on Chopinz</router-link
        ><button class="primary" @click="open = true">
          <i class="fa-solid fa-basket-shopping" /> {{ count }} items
          <span class="hidden sm:inline"> · {{ money(total) }}</span>
        </button>
      </div>
    </header>
    <v-main :class="{ '!p-0': !marketplace }"><router-view /></v-main>
    <footer
      v-if="marketplace"
      class="shell border-t border-green-100 py-8 text-sm text-gray-500"
    >
      Chopinz · Shop local. Shop everything.
    </footer>
    <CartDrawer v-if="marketplace" /><v-snackbar
      v-if="marketplace"
      v-model="toast"
      color="primary"
      :timeout="2400"
      >{{ message }}</v-snackbar
    ></v-app
  >
</template>
