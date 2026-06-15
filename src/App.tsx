import './App.scss';
import CreditPage from './components/credit-tracker/CreditPage';

function App() {

  return (
    <div className="main-container">
      <div className="main-content">
        <CreditPage></CreditPage>
      </div>
      <div className="main-footer">footer</div>
    </div>
  )
}

export default App
