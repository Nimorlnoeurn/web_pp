import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'

const Sidebar = () => {
  return (
    <div className='sidebar'>
        <div className='sidebar-options'>
            <div className='sidebar-option'>
                <img src={assets.add_icon} alt="add_icon" />
                <p>Add Item</p>
            </div>
            <div className='sidebar-options'>
                <img src={assets.order_icon} alt="add_icon" />
                <p>Add Item</p>
            </div>
            <div className='sidebar-options'>
                <img src={assets.add_icon} alt="add_icon" />
                <p>List Item</p>
            </div>
            <div className='sidebar-options'>
                <img src={assets.add_icon} alt="add_icon" />
                <p>order</p>
            </div>
        </div>

    </div>
  )
}

export default Sidebar