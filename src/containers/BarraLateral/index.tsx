import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { RootReducer } from '../../store'
import * as S from './styles'
import { Botao, Campo } from '../../styles'
import { alteraTermo } from '../../store/reducers/contatos'

type Props = {
  mostrarCampoPesquisa: boolean
}

const BarraLateral = ({ mostrarCampoPesquisa }: Props) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { termo } = useSelector((state: RootReducer) => state.contatos)

  return (
    <S.Aside>
      <div>
        {mostrarCampoPesquisa ? (
          <>
            <Campo
              type="text"
              placeholder="Buscar"
              value={termo}
              onChange={(evento) => dispatch(alteraTermo(evento.target.value))}
            />
          </>
        ) : (
          <Botao onClick={() => navigate('/')}>Voltar a lista de tarefas</Botao>
        )}
      </div>
    </S.Aside>
  )
}
export default BarraLateral
