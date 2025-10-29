import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import Constants from 'expo-constants';

const API_BASE_URL: string = (Constants?.expoConfig?.extra?.API_BASE_URL as string) || 'http://localhost:5000';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }: any) => {
      const token = (getState()?.auth?.accessToken as string | undefined) || undefined;
      if (token) headers.set('authorization', `Bearer ${token}`);
      headers.set('content-type', 'application/json');
      return headers;
    }
  }),
  tagTypes: ['Equipment', 'Booking', 'Auth'],
  endpoints: (builder) => ({
    requestOtp: builder.mutation<{ success: boolean }, { mobile: string }>({
      query: (body) => ({ url: '/auth/otp/request', method: 'POST', body })
    }),
    verifyOtp: builder.mutation<{ token: string; role: string }, { mobile: string; otp: string }>({
      query: (body) => ({ url: '/auth/otp/verify', method: 'POST', body })
    }),
    listEquipment: builder.query<any[], void>({
      query: () => ({ url: '/equipment', method: 'GET' }),
      providesTags: ['Equipment']
    })
  })
});

export const { useRequestOtpMutation, useVerifyOtpMutation, useListEquipmentQuery } = api;
