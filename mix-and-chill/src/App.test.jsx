import {
  act,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App.jsx'
import { acceptsEssence } from './quizCatalog.js'
import {
  getCocktailsByCategory,
  getRandomCocktail,
} from './api/cocktailDb.js'
import { occasions } from './occasions.js'

function getSearchTrigger() {
  return screen.getByRole('button', { name: /suche öffnen/i })
}

async function openSearch(user) {
  await user.click(getSearchTrigger())
  return screen.getByRole('dialog', { name: /suche|getränk suchen/i })
}

describe('magical homepage – approved Red phase', () => {
  it('[MAG01] renders the title, subtitle and all four magical cards', () => {
    setupHomepage()
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'MIX & CHILL' })).toBeVisible()
    expect(screen.getByText('Der magische Cocktail-Guide')).toBeVisible()
    for (const name of ['Verzaubere mich!', 'Die Kammer der Zutaten', 'Magische Anlässe', 'Magie ohne Promille']) {
      expect(screen.getByRole('heading', { name })).toBeVisible()
    }
  })

  it('[MAG02] opens the quiz from the available magical card', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const card = screen.getByRole('heading', { name: 'Verzaubere mich!' }).closest('article')
    expect(within(card).queryByText('Bald verfügbar')).not.toBeInTheDocument()
    await user.click(within(card).getByRole('button', { name: 'Verzaubere mich!' }))
    expect(screen.getByRole('heading', { name: /Die Macht der Gefühle/i })).toBeVisible()
  })

  it.each([
    ['MAG03', 'Die Kammer der Zutaten'],
  ])('[%s] marks %s as unavailable without interaction', (id, name) => {
    setupHomepage()
    render(<App />)
    const heading = screen.getByRole('heading', { name })
    const card = heading.closest('article, section, li')
    expect(card).not.toBeNull()
    expect(within(card).getByText('Bald verfügbar')).toBeVisible()
    expect(heading.closest('a, button, [role="button"], [role="link"], [tabindex]')).toBeNull()
    expect(card.querySelector('a, button, input, [role="button"], [role="link"], [tabindex]')).toBeNull()
  })

  it('[MAG04] opens the occasions view and returns focus to the home link', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const link = screen.getByRole('link', { name: 'Magische Anlässe' })
    expect(link).toHaveAttribute('href', '#occasions')
    await user.click(link)
    expect(document.querySelector('.occasions-stage #occasions')).toBeVisible()
    const section = screen.getByRole('region', { name: 'Die Alchemie des Augenblicks' })
    expect(within(section).getByRole('heading', { name: 'Die Alchemie des Augenblicks' })).toBeVisible()
    expect(within(section).getByText('BESONDERE AUGENBLICKE')).toBeVisible()
    expect(within(section).queryByText('Entdecke den Drink, der deinen besonderen Moment verzaubert.')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Verzaubere mich!' })).not.toBeInTheDocument()
    const back = screen.getByRole('button', { name: 'Zurück' })
    expect(back).toHaveFocus()
    await user.click(back)
    expect(screen.getByRole('link', { name: 'Magische Anlässe' })).toHaveFocus()
  })

  it('[MAG05] opens the alcohol-free view and returns focus to the home link', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const link = screen.getByRole('link', { name: 'Magie ohne Promille' })
    expect(link).toHaveAttribute('href', '#non-alcoholic')
    expect(document.querySelector('#non-alcoholic')).not.toBeInTheDocument()
    await user.click(link)
    expect(document.querySelector('.non-alcoholic-stage #non-alcoholic')).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Magie ohne Promille' })).toBeVisible()
    expect(screen.getByText('Ohne Alkohol')).toBeVisible()
    expect(screen.getByText('Wähle eine Tafel und entdecke passende alkoholfreie Cocktails.')).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Verzaubere mich!' })).not.toBeInTheDocument()
    const back = screen.getByRole('button', { name: 'Zurück' })
    expect(back).toHaveFocus()
    await user.click(back)
    expect(screen.getByRole('link', { name: 'Magie ohne Promille' })).toHaveFocus()
  })

  it('[MAG06] renders Über das Projekt without an interactive target', () => {
    setupHomepage()
    render(<App />)
    const label = screen.getByText('Über das Projekt')
    expect(label).toBeVisible()
    expect(label.closest('a, button, [role="button"], [role="link"], [tabindex]')).toBeNull()
  })

  it('[MAG07] opens a named modal with a visible associated label and initial input focus', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const dialog = await openSearch(user)
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    const input = within(dialog).getByRole('searchbox', { name: /getränk suchen/i })
    expect(within(dialog).getByText('Getränk suchen', { selector: 'label' })).toHaveAttribute('for', input.id)
    expect(within(dialog).getByText('Getränk suchen', { selector: 'label' })).toBeVisible()
    expect(input).toHaveFocus()
  })

  it('[MAG08] closes by button and Escape and restores trigger focus each time', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const trigger = getSearchTrigger()
    const dialog = await openSearch(user)
    await user.click(within(dialog).getByRole('button', { name: /schließen/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    await openSearch(user)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('[MAG09] searches by name through the dialog with a controlled API response', async () => {
    const drink = createDrink('12402', 'Tom Collins')
    const { apiRequests } = setupHomepage({ searchResults: { 'Tom Collins': [drink] } })
    const user = userEvent.setup()
    render(<App />)
    const dialog = await openSearch(user)
    await user.type(within(dialog).getByRole('searchbox', { name: /getränk suchen/i }), 'Tom Collins{Enter}')
    expect(await screen.findByRole('heading', { name: 'Tom Collins', exact: true })).toBeVisible()
    const searches = apiRequests.filter(({ url }) => url.pathname.endsWith('/search.php'))
    expect(searches).toHaveLength(1)
    expect(searches[0].url.searchParams.get('s')).toBe('Tom Collins')
  })

  it('[MAG10] opens the existing favorites dialog from the header icon', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const header = screen.getByRole('banner')
    const icon = within(header).getByRole('button', { name: /favoriten öffnen/i })
    await user.click(icon)
    expect(screen.getByRole('dialog', { name: /favoriten/i })).toBeVisible()
  })

  it('[MAG11] reaches available controls by Tab, skips unavailable content and opens search by Enter', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const trigger = getSearchTrigger()
    const visited = new Set()
    for (let step = 0; step < 30 && document.activeElement !== trigger; step += 1) {
      await user.tab()
      visited.add(document.activeElement)
      expect(document.activeElement).not.toHaveTextContent(/Die Kammer der Zutaten|Über das Projekt/)
    }
    expect(trigger).toHaveFocus()
    expect(visited.has(trigger)).toBe(true)
    await user.keyboard('{Enter}')
    expect(screen.getByRole('dialog', { name: /suche|getränk suchen/i })).toContainElement(document.activeElement)
    await user.keyboard('{Escape}')
    const quizTrigger = screen.getByRole('button', { name: 'Verzaubere mich!' })
    for (let step = 0; step < 30 && document.activeElement !== quizTrigger; step += 1) {
      await user.tab()
      expect(document.activeElement).not.toHaveTextContent(/Die Kammer der Zutaten|Über das Projekt/)
    }
    expect(quizTrigger).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('heading', { name: /Die Macht der Gefühle/i })).toBeVisible()
  })

  it('[MAG12] wraps focus in both directions inside the search dialog', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    const dialog = await openSearch(user)
    const controls = [...dialog.querySelectorAll('button:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]')]
    expect(controls.length).toBeGreaterThanOrEqual(3)
    const first = controls[0]
    const last = controls[controls.length - 1]
    last.focus()
    await user.tab()
    expect(first).toHaveFocus()
    first.focus()
    await user.tab({ shift: true })
    expect(last).toHaveFocus()
  })

  it('[MAG13] locks scrolling and restores the previous value on close and unmount', async () => {
    setupHomepage()
    const user = userEvent.setup()
    const previous = document.body.style.overflow
    const { unmount } = render(<App />)
    try {
      document.body.style.overflow = 'scroll'
      await openSearch(user)
      expect(document.body.style.overflow).toBe('hidden')
      await user.keyboard('{Escape}')
      expect(document.body.style.overflow).toBe('scroll')
      await openSearch(user)
      expect(document.body.style.overflow).toBe('hidden')
      unmount()
      expect(document.body.style.overflow).toBe('scroll')
    } finally {
      unmount()
      document.body.style.overflow = previous
    }
  })

  it('[MAG14] aborts on close and ignores a late response after reopening and searching again', async () => {
    const { fetchMock, requests } = createControlledFetch()
    const user = userEvent.setup()
    render(<App />)
    await openSearch(user)
    await submitSearch(user, 'Tom Collins')
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
    await user.keyboard('{Escape}')
    expect(requests[0].signal.aborted).toBe(true)
    const dialog = await openSearch(user)
    await user.clear(within(dialog).getByRole('searchbox', { name: /getränk suchen/i }))
    await submitSearch(user, 'Mojito')
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))
    await resolveRequest(requests[0], [createDrink('12402', 'Tom Collins')])
    expect(screen.queryByRole('heading', { name: 'Tom Collins', exact: true })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Mojito')
    await resolveRequest(requests[1], [createDrink('11000', 'Mojito')])
    expect(await screen.findByRole('heading', { level: 2, name: /Suchergebnisse für.*Mojito/i })).toBeVisible()
  })

  it('[MAG15] keeps search and favorites dialogs mutually exclusive across both opening orders', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    await openSearch(user)
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
    expect(screen.queryByRole('dialog', { name: /favoriten/i })).not.toBeInTheDocument()
    await user.keyboard('{Escape}')
    await user.click(within(screen.getByRole('banner')).getByRole('button', { name: /favoriten öffnen/i }))
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
    expect(screen.queryByRole('dialog', { name: /suche|getränk suchen/i })).not.toBeInTheDocument()
    await user.keyboard('{Escape}')
    await openSearch(user)
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
    expect(screen.queryByRole('dialog', { name: /favoriten/i })).not.toBeInTheDocument()
  })
})

