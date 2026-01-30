import axios from 'axios'
import crypto from 'crypto'

const client = axios.create({
  baseURL: process.env.DIGIFLAZZ_BASE_URL,
  timeout: 15000
})

function generateSign(refId) {
  return crypto
    .createHash('md5')
    .update(
      process.env.DIGIFLAZZ_USERNAME +
      process.env.DIGIFLAZZ_API_KEY +
      refId
    )
    .digest('hex')
}

export async function getPriceList() {
  const sign = generateSign('pricelist')

  const payload = {
    cmd: 'prepaid',
    username: process.env.DIGIFLAZZ_USERNAME,
    sign
  }

  const { data } = await client.post('/price-list', payload)
  return data.data
}

export async function topupDigiflazz({ refId, productCode, customerId }) {
  const payload = {
    username: process.env.DIGIFLAZZ_USERNAME,
    buyer_sku_code: productCode,
    customer_no: customerId,
    ref_id: refId,
    sign: generateSign(refId)
  }

  const { data } = await client.post('/transaction', payload)
  return data
}
