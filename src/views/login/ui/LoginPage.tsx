'use client'

import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { buildLoginFormSchema, LoginFormField } from '@/features/auth'
import { useAppDispatch } from '@/shared/store'
import { useRouter } from 'next/navigation'
import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { Input } from '@/shared/ui/Input'
import { Typography } from '@/shared/ui/Typography'
import { useI18n } from '@/shared/i18n'
import s from './LoginPage.module.scss'
import {setAccessToken} from "@/shared/lib/authToken";
import {initializeSession} from "@/app/providers/store";
import {getLocalizedRoute, ROUTES} from "@/shared/constants";

/**
 * Sign In screen — markup only for now.
 *
 * There is no auth backend yet, so `handleSubmit` does not authenticate.
 * Wire it to the login API + session later (see plan). To preview the
 * private area meanwhile, set `localStorage.adminAccessToken` and reload.
 */
export const LoginPage = () => {
  const { locale, t } = useI18n()
  const dispatch = useAppDispatch()
  const router = useRouter()

  const schema = useMemo(() => buildLoginFormSchema(t), [t])

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormField>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  })

  const submitHandler = () => {
    // bмитируем сохранение токена
    setAccessToken('token')
    dispatch(initializeSession({ isAuthenticated: true }))
    router.replace(getLocalizedRoute(locale, ROUTES.main))
  }

  return (
    <Card className={s.card}>
      <Typography variant="h1" align="center" className={s.title}>
        {t('login.title')}
      </Typography>

      <form className={s.form} onSubmit={handleSubmit(submitHandler)} noValidate>
        <Input
          type="email"
          label={t('login.email')}
          placeholder={t('login.emailPlaceholder')}
          variant={errors.email ? 'error' : 'default'}
          error={errors.email?.message}
          {...register('email')}
          autoComplete="email"
        />
        <Input
          type="password"
          label={t('login.password')}
          variant={errors.password ? 'error' : 'default'}
          error={errors.password?.message}
          {...register('password')}
          autoComplete="current-password"
        />
        <Button
          type="submit"
          variant="primary"
          fullWidth
          className={s.submit}
          disabled={!isValid}
        >
          {t('login.submit')}
        </Button>
      </form>
    </Card>
  )
}