describe('Magie ohne Promille themes', () => {
  it('shows six recipe cards for each theme and opens the existing recipe dialog', async () => {
    setupHomepage({
      cocktails: [],
      nonAlcoholicDrinks: [],
      lookupHandler: (url) => {
        const id = url.searchParams.get('i')
        return createApiResponse([createDrink(id, 'Mocktail ' + id, {
          strAlcoholic: 'Non alcoholic',
          strInstructions: 'Mix with ice.',
          strIngredient1: 'Soda water',
        })])
      },
    })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: 'Magie ohne Promille' }))

    for (const name of ['Morgentau-Elixir', 'Beerentraum', 'Mondscheingarten', 'Goldene Würze', 'Bitter-süsse Versuchung']) {
      const tablet = screen.getByRole('button', { name, exact: true })
      await user.click(tablet)
      expect(tablet).toHaveAttribute('aria-pressed', 'true')
      const results = screen.getByRole('region', { name: 'Drinks für ' + name })
      await waitFor(() => {
        expect(within(results).getAllByRole('button', { name: 'Rezept ansehen' })).toHaveLength(6)
      })
    }

    const results = screen.getByRole('region', { name: 'Drinks für Bitter-süsse Versuchung' })
    await user.click(within(results).getAllByRole('button', { name: 'Rezept ansehen' })[0])
    expect(screen.getByRole('dialog', { name: 'Mocktail 15106' })).toBeVisible()
    expect(screen.getByText('Mix with ice.')).toBeVisible()
  })

  it('excludes alcoholic, optionally alcoholic and missing-status drinks', async () => {
    const alcohol = {
      12704: 'Non alcoholic',
      17176: 'Alcoholic',
      12670: 'Optional alcohol',
      13036: '',
      12618: 'Non alcoholic',
      12630: 'Non alcoholic',
    }
    setupHomepage({
      cocktails: [],
      nonAlcoholicDrinks: [],
      lookupHandler: (url) => {
        const id = url.searchParams.get('i')
        return createApiResponse([createDrink(id, 'Mocktail ' + id, { strAlcoholic: alcohol[id] })])
      },
    })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: 'Magie ohne Promille' }))
    await user.click(screen.getByRole('button', { name: 'Morgentau-Elixir' }))

    const results = screen.getByRole('region', { name: 'Drinks für Morgentau-Elixir' })
    expect(await within(results).findAllByRole('button', { name: 'Rezept ansehen' })).toHaveLength(3)
    expect(within(results).getByRole('heading', { name: 'Mocktail 12704' })).toBeVisible()
    expect(within(results).getByRole('heading', { name: 'Mocktail 12618' })).toBeVisible()
    expect(within(results).getByRole('heading', { name: 'Mocktail 12630' })).toBeVisible()
  })
})

// Quiz fixtures deliberately describe API transport, not unverified taste metadata.
function setupQuizApi({ status = 'Non alcoholic', respond } = {}) {
  return setupHomepage({
    cocktails: [],
    nonAlcoholicDrinks: [],
    lookupHandler: (url, options) => {
      const id = url.searchParams.get('i')
      expect(id).toMatch(/^\d+$/)
      const drink = createDrink(id, 'Quiz API Cocktail', {
        strAlcoholic: status,
        strDrinkThumb: 'https://example.com/quiz-api-cocktail.jpg',
        strInstructions: 'Mix the test ingredients.',
        strIngredient1: 'Orange juice',
        strMeasure1: '100 ml',
      })
      return respond ? respond(drink, options) : Promise.resolve(createApiResponse([drink]))
    },
  })
}

const quizButton = (name) => screen.getByRole('button', {
  name: ['Süß & fruchtig', 'Frisch & spritzig', 'Sauer', 'Herb & würzig'].includes(name)
    ? new RegExp(' – ' + name + '$') : name,
  exact: true,
})
const quizHeading = () => screen.getByRole('heading', { name: /Cocktails.*Süß & fruchtig/i })

async function startQuiz(user) {
  await user.click(quizButton('Verzaubere mich!'))
  expect(screen.getByRole('heading', { name: /Die Macht der Gefühle/i })).toBeVisible()
}

async function answerQuiz(user) {
  await startQuiz(user)
  await user.click(quizButton('Feierlaune'))
  await user.click(quizButton('Weiter'))
  await user.click(quizButton('Süß & fruchtig'))
}

async function expectQuizResult() {
  expect((await screen.findAllByRole('heading', { name: 'Quiz API Cocktail' })).length).toBeGreaterThan(1)
  expect(quizHeading()).toBeVisible()
  for (const card of screen.getAllByRole('heading', { name: 'Quiz API Cocktail' })) {
    expect(card.closest('article').querySelector('img')).toHaveAttribute('src', 'https://example.com/quiz-api-cocktail.jpg')
  }
}

describe('Verzaubere mich – approved quiz Red phase', () => {
  it('[Q01] opens a separate quiz view and retains working header navigation', async () => {
    setupQuizApi()
    const user = userEvent.setup()
    render(<App />)
    await startQuiz(user)
    expect(screen.getByText('Wie fühlst du dich heute?')).toBeVisible()
    expect(screen.queryByRole('heading', { name: 'Die Kammer der Zutaten' })).not.toBeInTheDocument()
    const header = within(screen.getByRole('banner'))
    await user.click(header.getByRole('button', { name: 'Favoriten öffnen' }))
    expect(screen.getByRole('dialog', { name: /favoriten/i })).toBeVisible()
    await user.keyboard('{Escape}')
    await user.click(header.getByRole('link', { name: 'Home' }))
    expect(screen.getByRole('heading', { name: 'MIX & CHILL' })).toBeVisible()
    expect(window.location.hash).toBe('#main')
    expect(screen.queryByRole('heading', { name: /Die Macht der Gefühle/i })).not.toBeInTheDocument()
  })

  it.each([
    ['Süß & fruchtig', ['12572', '17195', '13036', '17210', '17205']],
    ['Frisch & spritzig', ['11000', '12402', '11410', '11403', '13377']],
    ['Sauer', ['11007', '11006', '13731', '11004', '17186']],
    ['Herb & würzig', ['11003', '11001', '11728', '11008', '17212']],
  ])('[Q02] opens matching API cards immediately after choosing %s', async (taste, ids) => {
    const { apiRequests } = setupQuizApi()
    const user = userEvent.setup()
    render(<App />)
    await startQuiz(user)
    expect(quizButton('Weiter')).toBeDisabled()
    await user.click(quizButton('Romantisch'))
    await user.click(quizButton('Feierlaune'))
    expect(quizButton('Romantisch')).toHaveAttribute('aria-pressed', 'false')
    await user.click(quizButton('Weiter'))
    for (const name of ['Süß & fruchtig', 'Frisch & spritzig', 'Sauer', 'Herb & würzig']) expect(quizButton(name)).toBeVisible()
    expect(getLookupIds(apiRequests)).toHaveLength(0)
    await user.click(quizButton(taste))
    expect(await screen.findByRole('heading', { name: 'Cocktails – ' + taste })).toBeVisible()
    await screen.findAllByRole('heading', { name: 'Quiz API Cocktail' })
    expect(getLookupIds(apiRequests).sort()).toEqual([...ids].sort())
    expect(screen.getAllByRole('button', { name: 'Rezept ansehen' })).toHaveLength(5)
    expect(screen.queryByText('Welche magische Essenz wählst du?')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Weiter' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cocktails – ' + taste }).closest('.quiz-stage')).not.toBeNull()
  })

  it('[Q03] preserves answers when going back and returns home from chapter I', async () => {
    setupQuizApi()
    const user = userEvent.setup()
    render(<App />)
    await answerQuiz(user)
    await user.click(quizButton('Zurück'))
    expect(quizButton('Süß & fruchtig')).toHaveAttribute('aria-pressed', 'true')
    await user.click(quizButton('Zurück'))
    expect(quizButton('Feierlaune')).toHaveAttribute('aria-pressed', 'true')
    await user.click(quizButton('Zurück'))
    expect(quizButton('Verzaubere mich!')).toHaveFocus()
  })

  it('[Q04] displays API name/image and an explanation tied to the selected mood and taste', async () => {
    const { apiRequests } = setupQuizApi()
    const user = userEvent.setup()
    render(<App />)
    await answerQuiz(user)
    await expectQuizResult()
    expect(screen.getByText(/Feierlaune.*Süß & fruchtig|Süß & fruchtig.*Feierlaune/i)).toBeVisible()
    expect(getLookupIds(apiRequests).length).toBeGreaterThan(0)
    expect(apiRequests.some(({ url }) => url.pathname.endsWith('/random.php'))).toBe(false)
  })

  it.each([
    ['Ohne Alkohol', 'Non alcoholic', true], ['Mit Alkohol', 'Alcoholic', true],
    ['Überrasch mich', 'Non alcoholic', true], ['Überrasch mich', 'Alcoholic', true],
    ['Ohne Alkohol', 'Alcoholic', false], ['Ohne Alkohol', 'Optional alcohol', false],
    ['Ohne Alkohol', '', false], ['Ohne Alkohol', 'Non_Alcoholic', false],
    ['Mit Alkohol', 'Non alcoholic', false], ['Mit Alkohol', '', false],
    ['Überrasch mich', 'Optional alcohol', false], ['Überrasch mich', '', false],
  ])('[Q05] retains strict status validation: %s / %s', (essence, status, expected) => {
    expect(acceptsEssence(status, essence)).toBe(expected)
  })

  it.each(['Optional alcohol', '', 'Non_Alcoholic'])('[Q05] excludes unverified API status %s from cards', async (status) => {
    setupQuizApi({ status })
    const user = userEvent.setup()
    render(<App />)
    await answerQuiz(user)
    expect(await screen.findByRole('alert')).toHaveTextContent(/kein|nicht|fehler/i)
    expect(screen.queryByRole('button', { name: 'Rezept ansehen' })).not.toBeInTheDocument()
  })

  it.each(['network', 'empty', 'invalid', 'missing-image'])('[Q06] handles %s and permits a successful retry', async (failure) => {
    let failing = true
    setupQuizApi({ respond: (drink) => {
      if (!failing) return Promise.resolve(createApiResponse([drink]))
      if (failure === 'network') return Promise.reject(new Error('Controlled network failure'))
      if (failure === 'empty') return Promise.resolve(createApiResponse(null))
      if (failure === 'invalid') return Promise.resolve(createApiResponse([{ idDrink: drink.idDrink }]))
      return Promise.resolve(createApiResponse([{ ...drink, strDrinkThumb: '' }]))
    } })
    const user = userEvent.setup()
    render(<App />)
    await answerQuiz(user)
    expect(await screen.findByRole('alert')).toHaveTextContent(/kein|nicht|fehler/i)
    expect(screen.queryByRole('button', { name: 'Rezept ansehen' })).not.toBeInTheDocument()
    failing = false
    await user.click(quizButton('Erneut versuchen'))
    await expectQuizResult()
  })

  it('[Q07] reuses the recipe dialog and returns focus to the result action', async () => {
    setupQuizApi()
    const user = userEvent.setup()
    render(<App />)
    await answerQuiz(user)
    await expectQuizResult()
    const trigger = screen.getAllByRole('button', { name: 'Rezept ansehen' })[0]
    await user.click(trigger)
    const dialog = await screen.findByRole('dialog', { name: /Quiz API Cocktail/i })
    expect(within(dialog).getByText('Orange juice')).toBeVisible()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('[Q08] clears all answers and the result on restart', async () => {
    setupQuizApi()
    const user = userEvent.setup()
    render(<App />)
    await answerQuiz(user)
    await expectQuizResult()
    await user.click(quizButton('Erneut verzaubern'))
    expect(screen.getByRole('heading', { name: /Die Macht der Gefühle/i })).toBeVisible()
    expect(quizButton('Feierlaune')).toHaveAttribute('aria-pressed', 'false')
    expect(quizButton('Weiter')).toBeDisabled()
    expect(screen.queryByRole('heading', { name: 'Quiz API Cocktail' })).not.toBeInTheDocument()
    await user.click(quizButton('Entspannt'))
    await user.click(quizButton('Weiter'))
    expect(quizButton('Süß & fruchtig')).toHaveAttribute('aria-pressed', 'false')
    await user.click(quizButton('Sauer'))
    expect(await screen.findByRole('heading', { name: 'Cocktails – Sauer' })).toBeVisible()
  })

  it('[Q08] blocks duplicate submissions and ignores a late answer after leaving', async () => {
    const pending = []
    setupQuizApi({ respond: (drink, options) => new Promise((resolve) => pending.push({ drink, options, resolve })) })
    const user = userEvent.setup()
    render(<App />)
    await startQuiz(user)
    await user.click(quizButton('Feierlaune'))
    await user.click(quizButton('Weiter'))
    const trigger = quizButton('Süß & fruchtig')
    await user.dblClick(trigger)
    expect(await screen.findByRole('status')).toHaveTextContent(/lad|beschw|such/i)
    expect(screen.queryByRole('button', { name: / – Süß & fruchtig$/ })).not.toBeInTheDocument()
    await waitFor(() => expect(pending.length).toBeGreaterThan(0))
    const ids = pending.map(({ drink }) => drink.idDrink)
    expect(new Set(ids).size).toBe(ids.length)
    await user.click(within(screen.getByRole('banner')).getByRole('link', { name: 'Home' }))
    await startQuiz(user)
    await act(async () => {
      for (const request of pending) request.resolve(createApiResponse([request.drink]))
    })
    expect(screen.getByRole('heading', { name: /Die Macht der Gefühle/i })).toBeVisible()
    expect(screen.queryByRole('heading', { name: 'Quiz API Cocktail' })).not.toBeInTheDocument()
    expect(quizButton('Weiter')).toBeDisabled()
  })

  it('[Q09] supports Tab, Space and Enter with focus moved on chapter changes', async () => {
    setupQuizApi()
    const user = userEvent.setup()
    render(<App />)
    await startQuiz(user)
    const heading = screen.getByRole('heading', { name: /Die Macht der Gefühle/i })
    expect(heading).toHaveFocus()
    const choice = quizButton('Feierlaune')
    for (let i = 0; i < 15 && document.activeElement !== choice; i += 1) await user.tab()
    expect(choice).toHaveFocus()
    await user.keyboard(' ')
    expect(choice).toHaveAttribute('aria-pressed', 'true')
    const next = quizButton('Weiter')
    for (let i = 0; i < 15 && document.activeElement !== next; i += 1) await user.tab()
    expect(next).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('heading', { name: /Das Geheimnis des Geschmacks/i })).toHaveFocus()
  })
})

