import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { MainContainer, Titulo, Campo, BotaoSalvar } from '../../styles'
import { Form } from './styles'
import { cadastrar } from '../../store/reducers/contatos'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState(0)
  const [email, setEmail] = useState('')

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    dispatch(
      cadastrar({
        nome,
        telefone,
        email
      })
    )
    navigate('/')
  }

  return (
    <MainContainer>
      <Titulo>Novo Contato</Titulo>

      <Form onSubmit={cadastrarContato}>
        <Campo
          value={nome}
          onChange={({ target }) => setNome(target.value)}
          type="text"
          placeholder="Nome do contato"
        />
        <Campo
          value={telefone}
          onChange={({ target }) => setTelefone(parseInt(target.value))}
          type="text"
          inputMode="numeric"
          placeholder="Telefone do contato"
        />
        <Campo
          value={email}
          onChange={({ target }) => setEmail(target.value)}
          min="0"
          type="text"
          placeholder="E-mail do contato"
        />

        <BotaoSalvar type="submit"> Cadastrar </BotaoSalvar>
      </Form>
    </MainContainer>
  )
}

export default Formulario
