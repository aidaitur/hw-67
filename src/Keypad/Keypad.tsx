import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { addDigit, removeDigit, submit, reset } from './keypadSlice';

const buttons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '<', '0', 'E',
];

const Keypad = () => {
    const dispatch = useDispatch();
    const keypad = useSelector((state: RootState) => state.keypad);

    const getButtonClass = (btn: string) => {
        if (btn === 'E') return 'btn btn-success w-100';
        if (btn === '<') return 'btn btn-warning w-100';
        return 'btn btn-secondary w-100';
    };

    const handleClick = (btn: string) => {
        if (btn === '<') dispatch(removeDigit());
        else if (btn === 'E') dispatch(submit());
        else dispatch(addDigit(btn));
    };

    return (
        <div className="container mt-4 text-center" style={{ maxWidth: 220 }}>
            <div className="fs-4 mb-2">
                {'*'.repeat(keypad.input.length)}
            </div>

            {keypad.status === 'success' && (
                <div className="text-success mb-2">Access Granted</div>
            )}

            {keypad.status === 'error' && (
                <div className="text-danger mb-2">Access Denied</div>
            )}

            <div className="row g-2">
                {buttons.map((btn) => (
                    <div className="col-4" key={btn}>
                        <button
                            className={getButtonClass(btn)}
                            onClick={() => handleClick(btn)}
                        >
                            {btn}
                        </button>
                    </div>
                ))}
            </div>

            {keypad.status !== 'idle' && (
                <button
                    className="btn btn-outline-secondary w-100 mt-3"
                    onClick={() => dispatch(reset())}
                >
                    Reset
                </button>
            )}
        </div>
    );
};

export default Keypad;
