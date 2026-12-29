import './OrangerieScene.css'
import './AntiquePlaque.css'

const imageWidth = 1671
const imageHeight = 941

// Coordinates are measured on the uncropped WebP. Plaques are relative to each hotspot.
const artefacts = {
  'morgentau-elixir': {
    bounds: [74, 506, 311, 245],
    plaque: [94, 620, 160, 46],
    contour: '3% 0, 46% 0, 59% 17%, 68% 52%, 92% 61%, 100% 83%, 97% 94%, 21% 100%, 0 96%, 3% 48%',
  },
  beerentraum: {
    bounds: [342, 487, 337, 355],
    plaque: [442, 566, 150, 51],
    contour: '0 20%, 21% 9%, 71% 0, 93% 0, 100% 7%, 98% 17%, 82% 32%, 74% 48%, 65% 64%, 51% 79%, 33% 100%, 26% 98%, 26% 89%, 35% 93%, 32% 74%, 31% 57%, 18% 40%, 16% 26%, 1% 25%',
  },
  mondscheingarten: {
    bounds: [686, 340, 250, 413],
    plaque: [728, 683, 181, 50],
    contour: '12% 0, 40% 4%, 65% 4%, 86% 0, 88% 7%, 82% 13%, 84% 26%, 95% 42%, 100% 63%, 92% 78%, 87% 82%, 95% 91%, 95% 99%, 8% 100%, 8% 90%, 15% 82%, 3% 73%, 0 54%, 4% 37%, 18% 25%, 18% 13%',
  },
  'goldene-wuerze': {
    bounds: [968, 444, 275, 307],
    plaque: [1030, 615, 163, 47],
    contour: '0 35%, 8% 32%, 9% 21%, 27% 19%, 32% 8%, 54% 17%, 63% 28%, 77% 0, 91% 1%, 98% 6%, 88% 25%, 86% 32%, 100% 35%, 95% 46%, 88% 73%, 76% 88%, 78% 96%, 70% 100%, 24% 100%, 17% 96%, 19% 87%, 7% 72%, 2% 55%',
  },
  'bitter-suesse-versuchung': {
    bounds: [1254, 469, 396, 282],
    plaque: [1379, 548, 162, 63],
    contour: '0 84%, 7% 47%, 10% 18%, 36% 16%, 40% 6%, 50% 1%, 59% 1%, 67% 7%, 70% 16%, 91% 15%, 97% 21%, 100% 77%, 98% 94%, 92% 100%, 3% 99%',
  },
}

function percentage(value, total) {
  return `${value / total * 100}%`
}

function artefactStyle({ bounds: [x, y, width, height], plaque, contour }) {
  return {
    left: percentage(x, imageWidth),
    top: percentage(y, imageHeight),
    width: percentage(width, imageWidth),
    height: percentage(height, imageHeight),
    '--artefact-contour': `polygon(${contour})`,
    '--plaque-left': percentage(plaque[0] - x, width),
    '--plaque-top': percentage(plaque[1] - y, height),
    '--plaque-width': percentage(plaque[2], width),
    '--plaque-height': percentage(plaque[3], height),
  }
}

export default function OrangerieScene({ themes, selectedThemeId, onSelectTheme, navigation, backButton }) {
  return (
    <section className="orangerie" id="non-alcoholic" aria-labelledby="orangerie-title">
      <h1 className="orangerie-visually-hidden" id="orangerie-title">Magie ohne Promille</h1>
      <div className="orangerie__composition">
        <div className="orangerie__navigation">{navigation}</div>
        <div className="orangerie__back">{backButton}</div>
        <div className="orangerie__artwork">
          <img
            src="/images/botanical/orangerie.webp"
            alt=""
            width={imageWidth}
            height={imageHeight}
            fetchPriority="high"
          />
          <div className="orangerie__selection" role="group" aria-label="Geschmacksrichtungen">
            {themes.map(({ id, name }) => (
              <button
                key={id}
                className="orangerie__artefact"
                style={artefactStyle(artefacts[id])}
                type="button"
                aria-pressed={selectedThemeId === id}
                onClick={() => onSelectTheme(id)}
              >
                <span className="orangerie__plaque">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
