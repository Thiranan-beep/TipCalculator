"use client"
import { type ChangeEventHandler, useMemo, useState } from "react"

const TipForm = ({ calculate }: TipForm) => {
  const [bill, setBill] = useState("")
  const [useTip5, setUseTip5] = useState(true)

  const handleBillChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setBill(e.target.value)
  }

  const handleCalculate = () => {
    const billNumber = Number(bill)
    if (!Number.isFinite(billNumber) || billNumber < 0) return
    calculate(billNumber, useTip5)
  }

  return (
    <>
      <input
        type="text"
        placeholder="ใส่จำนวนเงิน"
        value={bill}
        onChange={handleBillChange}
      />
      
      <button onClick={() => setUseTip5(v => !v)} type="checkbox" aria-label="Checkbox" className="btn" >
      5%
      </button>

      <button onClick={handleCalculate} className="btn btn-soft btn-success">
        Calculate
      </button>
    </>
  )
}

interface ResultPanelProps {
  tip: number
  total: number
}

const ResultPanel = ({ tip, total }: ResultPanelProps) => {
  return (
    <>
      <h3>Tip: ฿{tip.toFixed(2)}</h3>
      <h3>Total: ฿{total.toFixed(2)}</h3>
    </>
  )
}

const IndexPage = () => {
  const [tip, setTip] = useState(0)
  const [total, setTotal] = useState(0)

  const calculate = (bill: number, useTip: boolean) => {
    const t = useTip ? (bill * 5) / 100 : 0
    setTip(t)
    setTotal(bill + t)
  }

  return (
    <>
      <h1>My Tip Calculator</h1>

      <TipForm calculate={calculate} />
      <ResultPanel tip={tip} total={total} />
    </>
  )
}

export default IndexPage
