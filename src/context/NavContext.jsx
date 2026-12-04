import { createContext, useContext } from 'react'

export const NavContext = createContext({ route: { name: 'home' }, go: () => {} })
export const useNav = () => useContext(NavContext)
