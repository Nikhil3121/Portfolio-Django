import { useEffect } from 'react'
import { profile } from '../data/profile'

const BASE = profile.seo.title

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE}` : BASE
    return () => { document.title = BASE }
  }, [title])
}

export default useDocumentTitle
