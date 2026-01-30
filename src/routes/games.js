import axios from 'axios'
import crypto from 'crypto'

export default async function gameRoute(app) {
  app.get('/games/:game/nominals', async (request, reply) => {
    const gameName = request.params.game

    const username = process.env.DIGIFLAZZ_USERNAME
    const apiKey = process.env.DIGIFLAZZ_API_KEY

    const sign = crypto
      .createHash('md5')
      .update(username + apiKey + 'pricelist')
      .digest('hex')

    try {
      const res = await axios.post(
        'https://api.digiflazz.com/v1/price-list',
        {
          cmd: 'prepaid',
          username,
          sign
        },
        { timeout: 15000 }
      )

      const raw = res.data?.data

      // ⛔ WAJIB CEK
      if (!Array.isArray(raw)) {
        app.log.error({ digiflazz: res.data })
        return reply.code(502).send({
          message: 'Digiflazz response invalid',
          error: res.data
        })
      }

      const products = raw.filter(
        (p) =>
          p.brand?.toLowerCase().includes(gameName.toLowerCase()) ||
          p.category?.toLowerCase().includes(gameName.toLowerCase())
      )

      return {
        game: gameName,
        total: products.length,
        nominals: products.map(p => ({
          sku: p.buyer_sku_code,
          name: p.product_name,
          modalPrice: p.price,
          active: p.seller_product_status
        }))
      }

    } catch (err) {
      app.log.error(err)
      reply.code(500).send({
        message: 'Failed fetch game nominals',
        error: err.message
      })
    }
  })
}
