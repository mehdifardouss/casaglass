import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Header from '../components/Header/Header'
import Hero from '../components/Hero/Hero'
import ServicesGrid from '../components/ServicesGrid/ServicesGrid'
import CTASection from '../components/CTASection/CTASection'
import ContactPage from './ContactPage'
import Footer from '../components/Footer/Footer'

const questions = [
  {
    question: 'Comment demander un devis ?',
    answer: 'Remplissez le formulaire avec vos coordonnées et une description du besoin. Votre application de messagerie préparera un e-mail à vérifier et à envoyer.'
  },
  {
    question: 'Que faut-il indiquer dans ma demande ?',
    answer: 'Précisez le type d’équipement concerné, le problème observé et, si possible, depuis quand il est apparu. N’envoyez pas d’informations sensibles.'
  },
  {
    question: 'Le devis peut-il être confirmé sans visite ?',
    answer: 'Cela dépend du problème et des informations disponibles. Les détails et les conditions d’intervention seront à confirmer directement avec PlombExpress.'
  },
  {
    question: 'Proposez-vous des interventions d’urgence ?',
    answer: 'Les horaires et disponibilités n’ont pas été communiqués. Indiquez l’urgence dans votre demande afin que l’équipe puisse vous orienter.'
  }
]

function FAQSection() {
  const [openQuestion, setOpenQuestion] = useState(0)

  return (
    <section className="faq-section section-wrap" id="faq" aria-labelledby="faq-heading">
      <div className="section-heading">
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-heading">Les réponses utiles,<br className="desktop-break" /> avant de commencer.</h2>
      </div>
      <div className="faq-list">
        {questions.map((item, index) => {
          const isOpen = openQuestion === index
          const answerId = `faq-answer-${index}`

          return (
            <article className={`faq-item${isOpen ? ' faq-item--open' : ''}`} key={item.question}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                >
                  {item.question}
                  <ChevronDown size={19} aria-hidden="true" />
                </button>
              </h3>
              <p className="faq-answer" id={answerId} hidden={!isOpen}>{item.answer}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function ProcessSection() {
  const steps = [
    { number: '01', title: 'Décrivez', text: 'Expliquez votre besoin et les équipements concernés.' },
    { number: '02', title: 'Échangez', text: 'Précisez les informations utiles avec l’équipe PlombExpress.' },
    { number: '03', title: 'Convenez', text: 'Confirmez ensemble la suite, les disponibilités et les conditions.' },
  ]

  return (
    <section className="process-section section-wrap" id="deroulement" aria-labelledby="process-heading">
      <div className="section-heading">
        <p className="eyebrow">Simple et clair</p>
        <h2 id="process-heading">Une demande en<br className="desktop-break" /> trois étapes.</h2>
      </div>
      <ol className="process-grid">
        {steps.map((step) => (
          <li className="process-card" key={step.number}>
            <span className="process-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function Home() {
  return (
    <div className="page-shell">
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <Header />
      <main id="main-content">
        <Hero />
        <ServicesGrid />
        <ProcessSection />
        <CTASection />
        <FAQSection />
        <ContactPage />
      </main>
      <Footer />
    </div>
  )
}
