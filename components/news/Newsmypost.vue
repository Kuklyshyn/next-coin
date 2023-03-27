<template>
    <div class="container px-6 mx-auto">
  
      <!-- Section: Design Block -->
      <section class="mb-12 text-gray-800 text-center md:text-left">
  
        <h2 class="text-3xl font-bold mb-12 text-center">News</h2>
  
        <NuxtLink class="flex flex-wrap mb-6" v-for="(item, index) in post" :key="index" :to="`/news/${item.slug}`">
          <div class="grow-0 shrink-0 basis-auto w-full md:w-3/12 px-3 mb-6 md:mb-0 ml-auto">
            <div
              class="relative overflow-hidden bg-no-repeat bg-cover relative overflow-hidden bg-no-repeat bg-cover ripple shadow-lg rounded-lg mb-6"
              data-mdb-ripple="true" data-mdb-ripple-color="light">
              <img :src="item.featured_image_urls.medium_large[0]"
                class="w-full" alt="Louvre" />
              <span>
                <div class="absolute top-0 right-0 bottom-0 left-0 w-full h-full overflow-hidden bg-fixed opacity-0 hover:opacity-100 transition duration-300 ease-in-out"
                  style="background-color: rgba(251, 251, 251, 0.2)"></div>
              </span>
            </div>
          </div>
  
          <div class="grow-0 shrink-0 basis-auto w-full md:w-9/12 xl:w-7/12 px-3 mb-6 md:mb-0 mr-auto">
            <h5 class="text-lg font-bold mb-3">{{ item.title.rendered }}</h5>
            <p class="text-gray-500 mb-6">
              <small>Published <u>{{ getDate(item.date) }}</u></small>
            </p>
            <p class="text-gray-500" v-html="item.excerpt.rendered">
            </p>
          </div>
  
        </NuxtLink>
  
      </section>
      <!-- Section: Design Block -->
  
  </div>
  </template>
  
  <script>
  export default {
        data() {
            return {
                post: []
            }
        },
        mounted() {
          this.fetch()
        },
        methods: {
          async fetch() {
              const url = `https://wiresday.com/wp-json/wp/v2/posts`
              const cat = ['244', '246', '245']
              const data = await this.$axios.get(url, {
                params: {
                  categories: cat,
                  categories_relation: 'and',
                }
              })
        
              // cost price = `https://cloud.iexapis.com/stable/stock/TSLA/chart/6m?token=pk_3dc73333232a49c8b8f0752e20c7ebca`
              this.post = data.data
              // console.log('this.post', this.post)
          },
          getDate(item) {
            const inputDate = item;
            const date = new Date(inputDate);
            const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
            const outputDate = date.toLocaleDateString('en-US', options).replace(/\//g, '-');
  
            return outputDate
          }
        },
        // watch: {
        //   timeRange(val) {
        //     this.chartfetch()
        //   }
        // },
        // computed: {
        //   getSymbol() {
        //     let temp
        //     temp = this.$route.params.pathMatch
        //     return temp
        //   }
        // }  
    }
  </script>