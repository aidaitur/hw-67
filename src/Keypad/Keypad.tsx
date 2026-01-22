import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { addDigit, removeDigit, submit, reset } from './keypadSlice';

const buttons = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '<', '0', 'E'] as const;

const Keypad = () => {
    const dispatch = useDispatch();
    const keypad = useSelector((state: RootState) => state.keypad);

    return (
        <div style={{ textAlign: 'center' }}>
            <div>{'*'.repeat(keypad.input.length)}</div>
            <div>{keypad.status === 'success' ? 'Access Granted' : ''}</div>
            <div>{keypad.status === 'error' ? 'Access Denied' : ''}</div>

            <div>
                {buttons.map(btn => (
                    <button
                        key={btn}
                        onClick={() => {
                            if (btn === '<') dispatch(removeDigit());
                            else if (btn === 'E') dispatch(submit());
                            else dispatch(addDigit(btn));
                        }}
                    >
                        {btn}
                    </button>
                ))}
            </div>

            {keypad.status !== 'idle' && (
                <button onClick={() => dispatch(reset())}>Reset</button>
            )}
        </div>
    );
};

export default Keypad;
