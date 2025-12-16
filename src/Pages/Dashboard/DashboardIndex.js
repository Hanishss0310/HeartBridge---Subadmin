import React from 'react'
import DashboardLayout from './DashboardLayout'
import TransactionTabel from './TransactionTabel'
import HeartBridgeCards from './HeartBridgeCards'

function DashboardIndex() {
  return (
    <div className='pl-[300px]'>
      <DashboardLayout />
      <TransactionTabel />
      <HeartBridgeCards />
    </div>
  )
}

export default DashboardIndex