describe('cocktail name search', () => {
  it('searches by name and displays the matching cocktail and image', async () => {
    const cocktail = {
      idDrink: '11055',
      strDrink: 'Tom Collins',
      strDrinkThumb:
        'https://www.thecocktaildb.com/images/media/drink/tomcollins.jpg',
    }
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ drinks: [cocktail] }),
    })

    stubApiFetch(fetchMock)

    const user = userEvent.setup()
    const { container } = render(<App />)

    await openSearch(user)
    await user.type(
      screen.getByRole('searchbox', { name: /getränk suchen/i }),
      'Tom Collins',
    )
    await user.click(screen.getByRole('button', { name: /suchen/i }))

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    const requestUrl = new URL(fetchMock.mock.calls[0][0])
    expect(requestUrl.pathname).toBe('/api/json/v1/1/search.php')
    expect(requestUrl.searchParams.get('s')).toBe('Tom Collins')
    expect(requestUrl.search).toBe('?s=Tom+Collins')
    expect(await screen.findByText('Tom Collins')).toBeInTheDocument()
    expect(
      container.querySelector(`img[src="${cocktail.strDrinkThumb}"]`),
    ).toBeInTheDocument()
  })
})

describe('homepage API sections', () => {
  it('starts without collection requests and retains the random-drink helper', async () => {
    const { apiRequests } = stubApiFetch(vi.fn())
    render(<App />)
    expect(screen.getByRole('heading', { name: 'MIX & CHILL' })).toBeVisible()
    expect(apiRequests).toHaveLength(0)

    const randomDrink = await getRandomCocktail()

    expect(randomDrink).toMatchObject({
      id: RANDOM_COCKTAIL.idDrink,
      name: RANDOM_COCKTAIL.strDrink,
    })
    expect(
      apiRequests.some(({ url }) => url.pathname.endsWith('/random.php')),
    ).toBe(true)
  })
})

function createDeferred() {
  let resolve
  let reject
  const promise = new Promise((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })

  return { promise, resolve, reject }
}

function createApiResponse(drinks) {
  return {
    ok: true,
    json: vi.fn().mockResolvedValue({ drinks }),
  }
}

const HOMEPAGE_COCKTAILS = [
  {
    idDrink: '11000',
    strDrink: 'Mojito',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/mojito.jpg',
  },
  {
    idDrink: '178325',
    strDrink: 'Aperol Spritz',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/aperol-spritz.jpg',
  },
  {
    idDrink: '17196',
    strDrink: 'Cosmopolitan',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/cosmopolitan.jpg',
  },
  {
    idDrink: '17212',
    strDrink: 'Espresso Martini',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/espresso-martini.jpg',
  },
  {
    idDrink: '17213',
    strDrink: 'French Martini',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/french-martini.jpg',
  },
]

const NON_ALCOHOLIC_COCKTAILS = [
  {
    idDrink: '12560',
    strDrink: 'Afterglow',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/afterglow.jpg',
  },
  {
    idDrink: '12562',
    strDrink: 'Alice Cocktail',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/alice-cocktail.jpg',
  },
  {
    idDrink: '12862',
    strDrink: 'Aloha Fruit punch',
    strDrinkThumb: 'https://www.thecocktaildb.com/images/aloha-fruit-punch.jpg',
  },
]

const RANDOM_COCKTAIL = HOMEPAGE_COCKTAILS[0]

function stubApiFetch(searchFetch) {
  const apiRequests = []
  const fetchRouter = vi.fn((input, options = {}) => {
    const url = new URL(input)
    apiRequests.push({ url, options })

    if (url.pathname.endsWith('/search.php')) {
      return searchFetch(input, options)
    }

    if (url.pathname.endsWith('/filter.php')) {
      const drinks =
        url.searchParams.get('a') === 'Non_Alcoholic'
          ? NON_ALCOHOLIC_COCKTAILS
          : HOMEPAGE_COCKTAILS

      return Promise.resolve(createApiResponse(drinks))
    }

    if (url.pathname.endsWith('/random.php')) {
      return Promise.resolve(createApiResponse([RANDOM_COCKTAIL]))
    }

    return Promise.reject(new Error(`Unexpected API request: ${url.href}`))
  })

  vi.stubGlobal('fetch', fetchRouter)

  return { apiRequests, fetchRouter }
}

function createControlledFetch() {
  const requests = []
  const fetchMock = vi.fn((url, { signal }) => {
    const deferred = createDeferred()
    requests.push({ url, signal, ...deferred })
    return deferred.promise
  })

  const { apiRequests } = stubApiFetch(fetchMock)

  return { fetchMock, requests, apiRequests }
}

function createDrink(
  idDrink,
  strDrink,
  {
    strAlcoholic,
    strCategory,
    strDrinkThumb = `https://www.thecocktaildb.com/images/${idDrink}.jpg`,
    ...fields
  } = {},
) {
  return {
    idDrink,
    strDrink,
    strDrinkThumb,
    ...(strAlcoholic === undefined ? {} : { strAlcoholic }),
    ...(strCategory === undefined ? {} : { strCategory }),
    ...fields,
  }
}

const OCCASION_IMAGE_BASE_URL =
  'https://www.thecocktaildb.com/images/media/drink/'

