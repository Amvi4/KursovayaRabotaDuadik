<script>
    import Footer from '../components/Footer.vue';
    import Header from '../components/Header.vue';
    import { reactive, watch } from 'vue';
    import { router } from '@inertiajs/vue3';

    const state = reactive({
        search: '',
        category: null,
        sort: 'price_asc',
        min: null,
        max: null,
    })
    watch(state, () => {
        router.get('/products', state, {
            replace: true,
            preserveState: true,
        })
    })

    export default{
        components: { Header, Footer },
        name: "bicycleCatalog",
        methods: {
            addToCart(item) {
            Cart.add(item);
            }
        },

        data(){
            return{
                items: [
                { title: 'Bianchi AQUILA L DURA ACE DI2 TEAM JUMBO 2021', price: 38484, from: '/src/images/country/italy.png', image: "/src/images/bicycle-bianchi.png", category: 'mountain', stock: 1, },
                { title: 'Trek Verve 2 Disc Lithium Grey HYBD 2022', price: 49300, from:'/src/images/country/usa.png', image: '/src/images/bicycle-trekVerve.png', category: 'city', stock: 1,},
                { title: 'Trek Marlin 7 Matte Nautical Navy Matte Anth ATB 29 2022', price: 15000, from:'/src/images/country/usa.png', image: '/src/images/bicycle-trekMarlin.png', category: '2podves', stock: 1,},
                { title: 'Look 977 BLACK FLUO YELLOW GREEN XT 2x11S ', price:12434, from: '/src/images/country/switzerland.png', image: "/src/images/Look977.png", category: 'city', stock: 1, },
                { title: 'Trek Dual Sport 2 Mulsanne Hybd 2022', price: 85634, from: '/src/images/country/italy.png', image: "/src/images/trekDual.png", category: '2podves', stock: 1, },
                { title: 'Orbea ALMA H30 2021', price: 12419, from: '/src/images/country/france.png', image: "/src/images/OrbeaALMA.png", category: 'mountain', stock: 1, },
                { title: 'Trek Fx 3 Disc Dnister Black HYBD 2022', price: 64363, from: '/src/images/country/italy.png', image: "/src/images/trekFx.png", category: 'graviy', stock: 0, },
                { title: 'Scott Scale 700 RS 2016', price:54322 , from: '/src/images/country/france.png', image: "/src/images/scottScale.png", category: 'mountain', stock: 1, },
                { title: 'Look 979 BLACK FLUO YELLOW GREEN XT 2x11S ', price: 49399, from: '/src/images/country/italy.png', image: "/src/images/look979.png", category: 'mountain', stock: 1, },
                { title: 'Scott Scale 700 SL 2016', price: 84579, from: '/src/images/country/spain.png', image: "/src/images/scottScale2.png", category: 'mountain', stock: 1, },
                { title: 'Trek Marlin 4 Matte Anthracite ATB 29 2022', price: 34790, from: '/src/images/country/italy.png', image: "/src/images/trekMarlin2.png", category: 'graviy', stock: 0, },
                { title: 'Orbea RUDE 10 Черный 2022', price: 76589, from: '/src/images/country/spain.png', image: "/src/images/orbeaRUDE.png", category: 'mountain', stock: 1, },
                { title: 'Trek Marlin 5 Lithium Grey Chrome ATB 27.5 2022', price: 21000, from: '/src/images/country/usa.png', image: "/src/images/trekMarlin5.png", category: 'triatlon', stock: 1, },
                { title: 'Trek Marlin 4 Aloha ATB 27.5 2022', price: 23478, from: '/src/images/country/usa.png', image: "/src/images/trekMarlin4.png", category: 'triatlon', stock: 1, },

                
            ],
            activeCategory: "",
        }
            
        },
        computed: {
            filteredMenu() {
                return this.items.filter(i => i.category === this.activeCategory);
            },

            filters: {
                category(categoryy) {
                    return categoryy.activeCategory ()
                }
            },
    }
}

</script>

<template>
    <Header />

    <main class="main-catalog">
        <h1>Каталог</h1>
    </main>

    <div class="catalog-filtres">
        <h2>Категории</h2>
        <div class="filter-forWhat">
            <input type="checkbox" name="for" @click="activeCategory='triatlon'"><p>Велосипеды для триатлона</p></input>
            <input type="checkbox" name="for" @click="activeCategory='mountain'"><p>Горные велосипеды</p></input>
            <input type="checkbox" name="for" @click="activeCategory='city'"><p>Городские велосипеды</p></input>
            <input type="checkbox" name="for" @click="activeCategory='graviy'"><p>Гравийные велосипеды</p></input>
            <input type="checkbox" name="for" @click="activeCategory='2podves'"><p>Двухподвесные велосипеды</p></input>
        </div>
    </div>

    <div class="new">
        <h2 class="h2">Каталог</h2>
        <div class="new-cards" :key="activeCategory">
            <article class="new-card" v-for="item in items" :key="item.title">
                <div class="cont-card-imgs">
                    <div class="stocks">
                        <div  class="in-stock" v-if="item.stock === 1">В наличии</div>
                        <div class="no-in-stock" v-else>Распродано</div>
                    </div>
                    <img class="card-img" :src="item.from" alt="страна">
                    <img class="card-img-bicycle" :src="item.image" :alt="item.title">
                    
                </div>
                <div class="card-text">
                    <div class="item-name">{{ item.title }}</div>
                    <div class="item-price">{{ item.price }}₽</div>
                </div>
                <button class="one-click">➤  В 1 клик</button>
            </article>
        </div>
    </div>

    <Footer />
</template>

<style>
.main-catalog{
    padding: 78px 318px;
    background-image: url('../images/catalog.png');
}
.main-catalog h1{
    margin: 0px;
    padding: 0px;
}
p{
    color: black;
}
</style>