import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'

type ContatosState = {
  itens: Contato[]
  termo?: string
}

const initialState: ContatosState = {
  itens: [
    {
      nome: 'José Paulo da Silva',
      email: 'josepausil@gmail.com',
      telefone: 11111111
    },
    {
      nome: 'Maria Antonieta',
      email: 'marinieta@gmail.com',
      telefone: 222222222
    },
    {
      nome: 'Carlos Birinto',
      email: 'losbirinto@gmail.com',
      telefone: 33333333
    }
  ]
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    remover: (state, action: PayloadAction<number>) => {
      state.itens = [
        ...state.itens.filter((contato) => contato.telefone !== action.payload)
      ]
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const indexDoContato = state.itens.findIndex(
        (c) => c.telefone === action.payload.telefone
      )

      if (indexDoContato >= 0) {
        state.itens[indexDoContato] = action.payload
      }
    },
    cadastrar: (state, action: PayloadAction<Contato>) => {
      const telefoneJaExiste = state.itens.find(
        (contato) =>
          contato.telefone.toString() === action.payload.telefone.toString()
      )

      if (telefoneJaExiste) {
        alert('Já existe um contato com esse número')
      } else {
        const contatoNovo = {
          ...action.payload
        }
        state.itens.push(contatoNovo)
      }
    },
    alteraTermo: (state, action: PayloadAction<string>) => {
      state.termo = action.payload
    }
  }
})

export const { remover, editar, cadastrar, alteraTermo } = contatosSlice.actions

export default contatosSlice.reducer
