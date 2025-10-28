import { ref, type Ref } from "vue";
import arrowUp from "~/assets/icons/arrowUp.svg";
import arrowDown from "~/assets/icons/arrowDown.svg";

interface IDropdownUtil {
    isActive: Ref<boolean, boolean>,

    toggleActive(): void,
    getArrowURL(): string,
}

export function useDropdown(initial:boolean = false): IDropdownUtil {
    const isActive = ref(initial);
    const toggleActive = () => isActive.value = !isActive.value;
    const getArrowURL = () => isActive.value ? arrowDown : arrowUp;
  
    return { isActive, toggleActive, getArrowURL }
  }