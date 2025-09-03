// Write your code here
import './index.css'

const DenominationItem = props => {
  const {denominationDetails, onWithdraw} = props
  const {value} = denominationDetails
  const handleClick = () => {
    onWithdraw(value)
  }
  return (
    <li className="denomination-item">
      <button className="denomination-btn" onClick={handleClick}>
        {value}
      </button>
    </li>
  )
}
export default DenominationItem