const OCCASION_DRINK_FIXTURES = [
  {
    id: 'birthday',
    name: 'Geburtstag',
    drinks: [
      ['11007', 'Margarita', 'Alcoholic', '5noda61589575158.jpg'],
      ['11006', 'Daiquiri', 'Alcoholic', 'mrz9091589574515.jpg'],
      ['13621', 'Tequila Sunrise', 'Alcoholic', 'quqyqp1480879103.jpg'],
      ['13731', 'Amaretto Sour', 'Alcoholic', 'xnzc541493070211.jpg'],
      ['12754', 'Sex on the Beach', 'Alcoholic', 'fi67641668420787.jpg'],
      ['11000', 'Mojito', 'Alcoholic', 'metwgh1606770327.jpg'],
    ],
  },
  {
    id: 'summer-party',
    name: 'Sommerparty',
    drinks: [
      ['11000', 'Mojito', 'Alcoholic', 'metwgh1606770327.jpg'],
      ['17207', 'Pina Colada', 'Alcoholic', 'upgsue1668419912.jpg'],
      ['11202', 'Caipirinha', 'Alcoholic', 'jgvn7p1582484435.jpg'],
      ['11117', 'Blue Lagoon', 'Alcoholic', '5wm4zo1582579154.jpg'],
      ['11690', 'Mai Tai', 'Alcoholic', 'twyrrp1439907470.jpg'],
      ['12704', 'Limeade', 'Non alcoholic', '5jdp5r1487603680.jpg'],
    ],
  },
  {
    id: 'halloween',
    name: 'Halloween',
    drinks: [
      ['17217', 'Vampiro', 'Alcoholic', 'yfhn371504374246.jpg'],
      ['17241', 'Zombie', 'Alcoholic', '2en3jk1509557725.jpg'],
      ['11113', 'Bloody Mary', 'Alcoholic', 't6caa21582485702.jpg'],
      ['11102', 'Black Russian', 'Alcoholic', '8oxlqf1606772765.jpg'],
      ['12954', 'Holloween Punch', 'Non alcoholic', 'lfeoe41504888925.jpg'],
      ['11003', 'Negroni', 'Alcoholic', 'qgdu971561574065.jpg'],
    ],
  },
  {
    id: 'christmas',
    name: 'Weihnachten',
    drinks: [
      ['12910', 'Egg Nog #4', 'Optional alcohol', 'wpspsy1468875747.jpg'],
      ['178345', 'Hot Toddy', 'Alcoholic', 'ggx0lv1613942306.jpg'],
      ['14195', 'Snowball', 'Alcoholic', '7ibfs61504735416.jpg'],
      ['13971', 'Irish Coffee', 'Alcoholic', 'sywsqw1439906999.jpg'],
      ['12988', 'Mulled Wine', 'Alcoholic', 'iuwi6h1504735724.jpg'],
      ['13032', 'Spiced Peach Punch', 'Non alcoholic', 'qxvypq1468924331.jpg'],
    ],
  },
  {
    id: 'new-years-eve',
    name: 'Silvester',
    drinks: [
      ['11227', 'Champagne Cocktail', 'Alcoholic', 't5pv461606773026.jpg'],
      ['17197', 'French 75', 'Alcoholic', 'hrxfbl1606773109.jpg'],
      ['13837', 'Kir Royale', 'Alcoholic', 'yt9i7n1504370388.jpg'],
      ['178325', 'Aperol Spritz', 'Alcoholic', 'iloasq1587661955.jpg'],
      ['17195', 'Bellini', 'Alcoholic', 'eaag491504367543.jpg'],
      ['17205', 'Mimosa', 'Alcoholic', 'juhcuu1504370685.jpg'],
    ],
  },
  {
    id: 'children-birthday',
    name: 'Kindergeburtstag',
    drinks: [
      ['12560', 'Afterglow', 'Non alcoholic', 'vuquyv1468876052.jpg'],
      ['12562', 'Alice Cocktail', 'Non alcoholic', 'qyqtpv1468876144.jpg'],
      ['12862', 'Aloha Fruit punch', 'Non alcoholic', 'wsyvrt1468876267.jpg'],
      ['12890', 'Cranberry Punch', 'Non alcoholic', 'mzgaqu1504389248.jpg'],
      ['13036', 'Strawberry Lemonade', 'Non alcoholic', 'spvvxp1468924425.jpg'],
      ['12572', 'Bora Bora', 'Non alcoholic', 'xwuqvw1473201811.jpg'],
    ],
  },
  {
    id: 'garden-party',
    name: 'Gartenparty',
    drinks: [
      ['13020', 'Sangria', 'Alcoholic', 'xrvxpp1441249280.jpg'],
      ['12402', 'Tom Collins', 'Alcoholic', '7cll921606854636.jpg'],
      ['11410', 'Gin Fizz', 'Alcoholic', 'drtihp1606768397.jpg'],
      ['11403', 'Gin And Tonic', 'Alcoholic', 'k0508k1668422436.jpg'],
      ['13377', 'Sea breeze', 'Alcoholic', '7rfuks1504371562.jpg'],
      ['17186', 'Clover Club', 'Alcoholic', 't0aja61504348715.jpg'],
    ],
  },
  {
    id: 'cocktail-evening',
    name: 'Cocktailabend',
    drinks: [
      ['11003', 'Negroni', 'Alcoholic', 'qgdu971561574065.jpg'],
      ['11001', 'Old Fashioned', 'Alcoholic', 'vrwquq1478252802.jpg'],
      ['11728', 'Martini', 'Alcoholic', '71t8581504353095.jpg'],
      ['11008', 'Manhattan', 'Alcoholic', 'yk70e31606771240.jpg'],
      ['11004', 'Whiskey Sour', 'Alcoholic', 'hbkfsh1589574990.jpg'],
      ['11113', 'Bloody Mary', 'Alcoholic', 't6caa21582485702.jpg'],
    ],
  },
  {
    id: 'romantic-evening',
    name: 'Romantischer Abend',
    drinks: [
      ['17213', 'French Martini', 'Alcoholic', 'clth721504373134.jpg'],
      ['17196', 'Cosmopolitan', 'Alcoholic', 'kpsajh1504368362.jpg'],
      ['17186', 'Clover Club', 'Alcoholic', 't0aja61504348715.jpg'],
      ['17180', 'Aviation', 'Alcoholic', 'trbplb1606855233.jpg'],
      ['17210', 'Bramble', 'Alcoholic', 'twtbh51630406392.jpg'],
      ['17195', 'Bellini', 'Alcoholic', 'eaag491504367543.jpg'],
    ],
  },
  {
    id: 'brunch',
    name: 'Brunch',
    drinks: [
      ['17205', 'Mimosa', 'Alcoholic', 'juhcuu1504370685.jpg'],
      ['11113', 'Bloody Mary', 'Alcoholic', 't6caa21582485702.jpg'],
      ['12162', 'Screwdriver', 'Alcoholic', '8xnyke1504352207.jpg'],
      ['178367', 'Ramos Gin Fizz', 'Alcoholic', '967t911643844053.jpg'],
      ['17195', 'Bellini', 'Alcoholic', 'eaag491504367543.jpg'],
      ['12618', 'Orangeade', 'Non alcoholic', 'ytsxxw1441167732.jpg'],
    ],
  },
]

const OCCASION_LOOKUP_RESULTS = Object.fromEntries(
  OCCASION_DRINK_FIXTURES.flatMap(({ drinks }) =>
    drinks.map(([id, name, strAlcoholic, imagePath]) => [
      id,
      createDrink(id, name, {
        strAlcoholic,
        strDrinkThumb: `${OCCASION_IMAGE_BASE_URL}${imagePath}`,
      }),
    ]),
  ),
)

const OCCASION_BASE_COCKTAILS = HOMEPAGE_COCKTAILS.map((drink) => ({
  ...drink,
  strAlcoholic: 'Alcoholic',
}))

const ALL_OCCASION_DRINK_IDS = new Set(
  OCCASION_DRINK_FIXTURES.flatMap(({ drinks }) =>
    drinks.map(([id]) => id),
  ),
)

function setupHomepage({
  cocktails = HOMEPAGE_COCKTAILS,
  nonAlcoholicDrinks = NON_ALCOHOLIC_COCKTAILS,
  searchResults = {},
  lookupResults = {},
  lookupHandler,
} = {}) {
  const apiRequests = []
  const fetchMock = vi.fn((input, options = {}) => {
    const url = new URL(input)
    apiRequests.push({ url, options })

    if (url.pathname.endsWith('/search.php')) {
      return Promise.resolve(
        createApiResponse(searchResults[url.searchParams.get('s')] ?? null),
      )
    }

    if (url.pathname.endsWith('/filter.php')) {
      const drinks =
        url.searchParams.get('a') === 'Non_Alcoholic'
          ? nonAlcoholicDrinks
          : cocktails

      return Promise.resolve(createApiResponse(drinks))
    }

    if (url.pathname.endsWith('/lookup.php')) {
      if (lookupHandler) {
        return lookupHandler(url, options)
      }

      const drink = lookupResults[url.searchParams.get('i')]
      return Promise.resolve(createApiResponse(drink ? [drink] : null))
    }

    if (url.pathname.endsWith('/random.php')) {
      return Promise.resolve(createApiResponse([RANDOM_COCKTAIL]))
    }

    return Promise.reject(new Error(`Unexpected API request: ${url.href}`))
  })

  vi.stubGlobal('fetch', fetchMock)

  return { apiRequests, fetchMock }
}

function setupRecipeHomepage({ cocktails = HOMEPAGE_COCKTAILS, searchResults = {}, ...options } = {}) {
  const indexedDrinks = Object.fromEntries(cocktails.map((drink) => [drink.strDrink, [drink]]))
  return setupHomepage({ ...options, searchResults: { ...indexedDrinks, ...searchResults } })
}

async function openOccasions(user) {
  await user.click(screen.getByRole('link', { name: 'Magische Anlässe' }))
}

function setupOccasionHomepage(options = {}) {
  return setupHomepage({
    cocktails: OCCASION_BASE_COCKTAILS,
    lookupResults: OCCASION_LOOKUP_RESULTS,
    ...options,
  })
}

