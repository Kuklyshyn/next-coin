<template>
    <div>
      <div class="container px-6 mx-auto">
  
  
      <section class="mb-32 text-gray-800">
  
          <h2 class="text-4xl text-center mb-12 mt-12">News stock</h2>

          <div class="grid lg:grid-cols-3 gap-6 xl:gap-x-12">
            <div class="mb-6 lg:mb-0" v-for="(item, index) in post" :key="index">
                <div class="relative block bg-white rounded-lg shadow-lg">
                  <div class="flex">
                      <div
                        class="relative overflow-hidden bg-no-repeat bg-cover relative overflow-hidden bg-no-repeat bg-cover shadow-lg rounded-lg mx-4 -mt-4"
                        data-mdb-ripple="true" data-mdb-ripple-color="light">
                        <img src="https://mdbcdn.b-cdn.net/img/new/standard/city/024.webp" class="w-full" />
                          <a href="#!">
                              <div
                              class="absolute top-0 right-0 bottom-0 left-0 w-full h-full overflow-hidden bg-fixed opacity-0 hover:opacity-100 transition duration-300 ease-in-out"
                              style="background-color: rgba(251, 251, 251, 0.15)"></div>
                          </a>
                      </div>
                  </div>
                  <div class="p-6">
                      <h5 class="font-bold text-lg mb-3">My paradise</h5>
                      <p class="text-gray-500 mb-4">
                      <small>Published <u>13.01.2022</u> by
                          <a href="" class="text-gray-900">Anna Maria Doe</a></small>
                      </p>
                      <p class="mb-4 pb-2">
                      Ut pretium ultricies dignissim. Sed sit amet mi eget urna
                      placerat vulputate. Ut vulputate est non quam dignissim
                      elementum. Donec a ullamcorper diam.
                      </p>
                      <a href="#!" data-mdb-ripple="true" data-mdb-ripple-color="light"
                      class="inline-block px-6 py-2.5 bg-blue-600 text-white font-medium text-xs leading-tight uppercase rounded-full shadow-md hover:bg-blue-700 hover:shadow-lg focus:bg-blue-700 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-blue-800 active:shadow-lg transition duration-150 ease-in-out">Read
                      more</a>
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
      }
    }
  }
  </script>