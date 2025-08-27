import { useActionState, useState } from 'react'
import Label from './components/Label'
import TextInput from './components/TextInput'
import successIcon from './assets/icon-success-check.svg'

function App() {
	const [activeRadio, setActiveRadio] = useState(null)
	const [isSent, setIsSent] = useState(false)

	const showToast = () => {
		setIsSent(true)

		setTimeout(() => {
			setIsSent(false)
		}, 3000)
	}

	const handleSubmit = async (prevState, formData) => {
		await new Promise(resolve => setTimeout(resolve, 1500))
		const data = Object.fromEntries(formData)

		const firstName = data['first-name']
		const lastName = data['last-name']
		const email = data['email']
		const query = data['query-type']
		const message = data['message']
		const consent = data['consent']

		const emailRegex =
			/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i

		const required = 'This field is required'
		const formState = {
			firstName,
			lastName,
			email,
			query,
			message,
			consent,
		}

		if (firstName.length === 0) {
			formState.firstNameError = required
		}

		if (lastName.length === 0) {
			formState.lastNameError = required
		}

		if (email.length === 0) {
			formState.emailError = required
		}

		if (!emailRegex.test(email)) {
			formState.emailError = 'Please enter a valid email address'
		}

		if (!query) {
			formState.queryError = 'Please select a query type'
		}

		if (message.length === 0) {
			formState.msgError = required
		}

		if (!consent) {
			formState.consentError = 'To submit this form, please consent to beeing contracted'
		}

		if (
			formState.firstNameError ||
			formState.lastNameError ||
			formState.emailError ||
			formState.queryError ||
			formState.msgError ||
			formState.consentError
		) {
			return formState
		} else {
			showToast()
			console.log(data)
			setActiveRadio(null)
		}
	}

	const [state, formAction, isPending] = useActionState(handleSubmit, {})

	return (
		<main>
			<form className="form" action={formAction}>
				<h1 className="form__header">Contact Us</h1>
				<div className="form__full-name">
					<TextInput
						label="First Name"
						name="first-name"
						error={state?.firstNameError}
						defaultValue={state?.firstName}
					/>
					<TextInput label="Last Name" name="last-name" error={state?.lastNameError} defaultValue={state?.lastName} />
				</div>
				<TextInput label="Email Address" name="email" error={state?.emailError} defaultValue={state?.email} />
				<div className="form__query">
					<Label label="Query Type" />

					<div className="form__radio-box">
						<label
							className={activeRadio === 1 ? 'form__radio active' : 'form__radio'}
							onClick={() => setActiveRadio(1)}
						>
							<input
								type="radio"
								name="query-type"
								value="general enquiry"
								defaultChecked={state?.query === 'general enquiry'}
							/>
							<span>General Enquiry</span>
						</label>

						<label
							className={activeRadio === 2 ? 'form__radio active' : 'form__radio'}
							onClick={() => setActiveRadio(2)}
						>
							<input
								type="radio"
								name="query-type"
								value="support request"
								defaultChecked={state?.query === 'support request'}
							/>
							<span>Support Request</span>
						</label>
					</div>
					{state?.queryError && <p className="error-msg">{state.queryError}</p>}
				</div>

				<div className={state?.msgError ? 'form__message error' : 'form_message'}>
					<Label label="Message" />
					<textarea name="message" defaultValue={state?.message} />
					{state?.msgError && <p className="error-msg">{state.msgError}</p>}
				</div>

				<div className="form__checkbox">
					<div className="form__checkbox-content">
						<input
							type="checkbox"
							name="consent"
							id="consent"
							value="agreed"
							defaultChecked={state?.consent === 'agreed'}
						/>
						<label htmlFor="consent">
							I<span className="form__checkbox-hereby"> hereby</span> consent to beeing contacted by the team{' '}
							<span className="form__checkbox-star">*</span>
						</label>
					</div>
					{state?.consentError && <p className="error-msg">{state.consentError}</p>}
				</div>

				<button type="submit" className="form__btn-submit" disabled={isPending}>
					{isPending ? 'Submitting' : 'Submit'}
				</button>
			</form>

			<div className={isSent ? 'toast show' : 'toast'}>
				<div className="toast__header">
					<img src={successIcon} />
					<p>Message Sent!</p>
				</div>
				<p className="toast__text">Thanks for completing the form. We'll be in touch soon!</p>
			</div>
		</main>
	)
}

export default App
