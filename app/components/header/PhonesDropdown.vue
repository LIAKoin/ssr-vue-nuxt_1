<template>
    <div class="dropdown" ref="DropdownRoot">

        <span class="dropdown__text" @click="DropdownControl.toggleActive">
            <img src="~/assets/icons/phone.svg" alt="Phone" class="header__icon">
            Выберите модель смартфона
            <img :src="DropdownControl.getArrowURL()" alt="" class="dropdown__icon">
        </span>

        <ul class="dropdown__list" v-if="DropdownControl.isActive.value">
            <li class="dropdown__list-item" v-for="(phonesList, manufacturer) in phones" :key="manufacturer" :list="phonesList">

                <DropdownItem>
                    <template #label="{ innerControl }" >
                        <span class="dropdown__list-text" @click="innerControl.toggleActive">
                            {{ manufacturer }}
                            <img :src="innerControl.getArrowURL()" alt="" class="dropdown__icon">
                        </span>
                    </template>

                    <li class="dropdown__sublist-item" v-for="(item, index) in phonesList" :key="index">
                        <button>{{ item }}</button>
                    </li>
                </DropdownItem>

            </li>
        </ul>

    </div>
</template>

<script setup lang="ts">
    import DropdownItem from './DropdownItem.vue';
    import { ref } from 'vue';
    import { useDropdown } from '~/services/utils';

    const DropdownRoot = ref<HTMLElement | null>(null);

    const DropdownControl = useDropdown();

    const phones = {
        "Apple": ["iPhone 12", "iPhone 12 Max", "iPhone 13", "iPhone 13 Max", "iPhone 13 Max Pro"],
        "INOI": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
        "Nokia": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
        "Oppo": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
        "Xiaomi": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
        "Realme": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
        "Samsung": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
        "Sony": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
        "Vivo": ["Some Phone 1", "Some Phone 2", "Some Phone 3"],
    };

    onMounted(() => {
        document.addEventListener('click', outsideClick)
    })
    onBeforeUnmount(() => {
        document.removeEventListener('click', outsideClick)
    })

    function outsideClick(e: MouseEvent) {
        if (!DropdownRoot.value?.contains(e.target as Node)) {
            DropdownControl.isActive.value = false;
        }
    }
</script>

<style lang="scss" scoped>
    .dropdown {
        position: relative;
        width: fit-content;

        &__icon {
            height: 6px;
            width: auto;

            object-fit: contain;
        }

        &__text {
            display: inline-flex;
            align-items: center;
            gap: 15px;

            padding: 0 10px;

            font-weight: 500;
            font-size: 15px;
        }

        &__sublist-item {
            font-size: 15px;
            padding: 5px 0 5px 20px;

            transition: color .3s;

            > button {
                &.selected, &:hover {
                    color: #FFA542;
                }
            }
        }

        &__list {
            position: absolute;
            width: 100%;
            padding: 10px 30px 30px;
            border-radius: 0 0 30px 30px;

            font-size: 17px;

            background-color: #EAEAEA;

            &:empty {
                display: none;
            }
        }

        &__list-text {
            display: flex;
            justify-content: space-between;

            width: 150px;
        }
    }
</style>