<template>
    <div class="container px-6 mx-auto">  
        <section v-if="Object.keys(post).length" class="mb-32 text-gray-800">
            <img :src="post[0].featured_image_urls.full[0]" class="w-full shadow-lg rounded-lg mb-6" :alt="post[0].title.rendered" />

            <div class="flex items-center mb-6">
            <img src="../../assets/img/img01.jpeg" class="rounded-full mr-2 h-8" alt="Nikolas"
                loading="lazy" />
            <div>
                <span> Published <u>{{ getDate(post[0].date) }}</u> by </span>
                <span class="font-medium">Nikolas Kuklishin</span>
            </div>
            </div>

            <h1 class="font-bold text-3xl mb-6">{{ post[0].title.rendered }}</h1>

            <div class="post-content" v-html="post[0].content.rendered">
            </div>
        </section>
        
    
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
            const postSlug = this.$route.params.pathMatch;
            const data = await this.$axios.get(url, {
              params: {
                slug: postSlug,
              }
            })
            this.post = data.data
            // console.log('this.post', this.post[0])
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
