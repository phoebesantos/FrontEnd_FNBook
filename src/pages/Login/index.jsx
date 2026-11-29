import { useState } from 'react'
import { Input } from '../../components'
import { useNavigate } from 'react-router-dom'
import { signIn } from '../../services/auth'
import './style.css'

export default function Login() {
    const navigate = useNavigate()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        setErrorMessage('')
        setIsSubmitting(true)

        try {
            await signIn(formData.get('email').trim(), formData.get('senha'))
            navigate('/', { replace: true })
        } catch (error) {
            setErrorMessage(error instanceof Error
                ? error.message
                : 'Não foi possível entrar. Tente novamente.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="main-container-auth">
            <div className="image">
                <div className="image-tittle">
                    <h1>Fake News Book</h1>
                    <p>menos FOFOCA, <span>mais FATOS</span></p>
                </div>
            </div>
            <div className="main-container-content">
                <div className="logotype"><a href="/">FN Book</a></div>

                <div className="main-container-section">
                    <h1 style={{marginTop: 0}}>Login</h1>
                    <p className="bem-vindo">Bem vindo(a) de volta! Faça login para continuar</p>
                    <form className="formulario" onSubmit={handleSubmit}>
                        <label htmlFor="email">Email</label>
                        <Input
                            inputType="email"
                            inputId="email"
                            inputName="email"
                            inputPlaceholder="name@example.com"
                            autoComplete="email"
                            required
                        />
                        <label htmlFor="senha">Senha</label>
                        <Input
                            inputType="password"
                            inputId="senha"
                            inputName="senha"
                            inputPlaceholder=""
                            autoComplete="current-password"
                            required
                        />
                        {errorMessage && (
                            <p className="auth-feedback error" role="alert">
                                {errorMessage}
                            </p>
                        )}
                        <input
                            type="submit"
                            value={isSubmitting ? 'Entrando...' : 'Entrar'}
                            className="buttonLogin"
                            disabled={isSubmitting}
                        />
                    </form>
                    <p className="main-container-content-link">Não possui uma conta ainda? <a href="/register">Crie uma gratuitamente</a></p>
                </div>
            </div>
        </div>
    )
}
