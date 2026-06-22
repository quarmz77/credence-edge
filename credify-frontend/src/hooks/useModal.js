import { useState, useCallback } from 'react'

/**
 * Reusable modal state hook.
 * @param {*} [initialData] - optional default data
 *
 * Usage:
 *   const { isOpen, data, open, close } = useModal()
 *   <Modal isOpen={isOpen} onClose={close}>...</Modal>
 *   <button onClick={() => open(project)}>View</button>
 */
const useModal = (initialData = null) => {
  const [isOpen, setIsOpen] = useState(false)
  const [data, setData]     = useState(initialData)

  const open  = useCallback((payload = null) => { setData(payload); setIsOpen(true)  }, [])
  const close = useCallback(()               => { setIsOpen(false); setData(null)    }, [])
  const toggle = useCallback(()              => setIsOpen(prev => !prev),               [])

  return { isOpen, data, open, close, toggle, setData }
}

export default useModal
