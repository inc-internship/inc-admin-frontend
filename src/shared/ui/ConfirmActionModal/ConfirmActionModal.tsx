'use client'

import type { ReactNode } from 'react'
import clsx from 'clsx'
import {
  BaseModal,
  ModalBody,
  ModalClose,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@/shared/ui/BaseModal'
import { Button } from '@/shared/ui/Button'
import { Spinner } from '@/shared/ui/Spinner'
import { CloseIcon } from '@/shared/ui/icons/CloseIcon'
import { useI18n } from '@/shared/i18n'
import s from './ConfirmActionModal.module.scss'

export type ConfirmActionModalProps = {
  open: boolean
  isLoading?: boolean
  title: string
  description: ReactNode
  onConfirm: () => void | Promise<void>
  onCancel: () => void
  confirmLabel?: string
  cancelLabel?: string
  /** Mockup ban/unban: cancel first (No primary). Delete: confirm first (Yes primary). */
  actionsOrder?: 'confirm-first' | 'cancel-first'
  confirmDisabled?: boolean
  children?: ReactNode
  className?: string
  bodyClassName?: string
  footerClassName?: string
}

export const ConfirmActionModal = ({
  open,
  isLoading = false,
  title,
  description,
  onConfirm,
  onCancel,
  confirmLabel,
  cancelLabel,
  actionsOrder = 'confirm-first',
  confirmDisabled = false,
  children,
  className,
  bodyClassName,
  footerClassName,
}: ConfirmActionModalProps) => {
  const { t } = useI18n()

  const confirmButton = (
    <Button
      key="confirm"
      variant={actionsOrder === 'confirm-first' ? 'primary' : 'outlined'}
      onClick={onConfirm}
      disabled={isLoading || confirmDisabled}
    >
      {confirmLabel ?? t('common.yes')}
    </Button>
  )

  const cancelButton = (
    <Button
      key="cancel"
      variant={actionsOrder === 'cancel-first' ? 'primary' : 'outlined'}
      onClick={onCancel}
      disabled={isLoading}
    >
      {cancelLabel ?? t('common.no')}
    </Button>
  )

  return (
    <BaseModal open={open} className={clsx(s.content, className)} closeOnOverlay={!isLoading}>
      {isLoading ? (
        <div className={s.loaderState} aria-live="polite" aria-busy="true">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          <ModalHeader className={s.header}>
            <ModalTitle className={s.title}>{title}</ModalTitle>
            <ModalClose className={s.close} onClick={onCancel} disabled={isLoading}>
              <CloseIcon />
            </ModalClose>
          </ModalHeader>
          <ModalDescription className={s.description}>{description}</ModalDescription>
          {children ? <ModalBody className={clsx(s.body, bodyClassName)}>{children}</ModalBody> : null}
          <ModalFooter className={clsx(s.footer, footerClassName)}>
            {actionsOrder === 'cancel-first' ? (
              <>
                {cancelButton}
                {confirmButton}
              </>
            ) : (
              <>
                {confirmButton}
                {cancelButton}
              </>
            )}
          </ModalFooter>
        </>
      )}
    </BaseModal>
  )
}
