
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    // Authentication - Default landing page
    {
      path: '/',
      alias: '/register',
      name: 'register',
      component: () => import('@/pages/auth/Register.vue'),
      meta: {
        title: 'Create an account',
        layout: 'auth',
        guestOnly: true
      }
    },

    // Seller registration
    {
      path: '/seller/register',
      name: 'seller-register',
      component: () => import('@/pages/auth/Register.vue'),
      meta: {
        title: 'Become a Chopinz Seller',
        layout: 'auth',
        guestOnly: true,
        accountType: 'seller'
      }
    },

    // Marketplace homepage
    {
      path: '/home',
      name: 'home',
      component: () => import('../pages/Home.vue'),
      meta: {
        title: 'Shop Local, Shop Everything'
      }
    },

    // Stores
    {
      path: '/store',
      redirect: '/home'
    },

    // Individual seller store
    {
      path: '/store/:seller',
      name: 'store',
      component: () => import('../pages/Store.vue'),
      meta: {
        title: 'Seller Store'
      }
    },

    // Product details
    {
      path: '/store/:seller/product/:id',
      name: 'product',
      component: () => import('../pages/Product.vue'),
      meta: {
        title: 'Product Details'
      }
    },

    // Checkout
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('../pages/Checkout.vue'),
      meta: {
        title: 'Checkout'
      }
    },

    // Order confirmation
    {
      path: '/result',
      name: 'result',
      component: () => import('../pages/Result.vue'),
      meta: {
        title: 'Order Confirmation'
      }
    },

    // Fallback
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],

  scrollBehavior: () => ({
    top: 0
  })
})

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} | Chopinz`
    : 'Chopinz — Shop Local, Shop Everything'
})

export default router
