<template>
    <div class="container px-6 mx-auto">
    
    <section v-if="Object.keys(post).length" class="mb-4 text-gray-800">
        <div class="block rounded-lg shadow-lg bg-white">
        <div class="flex flex-wrap items-center">
            <div class="flex justify-center grow-0 shrink-0 basis-auto w-full lg:w-6/12 xl:w-4/12">
            <img :src="post.image?.large" alt="Trendy Pants and Shoes"
                class="rounded-t-lg lg:rounded-tr-none mt-12 lg:mt-0 lg:rounded-bl-lg" />
            </div>
            <div class="grow-0 shrink-0 basis-auto w-full lg:w-6/12 xl:w-8/12">
            <div class="px-6 py-12 md:px-12">
                <h2 class="text-2xl font-bold mb-4">{{ post.name }}</h2>
                <p class="mb-4">Genesis date: {{ post.genesis_date }}</p>
                <p class="text-gray-500 mb-6" v-html="post.description?.en"></p>
                <p>{{ post.hashing_algorithm }}</p>
                <p><Address>Public interest stats: {{ post.public_interest_stats.alexa_rank }}</Address></p>
            </div>
            </div>
        </div>
        </div>
    </section>
      <h3 class="text-center mt-0 mb-2 text-4xl font-medium leading-tight text-primary">History of price changes</h3>
    
      <ChartComponentCrypto :data="datachart.slice(0, 100)" />   
      <Spinner v-if="!Object.keys(post).length" />
    </div>
  </template>
  <script>
  import ChartComponentCrypto from '../../components/chart/ChartComponentCrypto.vue'
  import Newslist from '../../components/news/Newslist.vue'
  import Spinner from '../../components/spinner/Spinner.vue'
  export default {
    components: {
      ChartComponentCrypto,
      Newslist,
      Spinner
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
        // this.getLogo()
        this.chartfetch()
        console.log('this.post', this.post.length)
      },
      methods: {
        async fetch() {
            const url = `https://api.coingecko.com/api/v3/coins/${this.$route.params.pathMatch}`
            const data = await this.$axios.get(url)
            // cost price = `https://cloud.iexapis.com/stable/stock/TSLA/chart/6m?token=pk_3dc73333232a49c8b8f0752e20c7ebca`
            this.post = data.data
            // console.log('this.post', this.post)
        },
        async getLogo() {
            const url = `https://cloud.iexapis.com/stable/stock/${this.$route.params.pathMatch}/logo?token=pk_3dc73333232a49c8b8f0752e20c7ebca`
            const data = await this.$axios.get(url)
            this.url = data.data.url
        },
        async chartfetch() {
          const url = `https://api.coingecko.com/api/v3/coins/${this.$route.params.pathMatch}/market_chart`;
          const params = {
            vs_currency: 'usd',
            days: 30
          };
          const data = await this.$axios.get(url, { params });

          const result = [];

          for (let i = 2; i < data.data.prices.length; i += 3) {
            result.push(data.data.prices[i]);
          }

          this.datachart = result;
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
  