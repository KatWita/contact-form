import './label.scss'

const Label = ({ label, htmlFor }) => {
	return (
		<label className="input__label" htmlFor={htmlFor}>
			{label} <span className="input__star">*</span>
		</label>
	)
}
export default Label
