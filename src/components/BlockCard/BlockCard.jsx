import Icon from '../Icon/Icon'
import './BlockCard.scss'

function BlockCard({ title, icon = 'person' }) {
  return (
    <div className="block-card">
      <Icon name={icon} size="lg" className="block-card__icon" />
      <span className="block-card__title">{title}</span>
    </div>
  )
}

export default BlockCard
