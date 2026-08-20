import { useSlots } from 'vue';

export function useHasSlots(slotNames: string[]) {
  const slots = useSlots();

  return slotNames.map((slotName) => Boolean(slots[slotName]));
}

export function useHasSlot(slotName: string) {
  return useHasSlots([slotName]).at(0) || false;
}