function getLookupIds(apiRequests) {
  return apiRequests
    .filter(({ url }) => url.pathname.endsWith('/lookup.php'))
    .map(({ url }) => url.searchParams.get('i'))
}

function getDrinkCard(name) {
  const heading = screen
    .getAllByRole('heading', { level: 3, name })
    .find((candidate) => candidate.closest('.drink-card'))

  expect(heading).toBeDefined()
  const card = heading.closest('article')

  expect(card).not.toBeNull()
  return within(card)
}

function getOccasionButton(name) {
  const section = document.getElementById('occasions')

  expect(section).not.toBeNull()
  return within(section).getByRole('button', { name, exact: true })
}

function getOccasionResultsRegion(name) {
  return screen.getByRole('region', { name: `Drinks für ${name}` })
}

async function selectOccasion(user, name) {
  const section = document.getElementById('occasions')
  const occasionButton = within(section).queryByRole('button', {
    name,
    exact: true,
  })

  if (!occasionButton) {
    await user.click(
      screen.getByRole('button', { name: /alle anlässe ansehen/i }),
    )
  }

  await user.click(getOccasionButton(name))
}

async function submitSearch(user, name) {
  if (!screen.queryByRole('dialog', { name: /suche|getränk suchen/i })) {
    await openSearch(user)
  }
  await user.type(
    screen.getByRole('searchbox', { name: /getränk suchen/i }),
    name,
  )
  await user.click(screen.getByRole('button', { name: /suchen/i }))
}

async function showSearchCard(user, name) {
  await submitSearch(user, name)
  await screen.findByRole('heading', { level: 3, name })
  await user.keyboard('{Escape}')
}

async function openRecipeModal(user, drinkName) {
  await user.click(
    getDrinkCard(drinkName).getByRole('button', {
      name: /rezept|details/i,
    }),
  )
  return screen.findByRole('dialog', { name: new RegExp(drinkName, 'i') })
}

async function resolveRequest(request, drinks) {
  await act(async () => {
    request.resolve(createApiResponse(drinks))
    await request.promise
  })
}

async function rejectRequest(request, error) {
  await act(async () => {
    request.reject(error)
    await request.promise.catch(() => {})
  })
}

describe('cocktail search regressions', () => {
  it('keeps the results region named in every UI state', async () => {
    const { fetchMock, requests } = createControlledFetch()
    const user = userEvent.setup()

    render(<App />)

    const expectNamedResultsRegion = () => {
      expect(
        screen.getByRole('region', { name: 'Suchergebnisse' }),
      ).toBeInTheDocument()
    }

    await openSearch(user)
    expectNamedResultsRegion()
    const searchbox = screen.getByRole('searchbox', {
      name: /getränk suchen/i,
    })

    await user.type(searchbox, 'Tom Collins')
    await user.click(screen.getByRole('button', { name: /suchen/i }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
    expectNamedResultsRegion()

    await resolveRequest(requests[0], [
      {
        idDrink: '11055',
        strDrink: 'Tom Collins',
        strDrinkThumb:
          'https://www.thecocktaildb.com/images/media/drink/tomcollins.jpg',
      },
    ])
    expect(await screen.findByText('Tom Collins')).toBeInTheDocument()
    expectNamedResultsRegion()

    await user.clear(searchbox)
    await user.type(searchbox, 'No Such Drink')
    await user.click(screen.getByRole('button', { name: /suchen/i }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))
    await resolveRequest(requests[1], null)
    expect(
      await screen.findByText(/keine Drinks gefunden/i),
    ).toBeInTheDocument()
    expectNamedResultsRegion()

    await user.clear(searchbox)
    await user.type(searchbox, 'Network Error')
    await user.click(screen.getByRole('button', { name: /suchen/i }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(3))
    await rejectRequest(requests[2], new TypeError('Network error'))
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expectNamedResultsRegion()
  })

  it('aborts the previous search and ignores its stale response', async () => {
    const { fetchMock, requests } = createControlledFetch()
    const user = userEvent.setup()

    render(<App />)

    await openSearch(user)
    const searchbox = screen.getByRole('searchbox', {
      name: /getränk suchen/i,
    })

    await user.type(searchbox, 'Tom Collins')
    await user.click(screen.getByRole('button', { name: /suchen/i }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))

    await user.clear(searchbox)
    await user.type(searchbox, 'Mojito')
    const searchButton = screen.getByRole('button', { name: /suchen|sucht/i })
    expect(searchButton).toBeEnabled()
    await user.click(searchButton)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))

    expect(requests[0].signal.aborted).toBe(true)
    expect(new URL(requests[1].url).searchParams.get('s')).toBe('Mojito')
    expect(
      screen.getByText(/Wir suchen passende Drinks für.*Mojito/i),
    ).toBeInTheDocument()

    await resolveRequest(requests[1], [
      {
        idDrink: '11000',
        strDrink: 'Mojito',
        strDrinkThumb:
          'https://www.thecocktaildb.com/images/media/drink/mojito.jpg',
      },
    ])
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: /Suchergebnisse für.*Mojito/i,
      }),
    ).toBeInTheDocument()

    await resolveRequest(requests[0], [
      {
        idDrink: '11055',
        strDrink: 'Tom Collins',
        strDrinkThumb:
          'https://www.thecocktaildb.com/images/media/drink/tomcollins.jpg',
      },
    ])

    expect(
      screen.queryByRole('heading', { name: 'Tom Collins' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Suchergebnisse für.*Mojito/i,
      }),
    ).toBeInTheDocument()
  })

  it('keeps the latest search loading when an aborted request fails late', async () => {
    const { fetchMock, requests } = createControlledFetch()
    const user = userEvent.setup()

    render(<App />)

    await openSearch(user)
    const searchbox = screen.getByRole('searchbox', {
      name: /getränk suchen/i,
    })

    await user.type(searchbox, 'Tom Collins')
    await user.click(screen.getByRole('button', { name: /suchen/i }))
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))

    await user.clear(searchbox)
    await user.type(searchbox, 'Mojito')
    const searchButton = screen.getByRole('button', { name: /suchen|sucht/i })
    expect(searchButton).toBeEnabled()
    await user.click(searchButton)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))

    await rejectRequest(requests[0], new TypeError('Late network error'))

    expect(screen.getByRole('status')).toHaveTextContent('Mojito')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    await resolveRequest(requests[1], [
      {
        idDrink: '11000',
        strDrink: 'Mojito',
        strDrinkThumb:
          'https://www.thecocktaildb.com/images/media/drink/mojito.jpg',
      },
    ])

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: /Suchergebnisse für.*Mojito/i,
      }),
    ).toBeInTheDocument()
  })
})

