/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { memo } from 'react'

export const CosmicBackdrop = memo(function CosmicBackdrop() {
  return (
    <div aria-hidden='true' className='cosmic-backdrop'>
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
