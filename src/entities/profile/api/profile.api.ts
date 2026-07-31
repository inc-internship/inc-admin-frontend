// import { baseApi } from '@/shared/api'
import { baseApi } from '@/shared/api/baseApi'
import { API_V1_URL, BASE_URL } from '@/shared/constants'
import type {
  Profile
} from '../model/profile.types'

export const profileApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getProfile: build.query<Profile, { userId: string }>({
      query: ({ userId }) => `${API_V1_URL}/profile/${userId}`,
      providesTags: ['Profile'],
    }),
  }),
})

export const {
  useGetProfileQuery,
} = profileApi
