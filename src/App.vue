
<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import gsap from 'gsap'
import AOS from 'aos'

import AppLoader from '@/components/common/AppLoader.vue'
import { supabase } from '@/services/supabase'

const router = useRouter()
const loading = ref(true)

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function initializeApp() {
  const minimumLoadingTime = delay(1800)

  try {
    await Promise.all([
      router.isReady(),
      supabase.auth.getSession(),
      minimumLoadingTime
    ])
  } catch (error) {
    console.error('Application initialization failed:', error)
    await minimumLoadingTime
  } finally {
    loading.value = false

    await nextTick()
    AOS.refreshHard()
  }
}

function leaveLoader(
  element: Element,
  done: () => void
) {
  if (
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) {
    done()
    return
  }

  gsap.killTweensOf(
    element.querySelectorAll('.cart-group, .shopping-item')
  )

  const timeline = gsap.timeline({
    onComplete: done
  })

  timeline
    .to(element.querySelector('.cart-group'), {
      x: window.innerWidth + 250,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.in'
    })
    .to(element.querySelector('.brand-content'), {
      opacity: 0,
      y: -15,
      duration: 0.35
    }, '-=0.35')
    .to(element, {
      opacity: 0,
      duration: 0.35
    })
}

onMounted(initializeApp)
</script>

<template>
  <v-app>
    <Transition
      :css="false"
      @leave="leaveLoader"
    >
      <AppLoader v-if="loading" />
    </Transition>

    <v-main>
      <router-view v-if="!loading" />
    </v-main>
  </v-app>
</template>
