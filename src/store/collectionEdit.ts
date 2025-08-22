import { create } from "zustand";

export type CollectionItem = { id: number; name: string; category: string; price: number };

type State = {
  items: CollectionItem[];
  filter: string;
  setItems: (items: CollectionItem[]) => void;
  reorder: (fromIndex: number, toIndex: number) => void;
  setFilter: (value: string) => void;
  reset: () => void;
};

export const useCollectionEditStore = create<State>((set, get) => ({
  items: [],
  filter: "",
  setItems: (items) => set({ items }),
  reorder: (fromIndex, toIndex) => {
    const current = [...get().items];
    const [moved] = current.splice(fromIndex, 1);
    current.splice(toIndex, 0, moved);
    set({ items: current });
  },
  setFilter: (value) => set({ filter: value }),
  reset: () => set({ items: [], filter: "" }),
}));


