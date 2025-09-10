import { PrismaClient } from "@prisma/client"
import { Router } from "express"
import { z } from 'zod'

const prisma = new PrismaClient()
const router = Router()

const pedidoSchema = z.object({
  clienteId: z.string(),
  produtoId: z.number(),
  descricao: z.string().min(10,
    { message: "Descrição do Pedido deve possuir, no mínimo, 10 caracteres" }),
})

router.get("/", async (req, res) => {
  try {
    const pedidos = await prisma.pedido.findMany({
      include: {
        cliente: true,
        produto: {
          include: {
            marca: true
          }
        }
      },
      orderBy: { id: 'desc' }
    })
    res.status(200).json(pedidos)
  } catch (error) {
    res.status(400).json(error)
  }
})

router.post("/", async (req, res) => {
  const valida = pedidoSchema.safeParse(req.body)
  if (!valida.success) {
    res.status(400).json({ erro: valida.error })
    return
  }
  const { clienteId, produtoId, descricao } = valida.data

  try {
    const pedido = await prisma.pedido.create({
      data: { clienteId, produtoId, descricao }
    })
    res.status(201).json(pedido)
  } catch (error) {
    res.status(400).json(error)
  }
})

router.get("/:clienteId", async (req, res) => {
  const { clienteId } = req.params
  try {
    const pedidos = await prisma.pedido.findMany({
      where: { clienteId },
      include: {
        produto: {
          include: {
            marca: true
          }
        }
      }
    })
    res.status(200).json(pedidos)
  } catch (error) {
    res.status(400).json(error)
  }
})

export default router