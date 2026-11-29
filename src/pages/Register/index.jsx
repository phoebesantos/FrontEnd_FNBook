import { useState } from 'react'
import { Input } from '../../components'
import { createUser } from '../../services/users'
import './style.css'

export default function Register() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const profilePictureFile = formData.get('foto-perfil')

    setFeedback(null)
    setIsSubmitting(true)

    try {
      const profilePicture = profilePictureFile instanceof File && profilePictureFile.size > 0
        ? await readFileAsDataUrl(profilePictureFile)
        : null

      await createUser({
        name: formData.get('nome').trim(),
        email: formData.get('email').trim(),
        password: formData.get('senha'),
        profilePicture,
        stateId: null,
        userType: 'usuario',
      })

      form.reset()
      setFeedback({
        type: 'success',
        message: 'Conta criada com sucesso. Faça login para continuar.',
      })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof TypeError
          ? 'Não foi possível conectar à API. Verifique se o backend está em execução.'
          : error instanceof Error
            ? error.message
            : 'Não foi possível criar a conta. Tente novamente.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="main-container-auth">
      <div className="image">
        <div className="image-tittle">
          <h1>Fake News Book</h1>
          <p>menos FOFOCAS, <span>mais FATOS</span></p>
        </div>
      </div>
      <div className="main-container-content">
        <div className="logotype"><a href="/">FN Book</a></div>
        <div className="main-container-section">
          <h1>Cadastro</h1>
          <p className="bem-vindo">Bem vindo(a)! É um prazer ter você conosco</p>
          <form className="formulario" onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome completo</label>
            <Input
              inputType="text"
              inputId="nome"
              inputName="nome"
              inputPlaceholder="Mario dos Santos"
              autoComplete="name"
              required
            />
            <label htmlFor="email">Email</label>
            <Input
              inputType="email"
              inputId="email"
              inputName="email"
              inputPlaceholder="name@example.com"
              autoComplete="email"
              required
            />
            <div className="container-data-foto">
              <div className="input-group">
                <label htmlFor="foto-perfil">Foto de perfil</label>
                <Input
                  inputType="file"
                  inputId="foto-perfil"
                  inputName="foto-perfil"
                  inputPlaceholder=""
                  accept="image/*"
                />
              </div>
            </div>
            <p className="register-notice">
              A API ainda não salva data de nascimento. Esse campo ficará indisponível até o backend dar suporte.
            </p>
            <label htmlFor="senha">Senha</label>
            <Input
              inputType="password"
              inputId="senha"
              inputName="senha"
              inputPlaceholder=""
              autoComplete="new-password"
              required
            />
            {feedback && (
              <p
                className={`auth-feedback ${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
              >
                {feedback.message}
              </p>
            )}
            <input
              type="submit"
              value={isSubmitting ? 'Criando conta...' : 'Criar conta'}
              className="buttonLogin"
              disabled={isSubmitting}
            />
          </form>
          <p className="main-container-content-link">Já possui uma conta? <a href="/login">Faça login aqui</a></p>
        </div>
      </div>
    </div>
  )
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Não foi possível ler a foto de perfil.'))
    reader.readAsDataURL(file)
  })
}
