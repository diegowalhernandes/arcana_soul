export interface ContactInput {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactReceipt {
  id: string
  source: 'simulated' | 'api'
}
