import { useEffect, useRef, useState } from 'react'
import { getCocktailDetailsById } from './api/cocktailDb.js'
import { acceptsEssence, quizCandidates } from './quizCatalog.js'
import { AlchemyOrnament, DrinkCard, MagicFrame } from './HomeSections.jsx'

const chapters = [
  { title: 'Kapitel I – Die Macht der Gefühle', question: 'Wie fühlst du dich heute?', options: ['Feierlaune', 'Abenteuerlustig', 'Romantisch', 'Entspannt'] },
  { title: 'Kapitel II – Das Geheimnis des Geschmacks', question: 'Welchen Geschmack bevorzugst du?', options: ['Süß & fruchtig', 'Frisch & spritzig', 'Sauer', 'Herb & würzig'] },
]
const colors = ['gold', 'green', 'red', 'purple']
const maxQuizResults = 7
const resultTitles = {
  Feierlaune: 'Elixiere der Lebensfreude',
  Abenteuerlustig: 'Elixiere des Abenteuers',
  Romantisch: 'Elixiere der Leidenschaft',
  Entspannt: 'Elixiere der inneren Ruhe',
}
const tasteLabels = {
  Feierlaune: ['Konfetti im Kessel', 'Sprudel mit Größenwahn', 'Sauer macht Zauber', 'Der Tanz der Pfeffergeister'],
  Abenteuerlustig: ['Die verbotene Naschfrucht', 'Expedition Prickelbart', 'Der Fluch der Zitrone', 'Mutprobe mit Nachwürze'],
  Romantisch: ['Amortentia mit Nebenwirkungen', 'Schmetterlinge auf Sprudel', 'Küss mich, du Zitrone!', 'Verliebt, verhext, verpfeffert'],
  Entspannt: ['Naschwerk für Nachtschwärmer', 'Die sanfte Brise des Nichtstuns', 'Zitrone im Schlafrock', 'Der Feierabend des Hexenmeisters'],
}

export default function CocktailQuiz({ onExit, onOpenRecipe, favorites, onToggleFavorite }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(['', ''])
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle')
  const heading = useRef(null)
  const active = useRef(null)
  useEffect(() => { heading.current?.focus() }, [step])
  useEffect(() => () => { active.current?.abort(); active.current = null }, [])

  function reset() {
    active.current?.abort()
    active.current = null
    setAnswers(['', ''])
    setResults([])
    setStatus('idle')
    setStep(0)
  }

  async function summon(selection = answers) {
    if (active.current || selection.some((answer) => !answer)) return
    const controller = new AbortController()
    active.current = controller
    setStatus('loading')
    setResults([])
    setStep(2)
    try {
      const ids = quizCandidates(selection)
      const responses = await Promise.allSettled(ids.map((id) => getCocktailDetailsById(id, { signal: controller.signal })))
      if (controller.signal.aborted || active.current !== controller) return
      const drinks = responses.flatMap((response, index) => {
        const drink = response.status === 'fulfilled' ? response.value : null
        return drink?.id === ids[index] && drink.imageUrl && acceptsEssence(drink.alcoholicStatus, selection[2]) ? [drink] : []
      })
      setResults(drinks.slice(0, maxQuizResults))
      const failed = responses.some((response) => response.status === 'rejected')
      setStatus(drinks.length ? (failed ? 'partial' : 'success') : (failed ? 'error' : 'empty'))
    } catch {
      if (!controller.signal.aborted && active.current === controller) setStatus('error')
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  function back() {
    active.current?.abort()
    active.current = null
    setStatus('idle')
    setResults([])
    if (step === 0) onExit()
    else setStep(step - 1)
  }

  return <section className="cocktail-quiz" aria-labelledby="quiz-title">
    {step < 2 ? <>
      <h1 id="quiz-title" ref={heading} tabIndex={-1}>{chapters[step].title}</h1>
      <p className="quiz-question">{chapters[step].question}</p>
      <div className="quiz-options" role="group" aria-label={chapters[step].question}>
        {chapters[step].options.map((option, index) => <button key={option} type="button"
          className={'quiz-potion quiz-potion--' + colors[index]} aria-label={step === 1 ? tasteLabels[answers[0]][index] + ' – ' + option : option} aria-pressed={answers[step] === option}
          disabled={status === 'loading'} onClick={() => {
            const selection = answers.map((answer, position) => position === step ? option : answer)
            setAnswers(selection)
            if (step === 1) summon(selection)
            else setStatus('idle')
          }}>
          <img src={'/images/magic/potion-' + colors[index] + '.png'} alt="" width="1024" height="1536" />
          <span className="quiz-label">
            <MagicFrame direction="level" panelColor="#182219" />
            {step === 1 ? tasteLabels[answers[0]][index] : option}
          </span>
        </button>)}
      </div>
    </> : <div className="quiz-results elixir-collection">
      <div className="section-heading">
        <div>
          <p className="section-heading__overline">DIE MAGIE DEINER WAHL</p>
          <h1 id="quiz-title" ref={heading} tabIndex={-1}>{resultTitles[answers[0]]}</h1>
          <AlchemyOrnament />
        </div>
      </div>
      <p>Unsere redaktionelle Auswahl zu „{answers[0]}“ und „{answers[1]}“.</p>
      <div className="cocktail-grid" aria-busy={status === 'loading'}>
        {results.map((drink) => <DrinkCard key={drink.id} drink={drink} variant="elixir"
          isFavorite={favorites.some((favorite) => favorite.id === drink.id)}
          onToggleFavorite={onToggleFavorite} onOpenRecipe={onOpenRecipe} />)}
      </div>
    </div>}
    {status === 'loading' && <p role="status">Wir beschwören deinen Zaubertrank …</p>}
    {(status === 'empty' || status === 'error') && <p role="alert">{status === 'empty' ? 'Kein passender Cocktail mit geprüftem Alkoholstatus und Bild verfügbar.' : 'Der Cocktail konnte nicht geladen werden.'} Bitte versuche es erneut.</p>}
    {status === 'partial' && <p role="alert">Einige Cocktails konnten nicht geladen werden. Bitte versuche es erneut.</p>}
    <div className="quiz-actions">
      <button type="button" onClick={back}>Zurück</button>
      {step === 0 && <button type="button" disabled={!answers[step]} onClick={() => setStep(1)}>Weiter</button>}
      {step === 2 && ['empty', 'error', 'partial'].includes(status) && <button type="button" onClick={() => summon()}>Erneut versuchen</button>}
      {step === 2 && <button type="button" onClick={reset}>Erneut verzaubern</button>}
    </div>
  </section>
}
