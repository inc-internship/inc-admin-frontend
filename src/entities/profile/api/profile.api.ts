// import { baseApi } from '@/shared/api/baseApi'
// import { API_V1_URL, BASE_URL } from '@/shared/constants'
// import type {
//   Profile
// } from '../model/profile.types'
//
// export const profileApi = baseApi.injectEndpoints({
//   endpoints: build => ({
//     getProfile: build.query<Profile, { userId: string }>({
//       query: ({ userId }) => `${API_V1_URL}/profile/${userId}`,
//       providesTags: ['Profile'],
//     }),
//   }),
// })
//
// export const {
//   useGetProfileQuery,
// } = profileApi

import { gql } from '@apollo/client'

export const GET_PROFILE = gql`
  query GetProfile($publicId: String!) {
    user(publicId: $publicId) {
      id
      username
      firstName
      lastName
      avatarUrl
      createdAt
      profileLink
      isBlocked
      followersCount
      followingCount
    }
  }
`
