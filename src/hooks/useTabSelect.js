import { useEffect } from 'react'
import { scrollToId } from '../components/common/ui'
import { openView } from './useRouter'

const EVENT = 'sentinel:select-tab'

// Called by the header menus: jump to a section and, when given, pick a tab inside it.
export const goToTarget = ({ page, section, group, tab }) => {
  if (page) { openView(page); return }
  const pick = () => group != null && tab != null && window.dispatchEvent(new CustomEvent(EVENT, { detail: { group, tab } }))
  pick()
  // The tabs may not be mounted yet if an inner page was open, so select again after scrolling back.
  if (section) { scrollToId(section); setTimeout(pick, 120) }
}

// Used by tabbed sections to react to header menu clicks.
export function useTabSelect(group, setTab) {
  useEffect(() => {
    const on = (e) => { if (e.detail.group === group) setTab(e.detail.tab) }
    window.addEventListener(EVENT, on)
    return () => window.removeEventListener(EVENT, on)
  }, [group, setTab])
}
