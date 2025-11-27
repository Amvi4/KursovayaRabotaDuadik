<script>
export  default {
    methods:{
        goToMainPage() {
            this.$inertia.visit('/');
        },
    }
}
</script>

<template>
    <header>
        <div class="header">
        <a href="../pages/Main.vue"><img src="../icons/Logo.svg" alt="логотип" srcset=""></a>
        <nav class="navigation">
            <ul class="links">
                <li><button class="link" @click="goToMainPage">ВЕЛОСИПЕДЫ</button></li>
                <li><a href="http://" class="link">ЗАПЧАСТИ</a></li>
                <li><a href="http://" class="link">ЭКИПИРОВКА</a></li>
                <li><a href="http://" class="link">АКСЕССУАРЫ</a></li>
                <li><a href="http://" class="link">ВЕЛОСТАНКИ</a></li>
            </ul>
        </nav>
        <div class="buttons">
            <a href="http://"><img src="../icons/search.svg" alt="поиск" srcset=""></a>
            <a href="http://"><img src="../icons/profile.svg" alt="профиль" srcset=""></a>
            <a href="http://"><img src="../icons/favourites.svg" alt="избраннное" srcset=""></a>
            <a href="http://"><img src="../icons/cart.svg" alt="корзина" srcset=""></a>
        </div>
    </div>
    </header>
</template>

<style>
header{
    background-color: #AEDE90;
}
.header{
    padding: 23px 318px;
    display: flex;
    gap: 144px;
    justify-content: space-between;
    align-items: center;
}
.link{
      color: #032807;  
}
.links {
    display: flex;
    gap: 32px;
    list-style-type: none;
}
.buttons{
    display: flex;
    gap: 32px;
}
</style>