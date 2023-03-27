<template>
  <header class="main-header" v-click-outside="closeMenu">
    <nav
      class="relative flex w-full items-center justify-between bg-white py-2 text-neutral-600 shadow-lg hover:text-neutral-700 focus:text-neutral-700 md:flex-wrap md:justify-start">
      <div class="flex w-full flex-wrap items-center justify-between px-6">
        <div class="flex items-center">
          <button
            class="mr-2 border-0 bg-transparent py-2 text-xl leading-none transition-shadow duration-150 ease-in-out hover:text-neutral-700 focus:text-neutral-700 dark:hover:text-white dark:focus:text-white lg:hidden"
            type="button"
            data-te-collapse-init
            data-te-target="#navbarSupportedContentY"
            aria-controls="navbarSupportedContentY"
            aria-expanded="false"
            @click="showMobileMenu = !showMobileMenu"
            aria-label="Toggle navigation">
            <span class="[&>svg]:w-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="h-6 w-6">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </span>
          </button>
        </div>
        <div
        :class="{
            '!visible': !showMobileMenu,
            'hidden': showMobileMenu,
            'grow': true,
            'basis-[100%]': true,
            'items-center': true,
            'lg:!flex': true,
            'lg:basis-auto': true
          }"
            
            id="navbarSupportedContentY"
            data-te-collapse-item>
            <ul
              class="mr-auto w-full justify-center flex flex-col lg:flex-row">
              <li >
                <NuxtLink 
                @click="showMobileMenu = !showMobileMenu"
                  class="text-gray-500 hover:text-gray-700  block lg:p-2 transition duration-150 ease-in-out" 
                  to="/">Home</NuxtLink> 
              </li>
              <li >
                <NuxtLink 
                @click="showMobileMenu = !showMobileMenu"
                  class="text-gray-500 hover:text-gray-700  block transition lg:p-2 duration-150 ease-in-out" 
                  to="/crypto">Crypto</NuxtLink> 
              </li>
              <li >
                <NuxtLink 
                @click="showMobileMenu = !showMobileMenu"
                  class="text-gray-500 hover:text-gray-700  block transition lg:p-2 duration-150 ease-in-out" 
                  to="/news">News</NuxtLink> 
              </li>
              <li >
                <NuxtLink 
                @click="showMobileMenu = !showMobileMenu"
                  class="text-gray-500 hover:text-gray-700   block transition lg:p-2 duration-150 ease-in-out" 
                  to="/learn">Learn</NuxtLink> 
              </li>
            </ul>
          </div>

      </div>
    </nav>
  </header>
</template>

<script>
import { mapState } from 'vuex'
import ClickOutside from 'vue-click-outside'
export default {
  data() {
    return {
      catFilter: '',
      showMobileMenu: true
    }
  },
  computed: {
    ...mapState(['category'])
  },
  directives: {
    ClickOutside
  },
  methods: {
    getCategoryFilter(val) {
      this.catFilter = val
    },
    closeMenu() {
      this.showMobileMenu = true;
    }
  }
}
</script>

<style>

</style>