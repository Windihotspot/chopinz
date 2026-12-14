
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'

const root = ref<HTMLElement | null>(null)
const message = ref('Getting things ready...')

let context: gsap.Context | undefined

onMounted(() => {
  context = gsap.context(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    // Brand entrance
    gsap.from('.brand-content', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out'
    })

    // Continuous shopping animation
    const timeline = gsap.timeline({
      repeat: -1,
      repeatDelay: 0.3
    })

    timeline
      .set('.shopping-item', {
        opacity: 0,
        y: -90,
        scale: 0.5
      })
      .set('.cart-group', {
        x: -260,
        rotation: 0,
        opacity: 1
      })
      .to('.cart-group', {
        x: 0,
        duration: 0.85,
        ease: 'power3.out',
        onStart: () => {
          message.value = 'Getting things ready...'
        }
      })
      .to('.shopping-item', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        stagger: 0.28,
        ease: 'bounce.out',
        onStart: () => {
          message.value = 'Bringing your favourites together...'
        }
      })
      .to('.cart-group', {
        y: 5,
        duration: 0.12,
        repeat: 3,
        yoyo: true,
        ease: 'sine.inOut'
      }, '-=0.9')
      .to('.cart-group', {
        x: -12,
        rotation: -5,
        duration: 0.3,
        ease: 'power2.out'
      })
      .to('.cart-group', {
        x: 350,
        rotation: 3,
        duration: 0.85,
        ease: 'power3.in',
        onStart: () => {
          message.value = 'Good things are on the way...'
        }
      })
      .set('.cart-group', {
        opacity: 0
      })

    // Animate the original logo speed lines
    gsap.to('.speed-line', {
      scaleX: 0.55,
      opacity: 0.35,
      transformOrigin: 'right center',
      duration: 0.35,
      stagger: 0.12,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

    // Loading bar
    gsap.fromTo('.progress-fill',
      { xPercent: -110 },
      {
        xPercent: 300,
        duration: 1.6,
        repeat: -1,
        ease: 'power1.inOut'
      }
    )

    // Ambient background animation
    gsap.to('.ambient-circle', {
      scale: 1.15,
      opacity: 0.5,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

  }, root.value!)
})

onBeforeUnmount(() => {
  context?.revert()
})
</script>

<template>
  <div
    ref="root"
    class="chopinz-splash"
    role="status"
    aria-label="Loading Chopinz"
  >
    <div class="ambient-circle circle-one"></div>
    <div class="ambient-circle circle-two"></div>

    <div class="splash-content">

      <!-- Animated shopping cart -->
      <div class="animation-stage">

        <div class="cart-shadow"></div>

        <div class="cart-group">

          <!-- Marketplace products -->
          <div class="shopping-item item-food">
            <i class="fa-solid fa-burger"></i>
          </div>

          <div class="shopping-item item-grocery">
            <i class="fa-solid fa-carrot"></i>
          </div>

          <div class="shopping-item item-retail">
            <i class="fa-solid fa-bag-shopping"></i>
          </div>

          <div class="shopping-item item-wholesale">
            <i class="fa-solid fa-box"></i>
          </div>

          <!-- Cart inspired by original Chopinz logo -->
          <svg
            class="chopinz-cart"
            viewBox="0 0 250 170"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cartGradient">
                <stop offset="0%" stop-color="#00B52D" />
                <stop offset="65%" stop-color="#00532D" />
              </linearGradient>
            </defs>

            <!-- Speed lines -->
            <path
              class="speed-line"
              d="M12 62 H73"
              stroke="#00B52D"
              stroke-width="15"
              stroke-linecap="round"
            />

            <path
              class="speed-line"
              d="M30 88 H92"
              stroke="#00B52D"
              stroke-width="15"
              stroke-linecap="round"
            />

            <!-- Handle and cart basket -->
            <path
              d="M64 26
                 L96 32
                 Q110 34 116 49
                 L141 111
                 Q145 122 160 120
                 L207 113
                 Q222 110 228 96
                 L241 54"
              fill="none"
              stroke="#00532D"
              stroke-width="19"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Upper basket edge -->
            <path
              d="M145 54 H241"
              fill="none"
              stroke="url(#cartGradient)"
              stroke-width="17"
              stroke-linecap="round"
            />

            <!-- Wheels -->
            <circle
              cx="151"
              cy="151"
              r="17"
              fill="#00532D"
            />

            <circle
              cx="211"
              cy="151"
              r="17"
              fill="#00532D"
            />

          </svg>
        </div>
      </div>

      <!-- Brand -->
      <div class="brand-content">

        <h1 class="brand-name">
          chopin<span>z</span>
        </h1>

        <p class="brand-tagline">
          Your everyday marketplace.
        </p>

        <div class="loading-track">
          <div class="progress-fill"></div>
        </div>

        <Transition name="fade" mode="out-in">
          <p :key="message" class="loading-message">
            {{ message }}
          </p>
        </Transition>

      </div>
    </div>

    <!-- Marketplace categories -->
    <div class="splash-footer">
      <span>Food</span>
      <span class="separator"></span>
      <span>Grocery</span>
      <span class="separator"></span>
      <span>Retail</span>
      <span class="separator"></span>
      <span>Wholesale</span>
    </div>
  </div>
</template>

<style scoped>
.chopinz-splash {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(
    ellipse at center,
    #ffffff 10%,
    #f5fcf7 55%,
    #eaf8ef 100%
  );
}

.splash-content {
  position: relative;
  width: 100%;
  max-width: 460px;
  padding: 24px;
  text-align: center;
  z-index: 2;
}

.ambient-circle {
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: #d2f1dc;
  filter: blur(100px);
  opacity: 0.35;
  pointer-events: none;
}

.circle-one {
  top: -120px;
  right: -100px;
}

.circle-two {
  bottom: -120px;
  left: -100px;
}

.animation-stage {
  position: relative;
  height: 230px;
  width: 280px;
  margin: 0 auto 8px;
}

.cart-group {
  position: absolute;
  width: 220px;
  height: 150px;
  bottom: 25px;
  left: 20px;
  transform-origin: center bottom;
}

.chopinz-cart {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 3;
  overflow: visible;
}

.cart-shadow {
  position: absolute;
  width: 155px;
  height: 10px;
  border-radius: 50%;
  background: rgba(0, 83, 45, 0.12);
  filter: blur(5px);
  bottom: 12px;
  left: 75px;
}

.shopping-item {
  position: absolute;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.06);
  z-index: 2;
}

