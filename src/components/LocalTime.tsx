'use client'

import { useEffect, useState } from 'react'

export default function LocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' })
    const update = () => setTime(formatter.format(new Date()))
    update()
    const timer = setInterval(update, 15000)
    return () => clearInterval(timer)
  }, [])
  return <p className="local-time">India {time && ' · ' + time + ' IST'}</p>
}
