import { baseApi } from '@/shared/api'
import { API_V1_URL } from '@/shared/constants'
import { MeData, meSchema } from '@/entities/auth'

export const authApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getMe: build.query<MeData, void>({
      query: () => `${API_V1_URL}/auth/me`,
      transformResponse: (response: unknown) => {
        return meSchema.parse(response)
      },
    }),
  }),
})

export const {
  useGetMeQuery,
  useLazyGetMeQuery,
} = authApi
