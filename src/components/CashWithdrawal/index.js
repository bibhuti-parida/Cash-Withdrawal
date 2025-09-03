// Write your code here
import {Component} from 'react'
import './index.css'
import DenominationItem from '../DenominationItem'

class CashWithdrawal extends Component {
  state = {
    balance: 2000,
  }

  onWithdraw = value => {
    this.setState(prevState => {
      if (prevState.balance >= value) {
        return {balance: prevState.balance - value}
      }
      return null
    })
  }

  render() {
    const {balance} = this.state
    const {denominationsList} = this.props
    return (
      <div className="app-container">
        <div className="withdraw-card">
          <div className="user-details">
            <div className="profile-icon">B</div>
            <h1>Bibhuti Parida</h1>
          </div>
          <div className="balance-section">
            <p className="balance-label">Your Balance</p>
            <p className="balance-amount">{balance}</p>
            <p className="balance-text">In Rupees</p>
          </div>
          <div className="withdraw-section">
            <p className="withdraw-paragraph">Withdraw</p>
            <p className="choose-label">CHOOSE SUM (IN RUPEES)</p>
            <ul className="denoinations-list">
              {denominationsList.map(each => (
                <DenominationItem
                  key={each.id}
                  denominationDetails={each}
                  onWithdraw={this.onWithdraw}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}
export default CashWithdrawal
