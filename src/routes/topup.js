import { topupDigiflazz } from '../services/digiflazz.js'

export default async function (app) {
  app.post('/topup', async (req, reply) => {
    const { customer_id, product_code } = req.body

    if (!customer_id || !product_code) {
      return reply.code(400).send({ message: 'Invalid payload' })
    }

    const refId = `INV-${Date.now()}`

    try {
      const result = await topupDigiflazz({
        refId,
        productCode: product_code,
        customerId: customer_id
      })

      return {
        ref_id: refId,
        digiflazz: result
      }
    } catch (err) {
      app.log.error(err)
      return reply.code(500).send({ message: 'Topup failed' })
    }
  })
}
