import SettlementPage from '@/components/settlement/SettlementPage'

import Header from '@/components/markets/Header'

export const metadata = {
  title: 'Settlement Details - CRUX TRADE',
  description: 'View your order settlement details and transaction history',
}

export default function Settlement() {
  return (
    <div>
      <Header />
      <SettlementPage />
    </div>
  )
}
