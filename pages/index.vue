<template>
  <div class="main">
    <div class="hero">
      <h1 class=" text-3xl lg:text-4xl text-white text-center mb-12 mt-12">Top news and information about stocks.</h1>
      <div class="flex home-hero">
        <Stock />
        <!-- <Crypto /> -->
      </div>
    </div>
    <Newsmypost />
    <!-- <Newsgridcrypto /> -->
  </div>
</template>

<script>
import { mapState } from 'vuex'
import Stock from '../components/stock/Stock.vue'
import Crypto from '../components/crypto/Crypto.vue'
import Newsgridcrypto from '../components/news/Newsgridcrypto.vue'
import Newsmypost from '../components/news/Newsmypost.vue'

export default {
  components: {
    Stock,
    Crypto,
    Newsgridcrypto,
    Newsmypost
  },
  name: 'IndexPage',
  data() {
    return {
      categoryData: null,
      countryList: null,
      routeName: ''
    }
  },
  mounted() {
    // if(!this.category.length) {
    //   this.$store.dispatch('getCategoryLocation')
    // } 
    // this.routeName = this.$route.params.name
    
  },
  async fetch() {
    // const [data, dataCountry] = await Promise.all([this.getData(urlCategoryApi), this.getData(urlCountryApi)])
    // this.categoryData = data 
    // this.countryList = dataCountry?.meals
    // this.$store.dispatch('setCategory', data?.categories)
    const API_KEY = 'pk_3dc73333232a49c8b8f0752e20c7ebca';
    const url = `https://cloud.iexapis.com/stable/ref-data/symbols?token=${API_KEY}`; 
    const data = await this.$axios.get(url)
    console.log('data', data)
  },
  computed: {
    ...mapState(['category'])
  },
  methods: {
    getData(query) {
      return this.$axios.get(query).then(({data})=> data)
    }
  }
}
</script>
