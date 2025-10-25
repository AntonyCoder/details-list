import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    items: [],
    currentService: null,
    loading: false,
    error: null,
}

const serviceSlice = createSlice({
    name: 'service',
    initialState,
    reducers: {
        //зарузка списка услуг
        fetchServiceRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchServiceSuccess: (state, action) => {
            state.loading = false;
            state.items = action.payload;
        },
        fetchServiceFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        //Загрузка деталей услуги
        fetchServiceDetailRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchServiceDetailSuccess: (state, action) => {
            state.loading = false;
            state.currentService = action.payload;
        },
        fetchServiceDetailFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        clearCurrentService: (state) => {
            state.currentService = null;
        }
    }
})

export const {
    fetchServiceRequest,
    fetchServiceSuccess,
    fetchServiceFailure,
    fetchServiceDetailRequest,
    fetchServiceDetailSuccess,
    fetchServiceDetailFailure,
    clearCurrentService,
} = serviceSlice.actions;

export default serviceSlice.reducer