<template>
  <div>
    <div class="container px-6 mx-auto">


    <section class="mb-32 text-gray-800">

        <h2 class="text-4xl text-center mb-12 mt-12">Fast news of crypto</h2>

        <div class="flex flex-col">
          <div class="mb-6" v-for="(item, index) in post" :key="index">
              <div class="relative flex flex-col lg:flex-row bg-white rounded-lg shadow-lg">
                <div class="flex w-full  lg:w-1/4 ">
                  <img :src="item.thumb_2x" class="w-full" />
                </div>
                <div class="p-6 w-full  lg:w-3/4 ">
                    <h5 class="font-bold text-lg mb-3">{{ item.title }}</h5>
                    <p class="text-gray-500 mb-4">
                    <small>Published <u>{{ getDate(item.updated_at) }}</u>
                      {{ item.author }}</small>
                    </p>
                    <p class="mb-4 pb-2">
                      {{ item.description }}
                    </p>
                </div>
              </div>
          </div>
        </div>

    </section>
    

    </div>
  </div>
</template>

<script>
export default {
  props: {
    symbol: {
        type: String
    }
  },
  data() {
    return {
      post: []
    }
  },
  mounted() {
    this.fetch()
  },
  computed: {
    
  },
  methods: {
    async fetch() {
    //   const API_KEY = 'pk_3dc73333232a49c8b8f0752e20c7ebca';
      const url = `https://api.coingecko.com/api/v3/news`; 
      const data = await this.$axios.get(url)
      this.post = data.data.data
    },
    getDate(item) {
        const date = new Date(item)
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear().toString();
        const formattedDate = `${day}/${month}/${year}`;

        return formattedDate
    },
    async getPost(url) {
      const data = await this.$axios.get(url)
      // console.log('data', data)

      // this.$axios.get(url).then(response => response.text())
      //   .then(html => {
      //     const parser = new DOMParser();
      //     const doc = parser.parseFromString(html, 'text/html');
      //     const articleContent = doc.querySelector('.article-content');
      //     console.log(articleContent.textContent);
      //   });
    }
  }
}
</script>