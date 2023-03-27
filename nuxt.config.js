const path = require('path');
const axios = require('axios');
export default {
  // Target: https://go.nuxtjs.dev/config-target
  target: 'static',

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'BeCoin',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: "Discover the world of cryptocurrency and investing with BeCoin.top. Stay up to date on the latest news, trends, and opportunities in the world of Bitcoin, Ethereum, altcoins, and more. Our expert team provides insightful articles, analysis, and strategies for investors looking to maximize their returns. Join the BeCoin.top community today and start your journey towards financial freedom." },
      { name: 'format-detection', content: 'telephone=no' },
      { hid: 'keywords', name: 'keywords', content: "bitcoin, ethereum, altcoins, blockchain, cryptocurrency exchanges, cryptocurrency wallets, cryptocurrency trading, cryptocurrency mining, initial coin offerings (ICOs), decentralized finance (DeFi), non-fungible tokens (NFTs), stablecoins, cryptocurrency regulationsб stock market investing, stock market analysis, stock market news, stock market trends, blue chip stocks, growth stocks, value stocks, dividend stocks, stock market indices (e.g. S&P 500, Dow Jones Industrial Average), stock market volatility, stock market corrections, stock market crashes, stock market bubbles, stock market sectorsб investment opportunities, investment strategies, asset allocation, portfolio management, risk management, diversification, tax-efficient investing, value investing, growth investing, dividend investing, socially responsible investing, robo-advisors, mutual funds, exchange-traded funds (ETFs), bonds, real estate investin" }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/Favicon-32x32.svg' }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    '@/assets/scss/main.scss',
  ],

  // loading: '~/components/spinner/Spinner.vue',

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    '~/plugins/axios',
    { src: '~/plugins/chart.js', mode: 'client' }
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/tailwindcss
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-analytics'
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    '@nuxtjs/axios',
    ['nuxt-sass-resources-loader', path.resolve(__dirname, 'assets/scss/main.scss')],
    '@nuxtjs/google-gtag',
    '@nuxtjs/gtm',
    '@nuxtjs/sitemap',
    'nuxt-highcharts'
  ],
  'google-gtag': {
    id: 'G-9STP7DE7F2',
    config: {
      anonymize_ip: true, // anonymize IP 
      send_page_view: false, // might be necessary to avoid duplicated page track on page reload
    },
    debug: true, // enable to track in dev mode
    disableAutoPageTrack: false, // disable if you don't want to track each page route with router.afterEach(...).
  },
  highcharts: {
    /* module options */
  },
  gtm: {
    id: 'G-9STP7DE7F2'
  },
  sitemap: {
    hostname: 'https://dishwheel.com',
    gzip: true,
    routes: async () => {
      const { data } = await axios.get('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
      return data.meals.map((expert) => `/${expert.strCategory}`)
    }
  },

  router: {
    extendRoutes(routes, resolve) {
      routes.push({
        name: 'extra',
        path: '/:name',
        component: resolve(__dirname, 'pages/index.vue')
      })
    }
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
  },

  googleAnalytics: {
    id: 'G-9STP7DE7F2'
  }
}
