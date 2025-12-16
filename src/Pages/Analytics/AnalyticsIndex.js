import React from 'react'
import TransactionChart from './TransactionChart'
import DailyTransactionChart from './Transactions'




function AnalyticsIndex() {
  return (
    <div className='pl-[30rem] pt-20'>
      <TransactionChart />
        <DailyTransactionChart />
    </div>
  )
}

export default AnalyticsIndex
