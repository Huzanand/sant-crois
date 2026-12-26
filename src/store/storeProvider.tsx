'use client'

import { createContext, useRef, useContext } from 'react';
import { useStore } from 'zustand';

import { initialState, Store } from './store';
import { IStore } from '@/models';

export type storeApi = ReturnType<typeof Store>

export const StoreContext = createContext<storeApi | undefined>(undefined)

export interface storeProviderProps {
    children: React.ReactNode
    language?: string
}

export const StoreProvider = ({children, language = initialState.selectedInterfaceLanguage}: storeProviderProps) => {
    const storeRef = useRef<storeApi>();
    if(!storeRef.current) storeRef.current = Store({ ...initialState, selectedInterfaceLanguage: language })

    return (
        <StoreContext.Provider value={storeRef.current}>
            {children}
        </StoreContext.Provider>
    )
}

export const useOwnStore = <T,>(
    selector: (store: IStore) => T,
  ): T => { 
    const storeContext = useContext(StoreContext);

    if (!storeContext) throw new Error(`useOwnStore must be used within StoreProvider`)

    return useStore(storeContext, selector)
}

