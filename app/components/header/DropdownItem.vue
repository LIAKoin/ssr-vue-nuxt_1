<template>
    <div class="dropdown__item">
        <slot name="label" :innerControl="DropdownControl"></slot>
        <ul class="dropdown__item-list">
            <slot v-if="DropdownControl.isActive.value"></slot>
        </ul>
    </div>
</template>

<script setup lang="ts">
    import { useDropdown } from "~/services/utils";
    const DropdownControl = useDropdown();
</script>

<style lang="scss" scoped>
    .dropdown {
        &__item {
            padding: 5px 0;
        }
    }
</style>