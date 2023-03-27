<template>
    <div class="top-stock">
      <h2>Top crypto</h2>
      <ul v-if="stockList && stockList.length">
        <li v-for="(item, index) in stockList" :key="index">
            <NuxtLink class="item" :to="`currency/${item.id}`">
            <span class="item-name crypto">{{ item.name }}</span>  <span class="item-price crypto">{{ item.current_price.toFixed(2) }} USD</span> <span class="item-change" :class="{ loss : item.price_change_24h < 0 }">{{ item.price_change_24h.toFixed(3) }}</span>
            </NuxtLink>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  import { mapState } from 'vuex'
  
  export default {
    name: 'Stock',
    data() {
      return {
        stockList: [],
      }
    },
    mounted() {
        this.fetch()
      // if(!this.category.length) {
      //   this.$store.dispatch('getCategoryLocation')
      // } 
      // this.routeName = this.$route.params.name
      
    },
    // async fetch() {
    //   const API_KEY = 'pk_3dc73333232a49c8b8f0752e20c7ebca';
    //   const url = `https://cloud.iexapis.com/stable/ref-data/symbols?token=${API_KEY}`; 
    //   const data = await this.$axios.get(url)
    //   this.stockList = data
    // },
    computed: {
      ...mapState(['category'])
    },
    methods: {
    //   getData(query) {
    //     return this.$axios.get(query).then(({data})=> data)
    //   }
        async fetch() {
            const url = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=USD&order=market_cap_desc&per_page=100&page=1&sparkline=false';
            const params = {
                vs_currency: 'usd', // replace with your desired currency
                order: 'market_cap_desc',
                per_page: 100, // replace with the number of results you want per page
                page: 1 // replace with the page number you want to retrieve
            }; 
            const data = await this.$axios.get(url)
            this.stockList = data.data
            // console.log('this.stockList ', this.stockList )
        }
    }
  }
  </script>
  