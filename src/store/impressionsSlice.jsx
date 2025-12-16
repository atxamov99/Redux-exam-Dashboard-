import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  total: 231841,
  countries: [
    { name: 'USA', value: 43987, flag: '🇺🇸', code: 'US' },
    { name: 'Australia', value: 32648, flag: '🇦🇺', code: 'AU' },
    { name: 'Germany', value: 26563, flag: '🇩🇪', code: 'DE' },
    { name: 'Spain', value: 21514, flag: '🇪🇸', code: 'ES' },
    { name: 'Argentina', value: 43987, flag: '🇦🇷', code: 'AR' },
  ],
  worldMapData: [
    { region: 'North America', active: true },
    { region: 'South America', active: true },
    { region: 'Europe', active: true },
    { region: 'Asia', active: false },
    { region: 'Africa', active: false },
    { region: 'Oceania', active: true },
  ],
}

const impressionsSlice = createSlice({
  name: 'impressions',
  initialState,
  reducers: {
    incrementImpressions: (state, action) => {
      state.total += action.payload
      const perCountry = Math.round(action.payload / state.countries.length)
      state.countries.forEach(c => {
        c.value += perCountry
      })
    },
    updateCountryImpressions: (state, action) => {
      const { code, value } = action.payload
      const country = state.countries.find(c => c.code === code)
      if (country) {
        const diff = value - country.value
        country.value = value
        state.total += diff
      }
    },
    addCountry: (state, action) => {
      state.countries.push(action.payload)
    },
    removeCountry: (state, action) => {
      const country = state.countries.find(c => c.code === action.payload)
      if (country) {
        state.total -= country.value
        state.countries = state.countries.filter(c => c.code !== action.payload)
      }
    },
  },
})

export const { incrementImpressions, updateCountryImpressions, addCountry, removeCountry } = impressionsSlice.actions
export default impressionsSlice.reducer
