<template>
    <!-- Container for demo purpose -->
    <div class="container lg:my-24 px-6 mx-auto">
    
    <!-- Section: Design Block -->
    <section class="mb-4 text-gray-800">
        <div class="block rounded-lg shadow-lg bg-white">
        <div class="flex flex-wrap items-center">
            <div class="flex justify-center grow-0 shrink-0 basis-auto w-full lg:w-6/12 xl:w-4/12">
            <img :src="url" alt="Trendy Pants and Shoes"
                class="rounded-t-lg lg:rounded-tr-none mt-12 lg:mt-0 lg:rounded-bl-lg" />
            </div>
            <div class="grow-0 shrink-0 basis-auto w-full lg:w-6/12 xl:w-8/12">
            <div class="px-6 py-12 md:px-12">
                <h2 class="text-2xl font-bold mb-4">{{ post.companyName }}</h2>
                <p>CEO: {{ post.CEO }}</p>
                <p class="mb-4">{{ post.website }}</p>
                <p class="text-gray-500 mb-6">{{ post.description }}</p>
                <p>Sector: {{ post.sector }}</p>
                <p>Exchange: {{ post.exchange }}</p>
                <p><Address>Address: {{ post.state }}, {{ post.city }}, {{ post.zip }}</Address></p>
                <p>Tags: 
                    <span v-for="(item, index) in post.tags" :key="index">{{ item }}, </span>
                </p>
            </div>
            </div>
        </div>
        </div>
    </section>
    <!-- Section: Design Block -->
   <h3 class="text-center mt-0 mb-2 text-4xl font-medium leading-tight text-primary">History of price changes</h3>
      <div class="flex">
        <div class="list">
          <ul>
            <li :class="{ active: this.timeRange == '1m' }" @click="changeTime('1m')">1m</li>
            <li :class="{ active: this.timeRange == '3m' }" @click="changeTime('3m')">3m</li>
            <li :class="{ active: this.timeRange == '6m' }" @click="changeTime('6m')">6m</li>
            <li :class="{ active: this.timeRange == '1y' }" @click="changeTime('1y')">1y</li>
            <li :class="{ active: this.timeRange == '5y' }" @click="changeTime('5y')">5y</li>
          </ul>
        </div>
      </div>
      <ChartComponent :data="datachart" /> 
      <div v-if="getSymbol.length">
        <Newslist :symbol="getSymbol" />
      </div>    
    </div>
  </template>
  <script>
  import ChartComponent from '../../components/chart/ChartComponent.vue'
  import Newslist from '../../components/news/Newslist.vue'  
  export default {
    components: {
      ChartComponent,
      Newslist
    },
      data() {
          return {
              post: [],
              url: [],
              datachart: [],
              timeRange: '1m'
          }
      },
      mounted() {
        this.fetch()
        this.getLogo()
        this.chartfetch()
      },
      methods: {
        async fetch() {
            const API_KEY = 'pk_3dc73333232a49c8b8f0752e20c7ebca';
            const url = `https://cloud.iexapis.com/stable/stock/${this.$route.params.pathMatch}/company?token=${API_KEY}`
            const data = await this.$axios.get(url)
            // cost price = `https://cloud.iexapis.com/stable/stock/TSLA/chart/6m?token=pk_3dc73333232a49c8b8f0752e20c7ebca`
            this.post = data.data
        },
        async getLogo() {
            const url = `https://cloud.iexapis.com/stable/stock/${this.$route.params.pathMatch}/logo?token=pk_3dc73333232a49c8b8f0752e20c7ebca`
            const data = await this.$axios.get(url)
            this.url = data.data.url
        },
        async chartfetch() {
            const API_KEY = 'pk_3dc73333232a49c8b8f0752e20c7ebca';
            const range = this.timeRange
            const url = `https://cloud.iexapis.com/stable/stock/TSLA/chart/${range}?token=pk_3dc73333232a49c8b8f0752e20c7ebca`; 
            const data = await this.$axios.get(url)
            this.datachart = data.data
            // console.log('this.stockList ', this.stockList )
        },
        changeTime(item) {
          this.timeRange = item
        }
      },
      watch: {
        timeRange(val) {
          this.chartfetch()
        }
      },
      computed: {
        getSymbol() {
          let temp
          temp = this.$route.params.pathMatch
          return temp
        }
      }  
  }
  </script>
<style lang="scss" scoped>
.chart {
  flex: 1;
}
.list {
  padding-top: 20px;
  font-weight: 200;

  ul {
    display: flex;
    flex-direction: row;
  }

  li {
    white-space: nowrap;
    margin-bottom: 15px;
    font-size: 16px;
    padding: 11px;
    border: 1px solid transparent;
    border-radius: 50%;
    cursor: pointer;

    &.active {
      border: 1px solid rgba($color: #000000, $alpha: 0.20);
      box-shadow: 0 0 12px rgba($color: #000000, $alpha: 0.30);
    }
  }
}
</style>
  