<script>
import Header from '../../components/Header.vue';
import Footer from '../../components/Footer.vue';
export default{
    components:  {Header, Footer},
}
</script>

<template>
    <Header />

    <main class="Authentification">
        <div class="login-register">
            <h1>Войти</h1>
            <a href="/" class="auth-text">Регистрация</a>
        </div>
        <div class="auth-cont">
            <input type="email" name="email" id="email-auth" placeholder="ваше E-mail">
            <input type="password" name="password" id="pass-auth" placeholder="Пароль">
            <button class="auth-btn">Войти</button>
        </div>
    </main>

    <Footer />
</template>

<style>

</style>