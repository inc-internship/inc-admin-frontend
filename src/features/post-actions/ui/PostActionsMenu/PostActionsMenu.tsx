'use client'

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import clsx from 'clsx'
import { Button } from '@/shared/ui/Button'
import { HorizontalDots } from '@/features/post-actions/ui/icons/HorizontalDots'
import s from './PostActionsMenu.module.scss'

export type PostActionMenuItem = {
  key: string
  label: string
  onClick: () => void
  icon?: ReactNode
  disabled?: boolean
}

type Props = {
  items: PostActionMenuItem[]
  className?: string
  menuClassName?: string
  triggerClassName?: string
  ariaLabel?: string
  position?: 'absolute' | 'static'
}

export const PostActionsMenu = ({
  items,
  className,
  menuClassName,
  triggerClassName,
  ariaLabel = 'Post actions',
  position = 'absolute',
}: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const hasItems = items.length > 0

  const updateMenuPosition = () => {
    const trigger = rootRef.current
    const menu = menuRef.current
    if (!trigger || !menu) return

    const rect = trigger.getBoundingClientRect()
    const menuWidth = menu.offsetWidth || 220
    const menuHeight = menu.offsetHeight
    const gap = 4

    let left = rect.right - menuWidth
    left = Math.max(8, Math.min(left, window.innerWidth - menuWidth - 8))

    let top = rect.bottom + gap
    if (top + menuHeight > window.innerHeight - 8 && rect.top > menuHeight + gap) {
      top = rect.top - menuHeight - gap
    }

    menu.style.top = `${top}px`
    menu.style.left = `${left}px`
    menu.style.visibility = 'visible'
  }

  useLayoutEffect(() => {
    if (!isOpen) return

    updateMenuPosition()
    const rafId = window.requestAnimationFrame(() => updateMenuPosition())
    return () => window.cancelAnimationFrame(rafId)
  }, [isOpen, items.length])

  useEffect(() => {
    if (!isOpen) return

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node
      const clickedTrigger = rootRef.current?.contains(target)
      const clickedMenu = menuRef.current?.contains(target)

      if (!clickedTrigger && !clickedMenu) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    const timeoutId = window.setTimeout(() => {
      document.addEventListener('click', handleOutsideClick)
    }, 0)

    document.addEventListener('keydown', handleEscape)
    window.addEventListener('resize', updateMenuPosition)
    window.addEventListener('scroll', updateMenuPosition, true)

    return () => {
      window.clearTimeout(timeoutId)
      document.removeEventListener('click', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
      window.removeEventListener('resize', updateMenuPosition)
      window.removeEventListener('scroll', updateMenuPosition, true)
    }
  }, [isOpen])

  const menu =
    isOpen && hasItems && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={menuRef}
            className={clsx(s.menu, menuClassName)}
            role="menu"
            aria-label={ariaLabel}
            style={{ visibility: 'hidden' }}
          >
            {items.map(item => (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={s.item}
                onClick={() => {
                  if (item.disabled) return
                  item.onClick()
                  setIsOpen(false)
                }}
              >
                {item.icon ? <span className={s.icon}>{item.icon}</span> : null}
                <span className={s.label}>{item.label}</span>
              </button>
            ))}
          </div>,
          document.body,
        )
      : null

  return (
    <div
      className={clsx(
        s.root,
        position === 'static' && s.staticRoot,
        isOpen && s.rootOpen,
        className,
      )}
      ref={rootRef}
    >
      <Button
        iconOnly
        className={clsx(s.trigger, triggerClassName)}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        disabled={!hasItems}
        onClick={event => {
          event.stopPropagation()
          setIsOpen(prev => !prev)
        }}
      >
        <HorizontalDots />
      </Button>
      {menu}
    </div>
  )
}
