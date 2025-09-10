import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('Iniciando o processo de seed...')

  // Limpa as tabelas existentes (opcional, para testes)
  await prisma.pedido.deleteMany()
  await prisma.produto.deleteMany()
  await prisma.cliente.deleteMany()
  await prisma.marca.deleteMany()

  // 1. Cria as marcas de produtos
  const nestle = await prisma.marca.create({ data: { nome: 'Nestlé' } })
  const unilever = await prisma.marca.create({ data: { nome: 'Unilever' } })
  const cocacola = await prisma.marca.create({ data: { nome: 'Coca-Cola' } })
  console.log('Marcas criadas!')

  // 2. Cria os produtos
  const produtos = await prisma.produto.createMany({
    data: [
      {
        nome: 'Chocolate Kit Kat',
        preco: 5.50,
        estoque: 100,
        imagem: 'https://via.placeholder.com/200x200.png?text=Kit+Kat',
        descricao: 'Chocolate ao leite com wafer crocante.',
        emDestaque: true,
        marcaId: nestle.id,
      },
      {
        nome: 'Sorvete Magnum',
        preco: 12.00,
        estoque: 50,
        imagem: 'https://via.placeholder.com/200x200.png?text=Magnum',
        descricao: 'Sorvete de baunilha coberto com chocolate belga.',
        emDestaque: true,
        marcaId: unilever.id,
      },
      {
        nome: 'Refrigerante Coca-Cola',
        preco: 8.90,
        estoque: 200,
        imagem: 'https://via.placeholder.com/200x200.png?text=Coca-Cola',
        descricao: 'Refrigerante de cola em garrafa de 2L.',
        emDestaque: false,
        marcaId: cocacola.id,
      },
      {
        nome: 'Nescau Cereal',
        preco: 15.00,
        estoque: 75,
        imagem: 'https://via.placeholder.com/200x200.png?text=Nescau',
        descricao: 'Cereal matinal de chocolate.',
        emDestaque: false,
        marcaId: nestle.id,
      },
    ],
  })
  console.log(`${produtos.count} produtos criados!`)

  // 3. Cria um cliente
  const salt = bcrypt.genSaltSync(12)
  const hash = bcrypt.hashSync('senha123', salt)

  const cliente = await prisma.cliente.create({
    data: {
      nome: 'José da Silva',
      email: 'jose@email.com',
      senha: hash,
      cidade: 'Pelotas'
    }
  })
  console.log(`Cliente "${cliente.nome}" criado com sucesso!`)

  // 4. Cria um pedido para o cliente
  const produtoExemplo = await prisma.produto.findFirst()
  if (produtoExemplo) {
    const pedido = await prisma.pedido.create({
      data: {
        clienteId: cliente.id,
        produtoId: produtoExemplo.id,
        descricao: 'Gostaria de 2 unidades e de brinde uma sacola.',
      },
    })
    console.log(`Pedido #${pedido.id} criado para o cliente.`)
  }

  console.log('Processo de seed finalizado!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })