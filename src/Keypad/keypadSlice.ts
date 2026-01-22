import { createSlice } from '@reduxjs/toolkit';

const CORRECT_PIN = '1337';

const initialState = {
    input: '',
    status: 'idle',
};

const keypadSlice = createSlice({
    name: 'keypad',
    initialState,
    reducers: {
        addDigit(state, action) {
            if (state.input.length < 4 && state.status === 'idle') {
                state.input += action.payload;
            }
        },
        removeDigit(state) {
            state.input = state.input.slice(0, -1);
        },
        submit(state) {
            state.status = state.input === CORRECT_PIN ? 'success' : 'error';
        },
        reset(state) {
            state.input = '';
            state.status = 'idle';
        },
    },
});

export const { addDigit, removeDigit, submit, reset } = keypadSlice.actions;
export const keypadReducer = keypadSlice.reducer;
