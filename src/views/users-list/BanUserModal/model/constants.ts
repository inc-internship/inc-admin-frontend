import { AdminBanReason } from '@/entities/users'
import type { SelectOption } from '@/shared/ui/Select'

type Translate = (key: string) => string

export const getBanReasonOptions = (t: Translate): SelectOption[] => [
  {
    value: AdminBanReason.BAD_BEHAVIOR,
    label: t('userBanModal.reasons.badBehavior'),
  },
  {
    value: AdminBanReason.ADVERTISING_PLACEMENT,
    label: t('userBanModal.reasons.advertisingPlacement'),
  },
  {
    value: AdminBanReason.ANOTHER_REASON,
    label: t('userBanModal.reasons.anotherReason'),
  },
]
