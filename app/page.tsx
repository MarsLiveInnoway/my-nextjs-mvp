'use client'

import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('歡迎使用測試應用！')
  const [color, setColor] = useState('#4F46E5')

  const handleClick = () => {
    setCount(count + 1)
    setMessage(`你已經點擊了 ${count + 1} 次！`)
  }

  const handleReset = () => {
    setCount(0)
    setMessage('計數器已重置')
  }

  const handleColorChange = () => {
    const colors = ['#4F46E5', '#DC2626', '#16A34A', '#EA580C', '#9333EA', '#0891B2']
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    setColor(randomColor)
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        maxWidth: '500px',
        width: '100%',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '10px',
          color: '#1F2937',
          fontWeight: 'bold'
        }}>
          簡單預覽應用
        </h1>

        <p style={{
          fontSize: '1.1rem',
          color: '#6B7280',
          marginBottom: '30px'
        }}>
          點擊按鈕測試互動效果
        </p>

        <div style={{
          backgroundColor: color,
          color: 'white',
          padding: '30px',
          borderRadius: '15px',
          marginBottom: '30px',
          transition: 'all 0.3s ease'
        }}>
          <div style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            marginBottom: '10px'
          }}>
            {count}
          </div>
          <div style={{
            fontSize: '1.2rem'
          }}>
            {message}
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}>
          <button
            onClick={handleClick}
            style={{
              backgroundColor: '#4F46E5',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              fontSize: '1.1rem',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 6px rgba(79, 70, 229, 0.4)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#4338CA'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(79, 70, 229, 0.5)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#4F46E5'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(79, 70, 229, 0.4)'
            }}
          >
            點擊我 +1
          </button>

          <button
            onClick={handleColorChange}
            style={{
              backgroundColor: '#16A34A',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              fontSize: '1.1rem',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 6px rgba(22, 163, 74, 0.4)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#15803D'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(22, 163, 74, 0.5)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#16A34A'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(22, 163, 74, 0.4)'
            }}
          >
            變換顏色
          </button>

          <button
            onClick={handleReset}
            style={{
              backgroundColor: '#DC2626',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              fontSize: '1.1rem',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 6px rgba(220, 38, 38, 0.4)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#B91C1C'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(220, 38, 38, 0.5)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#DC2626'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(220, 38, 38, 0.4)'
            }}
          >
            重置計數器
          </button>
        </div>

        <div style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#F3F4F6',
          borderRadius: '10px',
          fontSize: '0.9rem',
          color: '#6B7280'
        }}>
          測試結果：{count === 0 ? '尚未開始測試' : count < 5 ? '測試進行中...' : count < 10 ? '測試良好！' : '測試完成！'}
        </div>
      </div>
    </div>
  )
}
