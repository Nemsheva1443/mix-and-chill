import { useState } from 'react'

const cocktailImages = {
  '11000': '11000-mojito.webp',
  '11001': '11001-old-fashioned.webp',
  '11003': '11003-negroni.webp',
  '11004': '11004-whiskey-sour.webp',
  '11005': '11005-dry-martini.webp',
  '11006': '11006-daiquiri.webp',
  '11007': '11007-margarita.webp',
  '11008': '11008-manhattan.webp',
  '11009': '11009-moscow-mule.webp',
  '11102': '11102-black-russian.webp',
  '11113': '11113-bloody-mary.webp',
  '11117': '11117-blue-lagoon.webp',
  '11202': '11202-caipirinha.webp',
  '11227': '11227-champagne-cocktail.webp',
  '11403': '11403-gin-and-tonic.webp',
  '11410': '11410-gin-fizz.webp',
  '11690': '11690-mai-tai.webp',
  '11728': '11728-martini.webp',
  '12162': '12162-screwdriver.webp',
  '12402': '12402-tom-collins.webp',
  '12560': '12560-afterglow.webp',
  '12562': '12562-alice-cocktail.webp',
  '12564': '12564-apple-karate.webp',
  '12572': '12572-bora-bora.webp',
  '12618': '12618-orangeade.webp',
  '12630': '12630-rail-splitter.webp',
  '12656': '12656-banana-strawberry-shake.webp',
  '12670': '12670-fruit-cooler.webp',
  '12688': '12688-just-a-moonmint.webp',
  '12702': '12702-lemouroudji.webp',
  '12704': '12704-limeade.webp',
  '12710': '12710-apple-berry-smoothie.webp',
  '12712': '12712-grape-lemon-pineapple-smoothie.webp',
  '12718': '12718-pineapple-gingerale-smoothie.webp',
  '12722': '12722-strawberry-shivers.webp',
  '12754': '12754-sex-on-the-beach.webp',
  '12862': '12862-aloha-fruit-punch.webp',
  '12890': '12890-cranberry-punch.webp',
  '12910': '12910-egg-nog-4.webp',
  '12954': '12954-holloween-punch.webp',
  '12988': '12988-mulled-wine.webp',
  '13020': '13020-sangria.webp',
  '13032': '13032-spiced-peach-punch.webp',
  '13036': '13036-strawberry-lemonade.webp',
  '13377': '13377-sea-breeze.webp',
  '13621': '13621-tequila-sunrise.webp',
  '13731': '13731-amaretto-sour.webp',
  '13837': '13837-kir-royale.webp',
  '13971': '13971-irish-coffee.webp',
  '14195': '14195-snowball.webp',
  '15106': '15106-apello.webp',
  '17176': '17176-ipamena.webp',
  '17180': '17180-aviation.webp',
  '17186': '17186-clover-club.webp',
  '17195': '17195-bellini.webp',
  '17196': '17196-cosmopolitan.webp',
  '17197': '17197-french-75.webp',
  '17205': '17205-mimosa.webp',
  '17207': '17207-pina-colada.webp',
  '17210': '17210-bramble.webp',
  '17211': '17211-dark-and-stormy.webp',
  '17213': '17213-french-martini.webp',
  '17217': '17217-vampiro.webp',
  '17241': '17241-zombie.webp',
  '178325': '178325-aperol-spritz.webp',
  '178345': '178345-hot-toddy.webp',
  '178367': '178367-ramos-gin-fizz.webp',
}

export default function CocktailImage({ drink, fallback, ...imageProps }) {
  const filename = Object.hasOwn(cocktailImages, drink?.id) ? cocktailImages[drink.id] : null
  const localUrl = filename ? `/images/elixirs/${filename}` : null
  const apiUrl = drink?.imageUrl

  return (
    <CocktailImageSource
      key={JSON.stringify([drink?.id, localUrl, apiUrl])}
      localUrl={localUrl}
      apiUrl={apiUrl}
      fallback={fallback}
      imageProps={imageProps}
    />
  )
}

function CocktailImageSource({ localUrl, apiUrl, fallback, imageProps }) {
  const [failedUrl, setFailedUrl] = useState(null)
  let src = localUrl || apiUrl
  if (failedUrl) {
    src = failedUrl === localUrl && apiUrl !== localUrl ? apiUrl : null
  }

  if (!src) {
    return fallback
  }

  return (
    <img
      {...imageProps}
      key={src}
      src={src}
      data-custom-cocktail-image={src === localUrl ? '' : undefined}
      onError={() => setFailedUrl(src)}
    />
  )
}
