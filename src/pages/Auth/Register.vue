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
            <a href="/" class="auth-text">Войти</a>
            <h1>Регистрация</h1>
        </div>
        <div class="auth-cont">
            <input type="text" name="name" placeholder="Введите ваше имя">
            <input type="email" name="email" id="email-auth" placeholder="ваше E-mail">
            <input type="password" name="password" id="pass-auth" placeholder="Пароль">
            <input type="password" name="password" id="pass-auth" placeholder="Повторите Пароль">
            <button class="auth-btn">Регистрация</button>
        </div>
    </main>

    <Footer />
</template>

<style>
    .Authentification{
        display: flex;
        flex-direction: column;
        padding: 60px 318px;
        justify-content: center;
        gap: 60px;
    }
    .login-register{
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 40px;
    }
    .Authentification h1{
        color: rgb(102, 102, 102);
        margin: 0;
        padding: 0;
        font-size: 48px;
    }
    .Authentification a{
        color: black;
        font-size: 48px;
    }
    .auth-cont{
        display: flex;
        flex-direction: column;
        gap: 30px;
        align-items: center;
    }
    .auth-cont input{
        width: 80%;
        height: 50px;
        font-size: 24px;
        background-color: white;
        border: none;
    }
    .auth-cont button{
        width: 80%;
        padding: 0;
        text-align: center;
        height: 50px;
        font-size: 24px;
    }
</style>