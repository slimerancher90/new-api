import { memo } from 'react'

export const CosmicBackdrop = memo(function CosmicBackdrop() {
  return (
    <div
      aria-hidden='true'
      className='cosmic-backdrop'
    >
      <div className='cosmic-space-stars' />
      <div className='cosmic-space-nebula' />
      <div className='cosmic-space-orbit' />
      <div className='cosmic-space-black-hole'>
        <span className='cosmic-space-accretion'>
          <span />
        </span>
        <span className='cosmic-space-event-horizon' />
        <span className='cosmic-space-lensing' />
      </div>
      <span className='cosmic-space-planet' />
      <span className='cosmic-space-moon' />
    </div>
  )
})
