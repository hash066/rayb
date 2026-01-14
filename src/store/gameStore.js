import { create } from 'zustand';

const useGameStore = create((set) => ({
    treasuresFound: 0,
    totalTreasures: 3,
    isLettersUnlocked: false,
    findTreasure: () => set((state) => {
        const newCount = state.treasuresFound + 1;
        return {
            treasuresFound: newCount,
            isLettersUnlocked: newCount >= state.totalTreasures
        };
    }),
    resetGame: () => set({ treasuresFound: 0, isLettersUnlocked: false })
}));

export default useGameStore;
