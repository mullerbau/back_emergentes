// Caminho do ficheiro: index.ts

import express from 'express'
import cors from 'cors'

import marcasRouter from './routes/marcas'
import clientesRouter from './routes/clientes'
import loginRouter from './routes/login'

// Importações e nomes de variáveis atualizados
import produtosRouter from './routes/produtos'
import pedidosRouter from './routes/pedidos'

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())

// Rotas atualizadas para o novo tema
app.use('/marcas', marcasRouter)
app.use('/clientes', clientesRouter)
app.use('/login', loginRouter)
app.use('/produtos', produtosRouter)
app.use('/pedidos', pedidosRouter)

async function main() {
  try {
    app.listen(port, () => {
      console.log(`Servidor rodando na porta ${port}`)
    })
  } catch (e) {
    console.log(e)
  }
}

main()