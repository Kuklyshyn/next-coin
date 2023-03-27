<template>
    <div class="">
        <Spinner v-if="spin" />
        <Header />
        <Nuxt keep-alive />
    </div>
</template>
<script>
import Header from '../components/header/Header.vue'
import Spinner from "../components/spinner/Spinner.vue"
export default {
    components: {
        Spinner,
        Header 
    },
    data() {
        return {
            spin: true
        }
    },
    mounted() {
        setTimeout( ()=> {
            this.spin = !this.spin
        }, 700)
    },
    updated() {
        // setTimeout( ()=> {
        //     this.spin = !this.spin
        // }, 300)
        // this.spin = !this.spin
    },
    computed: {
        getroute() {
            return this.$route.params.pathMatch
        }
    },
    watch: {
        getroute(val) {
            console.log('getroute', val)
            this.spin = !this.spin
            setTimeout(() => {
                this.spin = !this.spin
            }, 700)
        }
    }
}
</script>