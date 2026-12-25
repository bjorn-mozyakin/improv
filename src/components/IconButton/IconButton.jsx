import Icon from '../Icon/Icon'
import './IconButton.scss'

function IconButton({ icon, onClick, ariaLabel, variant = 'default' }) {
  return (
    <button
      type="button"
      className={`icon-button icon-button--${variant}`}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      <Icon name={icon} className="icon-button__icon" />
    </button>
  )
}

export default IconButton
