<template>
    <div class="top-stock">
      <h2>Top Stocks</h2>
      <ul v-if="stockList && stockList.length">
        <li v-for="(item, index) in stockList" :key="index">
            <NuxtLink class="item" :to="`company/${item.symbol}`">
            <span class="item-name">{{ item.companyName }}</span>  <span class="item-price">{{ item.latestPrice }} {{ item.currency }}</span> <span class="item-change" :class="{ loss : item.change < 0 }">{{ item.change }}</span>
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
            const API_KEY = 'pk_3dc73333232a49c8b8f0752e20c7ebca';
            const url = `https://cloud.iexapis.com/stable/stock/market/list/mostactive?token=${API_KEY}&listLimit=50`; 
            const data = await this.$axios.get(url)
            this.stockList = data.data
            // console.log('this.stockList ', this.stockList )
        }
    }
  }
  </script>
  