'use client'

import clsx from 'clsx'
import { Button } from '@/shared/ui/Button'
import { FilterArrowIcon } from '@/shared/ui/icons/FilterArrowIcon'
import s from './SortableColumnHeader.module.scss'

type SortableColumnHeaderProps = {
  label: string
  ariaLabel: string
  isActive: boolean
  direction: 'asc' | 'desc'
  onSort: () => void
}

export const SortableColumnHeader = ({
  label,
  ariaLabel,
  isActive,
  direction,
  onSort,
}: SortableColumnHeaderProps) => (
  <span
    className={s.sortableHeader}
    aria-sort={isActive ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}
  >
    {label}
    <Button iconOnly className={s.sortButton} aria-label={ariaLabel} onClick={onSort}>
      <span className={s.sortArrows}>
        <FilterArrowIcon
          className={clsx(s.sortArrow, {
            [s.sortArrowActive]: isActive && direction === 'asc',
          })}
        />
        <FilterArrowIcon
          className={clsx(s.sortArrow, {
            [s.sortArrowActive]: isActive && direction === 'desc',
          })}
        />
      </span>
    </Button>
  </span>
)
