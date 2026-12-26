import Button from '../Button/Button'
import './ModeToggle.scss'

function ModeToggle({ options, value, onChange }) {
  return (
    <div className="mode-toggle">
      {options.map((option) => (
        <Button
          key={option.value}
          variant={option.value === value ? 'primary' : 'secondary'}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}

export default ModeToggle
