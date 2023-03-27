<template>
  <div>
    <!-- Container for demo purpose -->
    <div class="container my-24 px-6 mx-auto">

    <!-- Section: Design Block -->
    <section class="mb-32 text-gray-800 text-center md:text-left">

    <h2 class="text-3xl font-bold mb-12 text-center">Latest articles</h2>

    <div class="flex flex-wrap mb-6" v-for="(item, index) in post" :key="index">
        <div class="grow-0 shrink-0 basis-auto w-full md:w-3/12 px-3 mb-6 md:mb-0 ml-auto">
        <div
            class="relative overflow-hidden bg-no-repeat bg-cover relative overflow-hidden bg-no-repeat bg-cover ripple shadow-lg rounded-lg mb-6"
            data-mdb-ripple="true" data-mdb-ripple-color="light">
            <img :src="item.image"
            class="w-full" alt="Louvre" />
            <a href="#!">
            <div class="absolute top-0 right-0 bottom-0 left-0 w-full h-full overflow-hidden bg-fixed opacity-0 hover:opacity-100 transition duration-300 ease-in-out"
                style="background-color: rgba(251, 251, 251, 0.2)"></div>
            </a>
        </div>
        </div>

        <div class="grow-0 shrink-0 basis-auto w-full md:w-9/12 xl:w-7/12 px-3 mb-6 md:mb-0 mr-auto">
        <h5 class="text-lg font-bold mb-3">{{ item.headline }}</h5>
        <p class="text-gray-500 mb-6">
            <small>Published <u>{{ getDate(item.datetime) }}</u> by
            <a href="" class="text-gray-900">{{ item.source }}</a></small>
        </p>
        <p class="text-gray-500">
            {{ item.summary }}
        </p>
        </div>
    </div>

    </section>
    <!-- Section: Design Block -->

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
      const API_KEY = 'pk_3dc73333232a49c8b8f0752e20c7ebca';
      const url = `https://cloud.iexapis.com/stable/stock/${this.symbol}/news?token=${API_KEY}`; 
      const data = await this.$axios.get(url)
      this.post = data.data
    },
    getDate(item) {
        const date = new Date(item)
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear().toString();
        const formattedDate = `${day}/${month}/${year}`;

        return formattedDate
    }
  }
}
</script>
