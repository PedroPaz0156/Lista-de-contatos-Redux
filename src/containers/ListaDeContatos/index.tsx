import { useSelector } from 'react-redux'
import { MainContainer } from '../../styles/index'
import { RootReducer } from '../../store'

import Contato from '../../components/ContatoCard'

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const { termo } = useSelector((state: RootReducer) => state.contatos)

  const filtraContatos = () => {
    let contatosFiltrados = itens

    if (termo !== undefined) {
      contatosFiltrados = contatosFiltrados.filter(
        (item) => item.nome.toLowerCase().search(termo.toLowerCase()) >= 0
      )
      return contatosFiltrados
    } else {
      return itens
    }
  }

  const contatos = filtraContatos()

  return (
    <MainContainer>
      <ul>
        {contatos.map((t) => (
          <li key={t.telefone}>
            <Contato nome={t.nome} email={t.email} telefone={t.telefone} />
          </li>
        ))}
      </ul>
    </MainContainer>
  )
}

export default ListaDeContatos
