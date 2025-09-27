import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log('Supabase Key:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

export default function Home() {
  const [weight, setWeight] = useState('')
  const [message, setMessage] = useState('')

  const submit = async () => {
    const today = new Date().toISOString().split('T')[0]
    const { error } = await supabase.from('weights').insert({
      date: today,
      weight: Number(weight)
    })
    setMessage(error ? '保存失敗' : '保存完了！')
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>📅 今日の体重を記録</h1>
      <input
        type="number"
        value={weight}
        onChange={e => setWeight(e.target.value)}
        placeholder="kg"
      />
      <button onClick={submit}>記録する</button>
      <p>{message}</p>
    </main>
  )
}
