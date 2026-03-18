import { ref, computed } from 'vue';

export function useCounter(initialValue = 0, { min = 0, max = Infinity } = {}) {
  const count = ref(initialValue);

  const isAtMin = computed(() => count.value <= min);
  const isAtMax = computed(() => count.value >= max);

  const increment = () => {
    if (count.value < max) count.value++;
  };

  const decrement = () => {
    if (count.value > min) count.value--;
  };

  const reset = () => {
    count.value = initialValue;
  };

  return { count, increment, decrement, reset, isAtMin, isAtMax };
}
