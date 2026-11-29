import PropTypes from 'prop-types'
import './style.css'

export default function Input({
    inputType,
    inputId,
    inputName,
    inputPlaceholder,
    required = false,
    accept,
    autoComplete,
}) {
    return (
        <div className="input-container">
            <input
                type={inputType}
                id={inputId}
                name={inputName}
                placeholder={inputPlaceholder}
                required={required}
                accept={accept}
                autoComplete={autoComplete}
            />
        </div>
    )
}

Input.propTypes = {
    inputType: PropTypes.string,
    inputId: PropTypes.string,
    inputName: PropTypes.string,
    inputPlaceholder: PropTypes.string,
    required: PropTypes.bool,
    accept: PropTypes.string,
    autoComplete: PropTypes.string,
}