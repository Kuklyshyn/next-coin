<template>
  <div>
    <h1 class="text-3xl lg:text-4xl text-center mb-12 mt-12">Will be available soon</h1>
  </div>
</template>

<script>
import { mapState } from 'vuex'
const regression = require('regression');
export default {
  name: 'IndexPage',
  data() {
    return {
      categoryData: null,
      countryList: null,
      routeName: ''
    }
  },
  mounted() {
    // this.fetch()
    
  },
  // async fetch() {
  //   const [data, dataCountry] = await Promise.all([this.getData(urlCategoryApi), this.getData(urlCountryApi)])
  //   this.categoryData = data 
  //   this.countryList = dataCountry?.meals
  //   this.$store.dispatch('setCategory', data?.categories)
  // },
  computed: {
    
  },
  methods: {
    
  }
}
</script>
