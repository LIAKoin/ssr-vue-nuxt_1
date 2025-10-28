<template>
    <header class="header">
        <div class="container">
            
            <Logo />

            <PhonesDropdown />
            
            <div class="header__btns">
                <button class="header__btn">
                    <img src="~/assets/icons/heart.svg" alt="Favorites" class="header__icon">
                </button>
                <button class="header__btn">
                    <img src="~/assets/icons/shopCart.svg" alt="Shop Cart" class="header__icon">
                </button>
            </div>

        </div>
    </header>
</template>

<script setup lang="ts">
    import Logo from './Logo.vue';
    import PhonesDropdown from './PhonesDropdown.vue';

</script>

<style lang="scss" scoped>
    .header {
        display: flex;
        justify-content: center;
        align-content: center;

        > .container {
            display: grid;
            grid-template-columns: auto 1fr auto;
            align-items: center;
            gap: 65px;
        }

        &__icon {
            width: 22px;
            height: 22px;

            object-fit: contain;
        }

        &__dropdown-content {
            display: flex;
            align-items: center;
        }

        &__dropdown {
            padding: 0 15px;
        }

        &__btns {
            display: flex;
            justify-content: flex-end;
            align-items: center;
        }

        &__btn {
            padding: 20px;
        }
    }
</style>