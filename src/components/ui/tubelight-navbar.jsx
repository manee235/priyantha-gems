import { useState } from 'react'
import { motion } from 'framer-motion'

export function TubelightNavBar({ items, theme = 'light', className = '', activeItem }) {
  const [activeTab, setActiveTab] = useState(activeItem ?? items[0]?.name ?? '')

  return (
    <div className={`tubelight-nav ${theme === 'dark' ? 'is-dark' : 'is-light'} ${className}`}>
      <div className="tubelight-track">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={(e) => {
                setActiveTab(item.name)
                if (item.onClick) {
                  e.preventDefault()
                  item.onClick()
                }
              }}
              className={`tubelight-item ${isActive ? 'is-active' : ''}`}
            >
              <span className="tubelight-label">{item.name}</span>
              <span className="tubelight-icon" aria-hidden="true">
                <Icon size={16} strokeWidth={2.2} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="tubelight-lamp"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="tubelight-bar">
                    <div className="tubelight-glow-lg" />
                    <div className="tubelight-glow-md" />
                    <div className="tubelight-glow-sm" />
                  </div>
                </motion.div>
              )}
            </a>
          )
        })}
      </div>
    </div>
  )
}
