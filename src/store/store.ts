import { configureStore } from '@reduxjs/toolkit';
import { keypadReducer } from '../Keypad/keypadSlice';

const store = configureStore({
    reducer: {
        keypad: keypadReducer,
    },
});

export default store;
