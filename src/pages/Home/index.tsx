import BotaoAdicionar from '../../components/BotaoAdicionar'
import BarraLateral from '../../containers/BarraLateral'
import ListaDeTarefas from '../../containers/ListaDeContatos'

const Home = () => (
  <>
    <BarraLateral mostrarCampoPesquisa />
    <ListaDeTarefas />
    <BotaoAdicionar />
  </>
)

export default Home
