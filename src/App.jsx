import React from 'react'
import Navigation from './components/Navigation'
import ConatactHeader from './components/ContactHeader/ConatactHeader'
import ContactForm from './components/contactForm/ContactForm'

const App = () => {
  return (
    <div className='min-h-screen w-full'>
      <Navigation />
      <ConatactHeader />
      <ContactForm />
    </div>
  )
}

export default App