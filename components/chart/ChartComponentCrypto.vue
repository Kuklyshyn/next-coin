<template>
  <div id="example">
      <client-only>
        <ApexCharts
            :width="'100%'"
            :options="dateRow"
            :series="priceRow"
            chart-id="lineChart"
          ></ApexCharts>

      </client-only>
  </div>
</template>

<script>
import { computed } from 'vue'
export default {
name: 'LandingPage',
  props: {
    data: {
      type: Array
    }
  },
  data() {
    return {
      options: {
        chart: {
          toolbar: { show: false },
          id: 'vuechart-example',
          type: 'bar'
        },
        xaxis: {
          categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998]
        },
        tooltip: {
          theme: 'light',
          fillSeriesColor: false
        }
      },
      series: [
        {
          name: 'series-1',
          data: [30, 40, 45, 50, 49, 60, 70, 81]
        }
      ]
    }
  },
  computed: {
      dateRow() {
        let temp = []
        this.data.forEach(element => {
          const date = new Date(element[0])
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear().toString();
          const formattedDate = `${day}/${month}/${year}`;
          temp.push(formattedDate)
        });
        let arr = {
          chart: {
            toolbar: { show: false },
            id: 'vuechart-example',
            type: 'line'
          },
          xaxis: {
            categories: [...temp]
          },
          tooltip: {
            theme: 'light',
            fillSeriesColor: false
          }
        }
        return arr
      },
      priceRow() {
        let temp = []
        this.data.forEach(element => {
          temp.push(element[1].toFixed(1))
        });
        let arr = [
          {
            name: 'series-1',
            data: [...temp]
          }
        ]
        return arr
      }
  }
}
</script>
<style lang="scss" scoped>
#example {
  width: 100%;
  margin-bottom: 200px;
  // margin: 0 auto;
  // display: flex;
  // flex-direction: row;
}
</style>