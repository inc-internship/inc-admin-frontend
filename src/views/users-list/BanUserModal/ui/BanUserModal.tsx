'use client'

import { useState } from 'react'
import { AdminBanReason } from '@/entities/users'
import { useI18n } from '@/shared/i18n'
import { ConfirmActionModal } from '@/shared/ui/ConfirmActionModal'
import { Select } from '@/shared/ui/Select'
import { TextArea } from '@/shared/ui/TextArea'
import { getBanReasonOptions } from '../model/constants'
import s from './BanUserModal.module.scss'

type Props = {
  open: boolean
  isLoading?: boolean
  userName: string
  onConfirm: (payload: { reason: AdminBanReason; customReason?: string }) => Promise<void> | void
  onCancel: () => void
}

export const BanUserModal = ({
  open,
  isLoading = false,
  userName,
  onConfirm,
  onCancel,
}: Props) => {
  const { t } = useI18n()
  const reasonOptions = getBanReasonOptions(t)

  const [reason, setReason] = useState<string | null>(null)
  const [customReason, setCustomReason] = useState('')
  const [wasOpen, setWasOpen] = useState(open)

  // Reset form when the modal is opened again (incl. same mount with open toggled).
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setReason(null)
      setCustomReason('')
    }
  }

  const isAnotherReason = reason === AdminBanReason.ANOTHER_REASON
  const trimmedCustomReason = customReason.trim()
  const canConfirm = reason !== null && (!isAnotherReason || trimmedCustomReason.length > 0)

  const confirmHandler = () => {
    if (!reason || !canConfirm) return

    onConfirm({
      reason: reason as AdminBanReason,
      customReason: isAnotherReason ? trimmedCustomReason : undefined,
    })
  }

  const cancelHandler = () => {
    setReason(null)
    setCustomReason('')
    onCancel()
  }

  return (
    <ConfirmActionModal
      open={open}
      isLoading={isLoading}
      title={t('userBanModal.title')}
      description={t('userBanModal.confirm', { userName })}
      onConfirm={confirmHandler}
      onCancel={cancelHandler}
      actionsOrder="cancel-first"
      confirmDisabled={!canConfirm}
      className={s.modal}
      bodyClassName={s.body}
      footerClassName={s.footer}
    >
      <Select
        options={reasonOptions}
        value={reason}
        onChange={setReason}
        placeholder={t('userBanModal.reasonPlaceholder')}
        disabled={isLoading}
        className={s.select}
      />
      {isAnotherReason && (
        <TextArea
          label={t('userBanModal.reasonLabel')}
          value={customReason}
          onChange={e => setCustomReason(e.target.value)}
          disabled={isLoading}
          rows={3}
          className={s.textArea}
        />
      )}
    </ConfirmActionModal>
  )
}
