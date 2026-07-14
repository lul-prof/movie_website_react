import React from 'react'
import './FooterComponent.css'

const FooterComponent = () => {
  return (
    <>
    <div className="footer">
        <hr />
        <span>&copy; {new Date().getFullYear()} Israel Mutua. All rights Reserved</span>
    </div>
    </>
  )
}

export default FooterComponent