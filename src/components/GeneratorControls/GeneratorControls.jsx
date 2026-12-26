import IconButton from '../IconButton/IconButton'
import './GeneratorControls.scss'

function GeneratorControls({ onNext, onExit, nextLabel = 'Обновить', exitLabel = 'Выйти' }) {
  return (
    <div className="generator-controls">
      <IconButton icon="shuffle" variant="accent" ariaLabel={nextLabel} onClick={onNext} />
      <IconButton icon="close" variant="muted" ariaLabel={exitLabel} onClick={onExit} />
    </div>
  )
}

export default GeneratorControls