.item-food {
  left: 117px;
  top: 2px;
  color: #e58a15;
  background: #fff2d7;
  rotate: -12deg;
}

.item-grocery {
  left: 153px;
  top: -12px;
  color: #ea580c;
  background: #ffeadb;
  rotate: 12deg;
}

.item-retail {
  left: 172px;
  top: 14px;
  color: #00532d;
  background: #d7f3df;
  rotate: 8deg;
}

.item-wholesale {
  left: 137px;
  top: 28px;
  color: #a16207;
  background: #f5e7d0;
  rotate: -6deg;
}

.brand-name {
  font-size: clamp(48px, 10vw, 68px);
  font-weight: 900;
  letter-spacing: -3.5px;
  line-height: 1.1;
  color: #00532d;
  margin: 0;
}

.brand-name span {
  color: #00b52d;
}

.brand-tagline {
  color: #627b6b;
  font-size: 14px;
  letter-spacing: 0.4px;
  margin: 12px 0 28px;
}

.loading-track {
  width: 160px;
  height: 5px;
  border-radius: 20px;
  background: #dceee2;
  overflow: hidden;
  margin: auto;
}

.progress-fill {
  width: 45%;
  height: 100%;
  border-radius: 20px;
  background: linear-gradient(
    90deg,
    #00532d,
    #00b52d
  );
}

.loading-message {
  font-size: 12px;
  color: #718678;
  margin-top: 16px;
  min-height: 20px;
}

.splash-footer {
  position: absolute;
  bottom: max(30px, env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  gap: 10px;
  color: #688372;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.separator {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #00b52d;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 480px) {
  .animation-stage {
    transform: scale(0.9);
    margin-bottom: -10px;
  }

  .splash-footer {
    font-size: 9px;
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
