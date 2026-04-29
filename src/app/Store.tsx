import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { produce } from "immer";
import dayjs from "dayjs";


const initialState = {
      Token: "",
}

// Step 2: Reusable setter creator
const createSimpleSetter = (key) => (set) => (value) =>
  set(
    produce((draft) => {
      draft[key] = value;
    }),
  );

const useStore = create(
  devtools(
    persist(
      (set) => {
        const setters = Object.keys(initialState).reduce((acc, key) => {
          const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
          acc[`set${capitalizedKey}`] = createSimpleSetter(key)(set);
          return acc;
        }, {});
        return {
          ...initialState,
          ...setters,
        };
      },
      {
        name: "patient-analytics-dashboard-store",
        storage: {
          getItem: (key) => {
            const storedValue = localStorage.getItem(key);
            return storedValue ? JSON.parse(storedValue) : null;
          },
          setItem: (key, value) =>
            localStorage.setItem(key, JSON.stringify(value)),
          removeItem: (key) => localStorage.removeItem(key),
        },
      },
    ),
  ),
);

export { useStore };
