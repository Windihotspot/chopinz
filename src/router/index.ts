
import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '@/services/supabase'
import { phase2Routes } from './phase2'
const auth = {
  layout: 'auth',
  guestOnly: true
}

const seller = {
  layout: 'seller',
  requiresAuth: true
}
const marketplace = {
  layout: 'marketplace'
}
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    // Authentication
    {
      path: '/',
      alias: '/register',
      name: 'register',
      component: () => import('@/pages/auth/Register.vue'),
      meta: {
        ...auth,
        title: 'Create an account'
      }
    },
    {
      path: '/seller/register',
      name: 'seller-register',
      component: () => import('@/pages/auth/Register.vue'),
      meta: {
        ...auth,
        accountType: 'seller',
        title: 'Become a seller'
      }
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/auth/Login.vue'),
      meta: {
        ...auth,
        title: 'Sign in'
      }
    },
    {
      path: '/seller/login',
      name: 'seller-login',
      component: () => import('@/pages/auth/Login.vue'),
      meta: {
        ...auth,
        accountType: 'seller',
        title: 'Seller sign in'
      }
    },

    // Seller workspace
    {
      path: '/seller',
      component: () => import('@/layouts/SellerLayout.vue'),
      meta: seller,

      children: [
        ...phase2Routes,
        {
          path: '',
          redirect: { name: 'seller-businesses' }
        },
        {
          path: 'businesses',
          name: 'seller-businesses',
          component: () =>
            import('@/pages/seller/MyBusinesses.vue')
        },
        {
          path: 'onboarding/:businessId?',
          name: 'seller-onboarding',
          component: () =>
            import('@/pages/seller/onboarding/BusinessOnboarding.vue')
        },
        {
          path: ':businessId/dashboard',
          name: 'seller-dashboard',
          component: () =>
            import('@/pages/seller/Dashboard.vue')
        },
        {
          path: ':businessId/locations',
          name: 'seller-locations',
          component: () =>
            import('@/pages/seller/Locations.vue')
        },
        {
          path: ':businessId/bank-accounts',
          name: 'seller-bank-accounts',
          component: () =>
            import('@/pages/seller/BankAccounts.vue')
        },
        {
          path: ':businessId/settings',
          name: 'seller-settings',
          component: () =>
            import('@/pages/seller/Settings.vue')
        },
        {
          path: ':businessId/team',
          name: 'seller-team',
          component: () =>
            import('@/pages/seller/Team.vue')
        },
        {
          path: ':businessId/verification',
          name: 'seller-verification',
          component: () =>
            import('@/pages/seller/onboarding/VerificationStatus.vue')
        },
        {
          path: 'onboarding/:businessId/status',
          redirect: to => ({
            name: 'seller-verification',
            params: {
              businessId: to.params.businessId
            }
          })
        }
      ]
    },

    // Marketplace
   // Marketplace
{
  path: '/home',
  name: 'home',
  component: () => import('@/pages/Home.vue'),
  meta: {
    ...marketplace,
    title: 'Marketplace'
  }
},
{
  path: '/store',
  redirect: '/home'
},
{
  path: '/store/:seller',
  name: 'store',
  component: () => import('@/pages/Store.vue'),
  meta: {
    ...marketplace,
    title: 'Store'
  }
},
{
  path: '/store/:seller/product/:id',
  name: 'product',
  component: () => import('@/pages/Product.vue'),
  meta: {
    ...marketplace,
    title: 'Product'
  }
},
{
  path: '/checkout',
  name: 'checkout',
  component: () => import('@/pages/Checkout.vue'),
  meta: {
    ...marketplace,
    title: 'Checkout'
  }
},
{
  path: '/result',
  name: 'result',
  component: () => import('@/pages/Result.vue'),
  meta: {
    ...marketplace,
    title: 'Payment Result'
  }
},
{
  path: '/:pathMatch(.*)*',
  redirect: '/'
}
  ],

  scrollBehavior: () => ({ top: 0 })
})

// Authentication guard
router.beforeEach(async (to) => {
  // Allow public pages, including registration and login
  if (!to.meta.requiresAuth) {
    return true
  }

  const { data, error } = await supabase.auth.getSession()

  const session = error ? null : data.session

  // Protect seller routes
  if (!session) {
    return {
      name: 'seller-login',
      query: {
        redirect: to.fullPath
      }
    }
  }

  return true
})

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} | Chopinz`
    : 'Chopinz — Shop Local, Shop Everything'
})

export default router
