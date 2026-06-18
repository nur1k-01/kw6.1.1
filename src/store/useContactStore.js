import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export const useContactStore = create(
  immer((set) => ({
    contacts: [
      { id: '1', name: 'Нурмухаммад', phone: '+996 (559) 033-313' },
    ],

    addContact: (name, phone) =>
      set((state) => {
        state.contacts.unshift({
          id: Date.now().toString(),
          name,
          phone,
        });
      }),

    deleteContact: (id) =>
      set((state) => {
        const index = state.contacts.findIndex((c) => c.id === id);
        if (index !== -1) {
          state.contacts.splice(index, 1);
        }
      }),
  }))
);