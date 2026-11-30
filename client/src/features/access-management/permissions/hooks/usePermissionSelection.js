import { useCallback, useMemo, useState } from 'react'

const EMPTY = []

// Inactive module ke andar ke actions bhi inactive maane jaate hain
const isSelectable = (module, action) => Boolean(module.isActive && action.isActive)

export function usePermissionSelection({ roleId, modules = EMPTY, editable = true }) {
  // draft = { roleKey, ids: Set }. null matlab user ne abhi kuch badla nahi
  const [draft, setDraft] = useState(null)
  const roleKey = roleId == null ? null : String(roleId)

  const { serverSelected, lockedIds, selectableByModule, allSelectable } = useMemo(() => {
    const serverSelected = new Set() // granted + editable
    const lockedIds = [] // granted + inactive, kabhi revoke nahi honge
    const selectableByModule = new Map()
    const allSelectable = new Set()

    for (const module of modules) {
      const ids = []
      for (const action of module.actions ?? EMPTY) {
        if (isSelectable(module, action)) {
          ids.push(action.moduleActionId)
          allSelectable.add(action.moduleActionId)
          if (action.granted) serverSelected.add(action.moduleActionId)
        } else if (action.granted) {
          lockedIds.push(action.moduleActionId)
        }
      }
      selectableByModule.set(String(module.moduleId), ids)
    }

    return { serverSelected, lockedIds, selectableByModule, allSelectable }
  }, [modules])

  // Draft sirf usi role ka valid hai; unsaved na ho to server state hi selection hai
  const selected = useMemo(() => {
    const source = draft && draft.roleKey === roleKey ? draft.ids : serverSelected
    return new Set([...source].filter((id) => allSelectable.has(id)))
  }, [draft, roleKey, serverSelected, allSelectable])

  const updateSelection = useCallback(
    (updater) => {
      if (!editable || roleKey == null) return
      setDraft((prev) => {
        const base = prev && prev.roleKey === roleKey ? prev.ids : serverSelected
        const next = new Set(base)
        updater(next)
        return { roleKey, ids: next }
      })
    },
    [editable, roleKey, serverSelected],
  )

  const toggleAction = useCallback(
    (moduleActionId) => {
      if (!allSelectable.has(moduleActionId)) return
      updateSelection((next) => {
        if (next.has(moduleActionId)) next.delete(moduleActionId)
        else next.add(moduleActionId)
      })
    },
    [allSelectable, updateSelection],
  )

  const selectAllInModule = useCallback(
    (moduleId) => {
      const ids = selectableByModule.get(String(moduleId)) ?? EMPTY
      updateSelection((next) => ids.forEach((id) => next.add(id)))
    },
    [selectableByModule, updateSelection],
  )

  const clearAllInModule = useCallback(
    (moduleId) => {
      const ids = selectableByModule.get(String(moduleId)) ?? EMPTY
      updateSelection((next) => ids.forEach((id) => next.delete(id)))
    },
    [selectableByModule, updateSelection],
  )

  const reset = useCallback(() => setDraft(null), [])

  const isSelected = useCallback((moduleActionId) => selected.has(moduleActionId), [selected])

  const moduleStats = useMemo(() => {
    const stats = {}
    for (const [moduleKey, ids] of selectableByModule) {
      stats[moduleKey] = {
        selected: ids.filter((id) => selected.has(id)).length,
        total: ids.length,
      }
    }
    return stats
  }, [selectableByModule, selected])

  const getModuleStats = useCallback(
    (moduleId) => moduleStats[String(moduleId)] ?? { selected: 0, total: 0 },
    [moduleStats],
  )

  const overall = useMemo(
    () => ({ selected: selected.size, total: allSelectable.size }),
    [selected, allSelectable],
  )

  const isDirty = useMemo(
    () =>
      selected.size !== serverSelected.size || [...selected].some((id) => !serverSelected.has(id)),
    [selected, serverSelected],
  )

  // SYNC ke liye poori desired list: editable selection + inactive granted IDs
  const moduleActionIds = useMemo(
    () => Array.from(new Set([...selected, ...lockedIds])),
    [selected, lockedIds],
  )

  return {
    isSelected,
    isSelectable,
    toggleAction,
    selectAllInModule,
    clearAllInModule,
    getModuleStats,
    overall,
    isDirty,
    moduleActionIds,
    reset,
  }
}
