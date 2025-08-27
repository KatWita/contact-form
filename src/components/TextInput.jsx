import Label from './Label'
import './textinput.scss'

const TextInput = ({ type = 'text', label, name, error, defaultValue }) => {
	return (
		<div className={error ? 'input error' : 'input'}>
			<Label label={label} htmlFor={name} />
			<input type={type} name={name} className="input__input" defaultValue={defaultValue} />
			{error && <p className="error-msg">{error}</p>}
		</div>
	)
}
export default TextInput