describe('approved homepage interactions', () => {
  it('[H01] renders the hero and the primary navigation landmark', async () => {
    setupHomepage()
    render(<App />)

    expect(
      await screen.findByRole('heading', { level: 1 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: 'Hauptnavigation' }),
    ).toBeInTheDocument()
  })

  it('[H02] shows a visible search label above its associated search field', async () => {
    setupHomepage()
    render(<App />)

    await openSearch(userEvent.setup())
    const input = screen.getByRole('searchbox', {
      name: /getränk suchen/i,
    })
    const label = screen.getByText('Getränk suchen', { selector: 'label' })

    expect(label).toBeVisible()
    expect(label).toHaveAttribute('for', input.id)
    expect(
      label.compareDocumentPosition(input) &
        window.Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('[N01] omits the former header link and footer', () => {
    setupHomepage()
    render(<App />)
    const navigation = within(screen.getByRole('navigation', { name: 'Hauptnavigation' }))
    expect(navigation.queryByRole('link', { name: 'Rezepte' })).not.toBeInTheDocument()
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
  })

  it('[N02] makes Anlässe navigate to the occasion section', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)

    const link = screen.getByRole('link', { name: 'Magische Anlässe' })
    const target = document.getElementById('occasions')

    expect(target).toBeNull()
    expect(link).toHaveAttribute('href', '#occasions')
    await user.click(link)
    expect(document.querySelector('.occasions-stage #occasions')).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'Home' }))
    expect(screen.getByRole('link', { name: 'Magische Anlässe' })).toBeVisible()
  })

  it('[H03a] initially renders six cards on the occasions screen', async () => {
    setupHomepage()
    render(<App />)
    await openOccasions(userEvent.setup())

    const section = document.getElementById('occasions')
    expect(section.querySelectorAll('h3')).toHaveLength(6)
  })

  it('[H03b] reveals the other four occasion cards without changing URL', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)

    const originalPath = window.location.pathname
    await openOccasions(user)
    const section = document.getElementById('occasions')
    await user.click(
      screen.getByRole('button', { name: /alle anlässe ansehen/i }),
    )

    expect(section.querySelectorAll('h3')).toHaveLength(10)
    expect(window.location.pathname).toBe(originalPath)
  })

  it('[H04] shows five themed cards on the alcohol-free screen', async () => {
    setupHomepage()
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: 'Magie ohne Promille' }))
    const section = screen.getByRole('region', { name: 'Magie ohne Promille' })
    expect(within(section).getAllByRole('button')).toHaveLength(5)
  })

  it('[H05] excludes the former discovery and alcohol-free sections from the homepage', () => {
    setupHomepage()
    render(<App />)
    expect(screen.queryByRole('region', { name: 'Cocktail-Inspiration.' })).not.toBeInTheDocument()
    expect(screen.queryByRole('complementary', { name: /alkoholfreie auswahl/i })).not.toBeInTheDocument()
    expect(document.getElementById('non-alcoholic')).toBeNull()
  })

  it('[H06] persists a card favorite in LocalStorage', async () => {
    setupRecipeHomepage()
    const user = userEvent.setup()
    const view = render(<App />)

    await showSearchCard(user, 'Aperol Spritz')
    const favoriteButton = getDrinkCard('Aperol Spritz').getByRole('button', {
      name: /favorit/i,
    })
    await user.click(favoriteButton)

    expect(favoriteButton).toHaveAttribute('aria-pressed', 'true')

    view.unmount()
    render(<App />)
    await showSearchCard(user, 'Aperol Spritz')
    expect(
      getDrinkCard('Aperol Spritz').getByRole('button', { name: /favorit/i }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('[N03] opens the saved favorites view from navigation without changing route', async () => {
    setupRecipeHomepage()
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Aperol Spritz')
    await user.click(
      getDrinkCard('Aperol Spritz').getByRole('button', { name: /favorit/i }),
    )

    const originalPath = window.location.pathname
    await user.click(
      within(
        screen.getByRole('navigation', { name: 'Hauptnavigation' }),
      ).getByRole('button', { name: 'Favoriten', exact: true }),
    )

    const favoritesView = await screen.findByRole('dialog', {
      name: /favoriten/i,
    })
    expect(
      within(favoritesView).getByRole('heading', { name: 'Aperol Spritz' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe(originalPath)
  })

  it('[H08] does not render a visible random-drink section or action', async () => {
    setupHomepage()
    render(<App />)

    expect(screen.getByRole('heading', { name: 'MIX & CHILL' })).toBeVisible()
    expect(document.getElementById('random-drink')).toBeNull()
    expect(
      screen.queryByRole('button', { name: /zufälligen drink entdecken/i }),
    ).not.toBeInTheDocument()
  })
})

describe('occasion drink categorization', () => {
  it('[OC01] loads six verified drinks for each of the ten occasions', async () => {
    expect(occasions).toHaveLength(10)
    expect(occasions.map(({ id }) => id)).toEqual(
      OCCASION_DRINK_FIXTURES.map(({ id }) => id),
    )

    for (const fixture of OCCASION_DRINK_FIXTURES) {
      const occasion = occasions.find(({ id }) => id === fixture.id)
      const drinkIds = fixture.drinks.map(([id]) => id)

      expect(occasion?.cocktailIds).toEqual(drinkIds)
      expect(drinkIds).toHaveLength(6)
      expect(new Set(drinkIds).size).toBe(6)
    }

    const user = userEvent.setup()
    const { apiRequests } = setupOccasionHomepage()
    render(<App />)

    await openOccasions(user)
    expect(
      getLookupIds(apiRequests).filter((id) => ALL_OCCASION_DRINK_IDS.has(id)),
    ).toEqual([])

    await user.click(
      screen.getByRole('button', { name: /alle anlässe ansehen/i }),
    )

    for (const fixture of OCCASION_DRINK_FIXTURES) {
      const expectedIds = fixture.drinks.map(([id]) => id)
      const previousLookupIds = new Set(getLookupIds(apiRequests))

      await user.click(getOccasionButton(fixture.name))

      const results = await screen.findByRole('region', {
        name: `Drinks für ${fixture.name}`,
      })

      await waitFor(() => {
        expect(within(results).getAllByRole('heading', { level: 3 })).toHaveLength(expectedIds.length)
      })

      expect(
        within(results)
          .getAllByRole('heading', { level: 3 })
          .map((heading) => heading.textContent),
      ).toEqual(fixture.drinks.map(([, name]) => name))
      expect(
        Array.from(results.querySelectorAll('img')).map((image) =>
          image.getAttribute('src'),
        ),
      ).toEqual(
        fixture.drinks.map(
          ([, , , imagePath]) => `${OCCASION_IMAGE_BASE_URL}${imagePath}`,
        ),
      )
      expect(getOccasionButton(fixture.name)).toHaveAttribute(
        'aria-pressed',
        'true',
      )

      const newLookupIds = getLookupIds(apiRequests).filter(
        (id) => !previousLookupIds.has(id),
      )
      const expectedNewIds = expectedIds.filter(
        (id) => !previousLookupIds.has(id),
      )

      expect(new Set(newLookupIds)).toEqual(new Set(expectedNewIds))
      expect(newLookupIds).toHaveLength(new Set(newLookupIds).size)

      await user.click(
        screen.getByRole('button', { name: /anlass zurücksetzen/i }),
      )
      await waitFor(() => {
        expect(
          screen.queryByRole('region', {
            name: `Drinks für ${fixture.name}`,
          }),
        ).not.toBeInTheDocument()
      })
      expect(getOccasionButton(fixture.name)).toHaveAttribute(
        'aria-pressed',
        'false',
      )
    }
  })

  it('[OC02] selects Geburtstag and displays only its six API drinks', async () => {
    const birthday = OCCASION_DRINK_FIXTURES.find(
      ({ id }) => id === 'birthday',
    )
    const user = userEvent.setup()
    const { apiRequests } = setupOccasionHomepage()
    render(<App />)

    await openOccasions(user)
    await user.click(getOccasionButton(birthday.name))

    const results = await screen.findByRole('region', {
      name: `Drinks für ${birthday.name}`,
    })

    await waitFor(() => {
      expect(within(results).getAllByRole('heading', { level: 3 })).toHaveLength(
        6,
      )
    })

    expect(getOccasionButton('Geburtstag')).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(
      within(results)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(birthday.drinks.map(([, name]) => name))
    expect(getLookupIds(apiRequests)).toEqual(
      birthday.drinks.map(([id]) => id),
    )
    expect(
      screen.getByRole('button', { name: 'Halloween', exact: true }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('[OC03] selects Halloween and displays a different six-drink selection', async () => {
    const halloween = OCCASION_DRINK_FIXTURES.find(
      ({ id }) => id === 'halloween',
    )
    const birthday = OCCASION_DRINK_FIXTURES.find(
      ({ id }) => id === 'birthday',
    )
    const user = userEvent.setup()
    const { apiRequests } = setupOccasionHomepage()
    render(<App />)

    await openOccasions(user)
    await user.click(getOccasionButton('Halloween'))

    const results = await screen.findByRole('region', {
      name: `Drinks für ${halloween.name}`,
    })

    await waitFor(() => {
      expect(within(results).getAllByRole('heading', { level: 3 })).toHaveLength(
        6,
      )
    })

    const visibleNames = within(results)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent)

    expect(getOccasionButton('Halloween')).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(visibleNames).toEqual(halloween.drinks.map(([, name]) => name))
    expect(visibleNames).not.toEqual(birthday.drinks.map(([, name]) => name))
    expect(getLookupIds(apiRequests)).toEqual(
      halloween.drinks.map(([id]) => id),
    )
  })

  it('[OC04] aborts old occasion requests and ignores responses that arrive late', async () => {
    const requests = []
    const lookupHandler = (url, options) => {
      const deferred = createDeferred()
      requests.push({
        id: url.searchParams.get('i'),
        signal: options.signal,
        ...deferred,
      })
      return deferred.promise
    }
    const user = userEvent.setup()
    setupOccasionHomepage({ lookupHandler })
    render(<App />)

    await openOccasions(user)
    await user.click(getOccasionButton('Geburtstag'))
    await waitFor(() => expect(requests).toHaveLength(6))

    const birthdayRequests = requests.slice(0, 6)
    const birthdayIds = OCCASION_DRINK_FIXTURES.find(
      ({ id }) => id === 'birthday',
    ).drinks.map(([id]) => id)

    expect(new Set(birthdayRequests.map(({ id }) => id))).toEqual(
      new Set(birthdayIds),
    )

    await user.click(getOccasionButton('Halloween'))
    await waitFor(() => expect(requests).toHaveLength(12))

    const halloweenRequests = requests.slice(6)
    const halloweenIds = OCCASION_DRINK_FIXTURES.find(
      ({ id }) => id === 'halloween',
    ).drinks.map(([id]) => id)

    expect(birthdayRequests.every(({ signal }) => signal.aborted)).toBe(true)
    expect(new Set(halloweenRequests.map(({ id }) => id))).toEqual(
      new Set(halloweenIds),
    )

    for (const request of halloweenRequests) {
      await resolveRequest(request, [OCCASION_LOOKUP_RESULTS[request.id]])
    }

    const halloweenResults = await screen.findByRole('region', {
      name: 'Drinks für Halloween',
    })

    await waitFor(() => {
      expect(
        within(halloweenResults).getAllByRole('heading', { level: 3 }),
      ).toHaveLength(6)
    })

    for (const request of birthdayRequests) {
      await resolveRequest(request, [OCCASION_LOOKUP_RESULTS[request.id]])
    }

    expect(getOccasionButton('Halloween')).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(getOccasionButton('Geburtstag')).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(
      within(halloweenResults)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(
      OCCASION_DRINK_FIXTURES.find(({ id }) => id === 'halloween').drinks.map(
        ([, name]) => name,
      ),
    )
    expect(
      within(halloweenResults).queryByRole('heading', { name: 'Margarita' }),
    ).not.toBeInTheDocument()
  })

  it('[OC05] shows a loading state while the selected occasion is loading', async () => {
    const requests = []
    const lookupHandler = (url) => {
      const deferred = createDeferred()
      requests.push({
        id: url.searchParams.get('i'),
        ...deferred,
      })
      return deferred.promise
    }
    const user = userEvent.setup()
    setupOccasionHomepage({ lookupHandler })
    render(<App />)

    await openOccasions(user)
    await user.click(getOccasionButton('Geburtstag'))
    await waitFor(() => expect(requests).toHaveLength(6))

    const results = screen.getByRole('region', {
      name: 'Drinks für Geburtstag',
    })

    expect(results).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(
      /getränke werden geladen/i,
    )

    for (const request of requests) {
      await resolveRequest(request, [OCCASION_LOOKUP_RESULTS[request.id]])
    }

    await waitFor(() => {
      expect(results).toHaveAttribute('aria-busy', 'false')
      expect(within(results).getAllByRole('heading', { level: 3 })).toHaveLength(
        6,
      )
    })
  })

  it('[OC06] shows an empty state when the selected occasion has no API results', async () => {
    const birthday = OCCASION_DRINK_FIXTURES.find(
      ({ id }) => id === 'birthday',
    )
    const lookupResults = Object.fromEntries(
      birthday.drinks.map(([id]) => [id, null]),
    )
    const user = userEvent.setup()
    setupOccasionHomepage({ lookupResults })
    render(<App />)

    await openOccasions(user)
    await user.click(getOccasionButton('Geburtstag'))

    const results = await screen.findByRole('region', {
      name: 'Drinks für Geburtstag',
    })

    expect(
      await within(results).findByText(/keine passenden drinks/i),
    ).toBeInTheDocument()
    expect(
      within(results).queryAllByRole('heading', { level: 3 }),
    ).toHaveLength(0)
  })

  it('[OC07] exposes an API failure without showing stale occasion drinks', async () => {
    const lookupHandler = () =>
      Promise.reject(new TypeError('Controlled API failure'))
    const user = userEvent.setup()
    setupOccasionHomepage({ lookupHandler })
    render(<App />)

    await openOccasions(user)
    await user.click(getOccasionButton('Geburtstag'))

    const results = await screen.findByRole('region', {
      name: 'Drinks für Geburtstag',
    })

    expect(await within(results).findByRole('alert')).toHaveTextContent(
      /konnte nicht geladen werden/i,
    )
    expect(
      within(results).queryAllByRole('heading', { level: 3 }),
    ).toHaveLength(0)
  })

  it('[OC08] opens the existing recipe modal for an occasion drink', async () => {
    const user = userEvent.setup()
    const { apiRequests } = setupOccasionHomepage()
    render(<App />)

    await openOccasions(user)
    await user.click(getOccasionButton('Geburtstag'))

    await screen.findByRole('region', { name: 'Drinks für Geburtstag' })
    await waitFor(() => {
      expect(
        within(getOccasionResultsRegion('Geburtstag')).getAllByRole('heading', {
          level: 3,
        }),
      ).toHaveLength(6)
    })

    await user.click(
      getDrinkCard('Margarita').getByRole('button', {
        name: /rezept ansehen/i,
      }),
    )

    const dialog = await screen.findByRole('dialog', { name: /margarita/i })

    expect(
      within(dialog).getByRole('heading', { name: 'Margarita' }),
    ).toBeInTheDocument()
    expect(getLookupIds(apiRequests).filter((id) => id === '11007')).toHaveLength(
      1,
    )
  })

  it('[OC09] resets the selected occasion and keeps the occasions grid', async () => {
    const user = userEvent.setup()
    setupOccasionHomepage()
    render(<App />)

    await openOccasions(user)
    const originalPath = window.location.pathname
    await user.click(getOccasionButton('Geburtstag'))
    await screen.findByRole('region', { name: 'Drinks für Geburtstag' })

    await user.click(
      screen.getByRole('button', { name: /anlass zurücksetzen/i }),
    )

    await waitFor(() => {
      expect(
        screen.queryByRole('region', { name: 'Drinks für Geburtstag' }),
      ).not.toBeInTheDocument()
    })
    expect(getOccasionButton('Geburtstag')).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(window.location.pathname).toBe(originalPath)
    expect(within(document.getElementById('occasions')).getAllByRole('heading', { level: 3 })).toHaveLength(6)
  })

  it('[OC10] displays exactly six verified non-alcoholic drinks for Kindergeburtstag', async () => {
    const childrenBirthday = OCCASION_DRINK_FIXTURES.find(
      ({ id }) => id === 'children-birthday',
    )
    const user = userEvent.setup()
    const { apiRequests } = setupOccasionHomepage()
    render(<App />)

    await openOccasions(user)
    await selectOccasion(user, 'Kindergeburtstag')

    const results = await screen.findByRole('region', {
      name: 'Drinks für Kindergeburtstag',
    })

    await waitFor(() => {
      expect(within(results).getAllByRole('heading', { level: 3 })).toHaveLength(
        6,
      )
    })

    expect(
      childrenBirthday.drinks.every(
        ([, , status]) => status === 'Non alcoholic',
      ),
    ).toBe(true)
    expect(
      within(results).getAllByText('Alkoholfrei'),
    ).toHaveLength(6)
    expect(within(results).queryByText('Alkoholhaltig')).not.toBeInTheDocument()
    expect(getLookupIds(apiRequests)).toEqual(
      childrenBirthday.drinks.map(([id]) => id),
    )
  })

  it('[OC11] shows no duplicate occasion grid or results on the homepage', async () => {
    setupOccasionHomepage()
    render(<App />)
    expect(document.getElementById('occasions')).toBeNull()
    await openOccasions(userEvent.setup())
    const section = document.getElementById('occasions')
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(6)
    expect(section.querySelectorAll('[aria-pressed="true"]')).toHaveLength(0)
    expect(screen.queryByRole('region', { name: /drinks für/i })).not.toBeInTheDocument()
  })
})

describe('alcohol status on drink cards', () => {
  it('[H09a] shows the verified alcoholic status from a full API result', async () => {
    const margarita = createDrink('11007', 'Margarita', {
      strAlcoholic: 'Alcoholic',
    })
    const { apiRequests } = setupHomepage({
      searchResults: { Margarita: [margarita] },
    })
    const user = userEvent.setup()
    render(<App />)

    await submitSearch(user, 'Margarita')

    await screen.findByRole('region', { name: 'Suchergebnisse' })
    expect(
      getDrinkCard('Margarita').getByText('Alkoholhaltig'),
    ).toBeInTheDocument()
    expect(
      apiRequests.filter(
        ({ url }) =>
          url.pathname.endsWith('/lookup.php') &&
          url.searchParams.get('i') === '11007',
      ),
    ).toHaveLength(0)
  })

  it('[H09b] shows the verified alcohol-free status from a full API result', async () => {
    const afterglow = createDrink('12560', 'Afterglow', {
      strAlcoholic: 'Non alcoholic',
    })
    setupHomepage({
      searchResults: { Afterglow: [afterglow] },
    })
    const user = userEvent.setup()
    render(<App />)

    await submitSearch(user, 'Afterglow')

    await screen.findByRole('region', { name: 'Suchergebnisse' })
    expect(
      getDrinkCard('Afterglow').getByText('Alkoholfrei'),
    ).toBeInTheDocument()
  })

  it.each([
    ['H09c-missing', 'missing', createDrink('11007', 'Margarita')],
    [
      'H09c-unknown',
      'unknown',
      createDrink('11007', 'Margarita', {
        strAlcoholic: 'Unbekannte API-Klassifikation',
      }),
    ],
  ])('[%s] does not invent a known status when API status is %s', async (_id, label, drink) => {
    setupHomepage({
      searchResults: { Margarita: [drink] },
    })
    const user = userEvent.setup()
    render(<App />)

    await submitSearch(user, 'Margarita')

    const card = getDrinkCard('Margarita')
    expect(card.queryByText(/Alkoholhaltig|Alkoholfrei/i)).not.toBeInTheDocument()
  })

  it('[H09d] does not infer alcohol status from a category field', async () => {
    const margarita = createDrink('11007', 'Margarita', { strCategory: 'Cocktail' })
    setupHomepage({ searchResults: { Margarita: [margarita] } })
    const user = userEvent.setup()
    render(<App />)
    await showSearchCard(user, 'Margarita')
    expect(getDrinkCard('Margarita').queryByText(/Alkoholhaltig|Alkoholfrei/i)).not.toBeInTheDocument()
  })

  it('[H09e] preserves a delivered collection status without inventing one', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      createApiResponse([
        createDrink('11007', 'Margarita', {
          strAlcoholic: 'Alcoholic',
        }),
      ]),
    )
    vi.stubGlobal('fetch', fetchMock)

    const [drink] = await getCocktailsByCategory('Cocktail')

    expect(drink.alcoholicStatus).toBe('Alcoholic')
  })

  it('[H09f] looks up status from recipe details only when requested', async () => {
    const summary = createDrink('11007', 'Margarita')
    const details = createDrink('11007', 'Margarita', { strAlcoholic: 'Alcoholic' })
    const { apiRequests } = setupHomepage({
      searchResults: { Margarita: [summary] },
      lookupResults: { '11007': details },
    })
    const user = userEvent.setup()
    render(<App />)
    await showSearchCard(user, 'Margarita')
    expect(getLookupIds(apiRequests)).toEqual([])
    const dialog = await openRecipeModal(user, 'Margarita')
    expect(await within(dialog).findByText('Alkoholhaltig')).toBeInTheDocument()
    expect(getLookupIds(apiRequests)).toEqual(['11007'])
  })
})

describe('recipe modal', () => {
  const margaritaDetails = createDrink('11007', 'Margarita', {
    strAlcoholic: 'Alcoholic',
    strCategory: 'Ordinary Drink',
    strGlass: 'Cocktail glass',
    strInstructions: 'Combine ingredients and shake.',
    strInstructionsDE: 'Zutaten vermengen und schütteln.',
    strIngredient1: 'Tequila',
    strMeasure1: '1 oz',
    strIngredient2: 'Triple sec',
    strMeasure2: '1/2 oz',
  })

  it('[M03] loads and normalizes cocktail details by ID with the supplied AbortSignal', async () => {
    const details = createDrink('11007', 'Margarita', {
      strAlcoholic: 'Alcoholic',
      strCategory: 'Ordinary Drink',
      strGlass: 'Cocktail glass',
      strInstructionsDE: 'Zutaten vermengen und schütteln.',
      strIngredient1: 'Tequila',
      strMeasure1: '1 oz',
    })
    const fetchMock = vi.fn().mockResolvedValue(createApiResponse([details]))
    vi.stubGlobal('fetch', fetchMock)
    const controller = new AbortController()
    const api = await import('./api/cocktailDb.js')

    expect(api.getCocktailDetailsById).toBeTypeOf('function')
    const result = await api.getCocktailDetailsById('11007', {
      signal: controller.signal,
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [requestUrl, requestOptions] = fetchMock.mock.calls[0]
    const url = new URL(requestUrl)
    expect(url.pathname).toBe('/api/json/v1/1/lookup.php')
    expect(url.searchParams.get('i')).toBe('11007')
    expect(requestOptions.signal).toBe(controller.signal)
    expect(result).toMatchObject({
      id: '11007',
      name: 'Margarita',
      imageUrl: details.strDrinkThumb,
      alcoholicStatus: 'Alcoholic',
      category: 'Ordinary Drink',
      glass: 'Cocktail glass',
      ingredients: [{ name: 'Tequila', measure: '1 oz' }],
      instructions: 'Zutaten vermengen und schütteln.',
    })
  })

  it('[M01] opens from an alcoholic drink card', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')

    expect(
      within(dialog).getByText('Zutaten vermengen und schütteln.'),
    ).toBeInTheDocument()
  })

  it('[M02] opens from an alcohol-free drink card', async () => {
    const afterglowDetails = createDrink('12560', 'Afterglow', {
      strAlcoholic: 'Non alcoholic',
      strIngredient1: 'Orange juice',
      strMeasure1: '2 oz',
    })
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      searchResults: { Afterglow: [afterglowDetails] },
      lookupResults: { '12560': afterglowDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await submitSearch(user, 'Afterglow')
    await screen.findByRole('region', { name: 'Suchergebnisse' })
    const dialog = await openRecipeModal(user, 'Afterglow')

    expect(within(dialog).getByText('Alkoholfrei')).toBeInTheDocument()
  })

  it('[M04] pairs each ingredient with its corresponding API measure', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')

    expect(
      within(dialog).getByText(/Tequila/).closest('li'),
    ).toHaveTextContent('1 oz')
    expect(
      within(dialog).getByText(/Triple sec/).closest('li'),
    ).toHaveTextContent('1/2 oz')
  })

  it('[M05] prefers German instructions and falls back to the original API instructions', async () => {
    const fallbackDetails = createDrink('11007', 'Margarita', {
      strInstructions: 'Combine ingredients and shake.',
    })
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': fallbackDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')

    expect(
      within(dialog).getByText('Combine ingredients and shake.'),
    ).toBeInTheDocument()
  })

  it('[M06] omits unavailable description, garnish, and recipe fields', async () => {
    const sparseDetails = createDrink('11007', 'Margarita')
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': sparseDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')

    expect(within(dialog).queryByText(/garnitur|beschreibung/i))
      .not.toBeInTheDocument()
    expect(within(dialog).queryByText(/undefined|null/i))
      .not.toBeInTheDocument()
  })

  it('[M07] displays the API category only when present', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')
    expect(within(dialog).getByText('Ordinary Drink')).toBeInTheDocument()
  })

  it('[M08] does not invent a category when the API field is missing', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': createDrink('11007', 'Margarita') },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')

    expect(within(dialog).queryByText('Cocktail')).not.toBeInTheDocument()
    expect(
      within(dialog).queryByText('Ordinary Drink'),
    ).not.toBeInTheDocument()
  })

  it('[M09] shows a loading state while recipe details are pending', async () => {
    const deferred = createDeferred()
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupHandler: () => deferred.promise,
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')
    expect(within(dialog).getByRole('status')).toBeInTheDocument()

    await act(async () => {
      deferred.resolve(createApiResponse([margaritaDetails]))
      await deferred.promise
    })
  })

  it('[M10] shows an error and retries the failed details request', async () => {
    let requestCount = 0
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupHandler: () => {
        requestCount += 1
        return requestCount === 1
          ? Promise.reject(new Error('Controlled API failure'))
          : Promise.resolve(createApiResponse([margaritaDetails]))
      },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')
    expect(await within(dialog).findByRole('alert')).toBeInTheDocument()
    await user.click(
      within(dialog).getByRole('button', { name: /erneut versuchen|retry/i }),
    )

    expect(
      await within(dialog).findByText('Zutaten vermengen und schütteln.'),
    ).toBeInTheDocument()
    expect(requestCount).toBe(2)
  })

  it('[M11] shows an empty state when the requested recipe has no details', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': null },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')

    expect(within(dialog).getByRole('status')).toHaveTextContent(
      /keine rezeptdetails|keine details/i,
    )
  })

  it('[M12] closes on Escape and with the close button', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    let dialog = await openRecipeModal(user, 'Margarita')
    await user.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    )

    await openRecipeModal(user, 'Margarita')
    dialog = screen.getByRole('dialog', { name: /margarita/i })
    await user.click(
      within(dialog).getByRole('button', { name: /schließen/i }),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('[M13] moves focus into the modal, traps it, and returns it to the card action', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const card = getDrinkCard('Margarita')
    const trigger = card.getByRole('button', { name: /rezept|details/i })
    await user.click(trigger)
    const dialog = await screen.findByRole('dialog', { name: /margarita/i })

    expect(dialog).toContainElement(document.activeElement)
    await user.tab()
    expect(dialog).toContainElement(document.activeElement)
    await user.click(
      within(dialog).getByRole('button', { name: /schließen/i }),
    )
    expect(trigger).toHaveFocus()
  })

  it('[M14] locks background scrolling and restores the previous overflow value', async () => {
    document.body.style.overflow = 'scroll'
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const dialog = await openRecipeModal(user, 'Margarita')
    expect(document.body.style.overflow).toBe('hidden')
    await user.click(
      within(dialog).getByRole('button', { name: /schließen/i }),
    )
    expect(document.body.style.overflow).toBe('scroll')
  })

  it('[M15] keeps modal favorites synchronized with the card and saved view', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const card = getDrinkCard('Margarita')
    await openRecipeModal(user, 'Margarita')
    let dialog = screen.getByRole('dialog', { name: /margarita/i })
    const modalFavorite = within(dialog).getByRole('button', {
      name: /favorit/i,
    })
    await user.click(modalFavorite)
    expect(modalFavorite).toHaveAttribute('aria-pressed', 'true')

    await user.click(
      within(dialog).getByRole('button', { name: /schließen/i }),
    )
    expect(
      card.getByRole('button', { name: /favorit/i }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('[M16] aborts a closed request and ignores its late response after another drink opens', async () => {
    const requests = []
    const detailsA = createDrink('11007', 'Margarita', {
      strAlcoholic: 'Alcoholic',
      strInstructions: 'STALE_RECIPE_A',
    })
    const detailsB = createDrink('11006', 'Daiquiri', {
      strAlcoholic: 'Alcoholic',
      strInstructions: 'FRESH_RECIPE_B',
    })
    setupRecipeHomepage({
      cocktails: [],
      nonAlcoholicDrinks: [],
      searchResults: { 'Margarita Daiquiri': [detailsA, detailsB] },
      lookupHandler: (url, options) => {
        const deferred = createDeferred()
        requests.push({ url, signal: options.signal, ...deferred })
        return deferred.promise
      },
    })
    const user = userEvent.setup()
    render(<App />)

    await submitSearch(user, 'Margarita Daiquiri')
    await screen.findByRole('region', { name: 'Suchergebnisse' })
    await screen.findByRole('heading', { level: 3, name: 'Margarita' })
    await openRecipeModal(user, 'Margarita')
    await waitFor(() => expect(requests).toHaveLength(1))
    const requestA = requests[0]
    expect(requestA.url.searchParams.get('i')).toBe('11007')
    expect(requestA.signal).toBeDefined()

    const dialogA = screen.getByRole('dialog', { name: /margarita/i })
    await user.click(
      within(dialogA).getByRole('button', { name: /schließen/i }),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(requestA.signal.aborted).toBe(true)

    await openRecipeModal(user, 'Daiquiri')
    await waitFor(() => expect(requests).toHaveLength(2))
    const requestB = requests[1]
    expect(requestB.url.searchParams.get('i')).toBe('11006')
    expect(requestB.signal.aborted).toBe(false)

    await resolveRequest(requestB, [detailsB])
    let dialogB = screen.getByRole('dialog', { name: /daiquiri/i })
    expect(
      await within(dialogB).findByText('FRESH_RECIPE_B'),
    ).toBeInTheDocument()

    await resolveRequest(requestA, [detailsA])
    dialogB = screen.getByRole('dialog', { name: /daiquiri/i })
    expect(within(dialogB).getByText('FRESH_RECIPE_B')).toBeInTheDocument()
    expect(within(dialogB).queryByText('STALE_RECIPE_A'))
      .not.toBeInTheDocument()

    await user.click(
      within(dialogB).getByRole('button', { name: /schließen/i }),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByText('STALE_RECIPE_A')).not.toBeInTheDocument()
  })

  it('[F01] transitions from favorites to one recipe modal and restores focus', async () => {
    setupRecipeHomepage({
      cocktails: [
        createDrink('11000', 'Mojito'),
        createDrink('11007', 'Margarita'),
      ],
      lookupResults: { '11007': margaritaDetails },
    })
    const user = userEvent.setup()
    render(<App />)

    await showSearchCard(user, 'Margarita')
    const favoritesTrigger = within(
      screen.getByRole('navigation', { name: 'Hauptnavigation' }),
    ).getByRole('button', { name: 'Favoriten', exact: true })
    await user.click(
      getDrinkCard('Margarita').getByRole('button', { name: /favorit/i }),
    )
    await user.click(favoritesTrigger)
    const favoritesView = await screen.findByRole('dialog', {
      name: /favoriten/i,
    })
    await user.click(
      within(favoritesView).getByRole('button', { name: /margarita/i }),
    )

    const recipeDialog = await screen.findByRole('dialog', {
      name: /margarita/i,
    })
    expect(screen.queryByRole('dialog', { name: /favoriten/i }))
      .not.toBeInTheDocument()
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
    expect(recipeDialog).toContainElement(document.activeElement)
    await user.click(
      within(recipeDialog).getByRole('button', { name: /schließen/i }),
    )
    expect(favoritesTrigger).toHaveFocus()
    expect(screen.queryAllByRole('dialog')).toHaveLength(0)
    expect(screen.getByRole('link', { name: 'Magische Anlässe' })).toBeVisible()
    expect(document.getElementById('occasions')).toBeNull()
  })
})

describe('test isolation', () => {
  it('[R05] starts each test with an independent LocalStorage favorites state', () => {
    expect(window.localStorage.length).toBe(0)
  })
})
