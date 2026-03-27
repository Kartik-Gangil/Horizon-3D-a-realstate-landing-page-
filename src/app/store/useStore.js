import { create } from 'zustand';

export const useStore = create((set) => ({
    currentSection: 0,
    setSection: (index) => set({ currentSection: index }),
    isMoving: false,
    setMoving: (bool) => set({ isMoving: bool }),
    
    // Theme state
    theme: 'light',
    toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'light' ? 'dark' : 'light' 
    })),
    
    // Material customization
    floorMaterial: 'oak',
    setFloorMaterial: (material) => set({ floorMaterial: material }),
}));