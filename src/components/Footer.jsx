import React from 'react'

export const Footer = () => {
  return (
    <>
    <footer className="footer sm:footer-horizontal footer-center text-white text-base-content p-4 bg-gradient-to-br from-slate-900 to-slate-800 ">
        <aside>
            <p>Copyright © {new Date().getFullYear()} - All right reserved by Arif Elahi Redoy</p>
        </aside>
    </footer>
    </>
  )
}
