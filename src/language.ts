import { createContext, useContext } from 'react'
import { content } from './content.ts'
import type { Lang } from './content.ts'

export const LangContext = createContext<Lang>('en')

/** All text for the language of the current page. */
export const useText = () => content[useContext(LangContext)]
