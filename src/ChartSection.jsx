import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Currency, Wallet } from 'lucide-react'
import { Line, Bar, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

const COLORS = ["#0088FE", "#FF8042", "#00C49F"]

const Dashboard = () => {
  const [groupedArray, setDebt] = useState([])

  useEffect(() => {
    const fetchDebts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/debt")
        const normalized = data.map(group => ({
          ...group,
          debt: Array.isArray(group.debt) ? group.debt : []
        }))
        setDebt(normalized)
      } catch (err) {
        console.error(err)
      }
    }
    fetchDebts()
  }, [])

  if (!groupedArray || groupedArray.length === 0) {
    return <div className="w-full min-h-screen flex items-center justify-center text-gray-500">Loading debts...</div>
  }

  // --- Stats ---
  let totalDebt = 0, totalRemaining = 0, totalPayments = 0, totalPending = 0, deadlineReached = 0
  groupedArray.forEach(group => {
    if (!Array.isArray(group.debt)) return
    group.debt.forEach(d => {
      totalDebt += d.amount || 0
      totalRemaining += d.remaining || 0
      totalPayments += Array.isArray(d.payment) ? d.payment.reduce((sum, p) => sum + p.amount, 0) : 0
      if (d.status === 'Pending') totalPending += 1
      if (d.dueDate && new Date(d.dueDate) < new Date() && (d.remaining || 0) > 0) deadlineReached += 1
    })
  })

  // --- Chart Data ---
  const revenueData = { labels: [], datasets: [{ label: 'Revenue', data: [], borderColor: '#8884d8', backgroundColor: '#8884d8', fill: false }] }
  const transactionData = { labels: [], datasets: [{ label: 'Payments', data: [], backgroundColor: '#82ca9d' }] }
  const pendingPaidData = { labels: ['Paid', 'Pending'], datasets: [{ label: 'Amount', data: [0, 0], backgroundColor: COLORS }] }
  const topDebtorsData = { labels: [], datasets: [{ label: 'Remaining', data: [], backgroundColor: '#FF8042' }] }

  groupedArray.forEach(group => {
    if (!Array.isArray(group.debt)) return
    group.debt.forEach(d => {
      // Revenue
      if (revenueData.labels.includes(d.dateLent)) {
        const index = revenueData.labels.indexOf(d.dateLent)
        revenueData.datasets[0].data[index] += d.amount
      } else {
        revenueData.labels.push(d.dateLent)
        revenueData.datasets[0].data.push(d.amount)
      }

      // Transactions
      transactionData.labels.push(d.name)
      transactionData.datasets[0].data.push(Array.isArray(d.payment) ? d.payment.reduce((sum, p) => sum + p.amount, 0) : 0)

      // Pending/Paid
      if (d.status === 'Paid') pendingPaidData.datasets[0].data[0] += d.amount
      else pendingPaidData.datasets[0].data[1] += d.amount

      // Top debtors
      topDebtorsData.labels.push(d.name)
      topDebtorsData.datasets[0].data.push(d.remaining || 0)
    })
  })

  // Sort top 5 debtors
  const topDebtorsSorted = topDebtorsData.labels.map((label, i) => ({
    name: label,
    remaining: topDebtorsData.datasets[0].data[i]
  })).sort((a, b) => b.remaining - a.remaining).slice(0, 5)
  const topDebtorsFinal = {
    labels: topDebtorsSorted.map(d => d.name),
    datasets: [{ label: 'Remaining', data: topDebtorsSorted.map(d => d.remaining), backgroundColor: '#FF8042' }]
  }

  return (
    <div className="w-full min-h-screen p-6 flex flex-col gap-6 bg-gray-100">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex items-center gap-2"><Currency />Total Debt</div>
          <div className="text-2xl font-bold">${totalDebt}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex items-center gap-2"><Wallet />Remaining</div>
          <div className="text-2xl font-bold">${totalRemaining}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex items-center gap-2">💳 Transactions</div>
          <div className="text-2xl font-bold">${totalPayments}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex items-center gap-2">📌 Pending / Overdue</div>
          <div className="text-2xl font-bold">{totalPending} / {deadlineReached}</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-4 shadow">
          <h3 className="font-semibold mb-2">Revenue Over Time</h3>
          <Line data={revenueData} width={400} height={200} />
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <h3 className="font-semibold mb-2">Transactions Overview</h3>
          <Bar data={transactionData} width={400} height={200} />
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <h3 className="font-semibold mb-2">Pending vs Paid</h3>
          <Pie data={pendingPaidData} width={200} height={200} />
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <h3 className="font-semibold mb-2">Top Debtors</h3>
          <Bar data={topDebtorsFinal} width={400} height={200} />
        </div>
      </div>

      {/* Debt Info */}
      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="font-semibold mb-4">Debts Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groupedArray.map((group, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-4">
              {(Array.isArray(group.debt) ? group.debt : []).map(d => (
                <div key={d._id} className="mb-4">
                  <h3 className="font-bold">{d.name}</h3>
                  <p>Amount: ${d.amount || 0}</p>
                  <p>Remaining: ${d.remaining || 0}</p>
                  <p>Status: {d.status || 'N/A'}</p>
                  <p>Due Date: {d.dueDate || 'N/A'}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
