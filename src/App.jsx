import { useState } from 'react'
import OrderForm from './components/OrderForm';
import Home from './components/Home';
import Success from './components/Success'


function App() {
  const [page, setPage] = useState('Home');
  const [orderSummary, setOrderSummary] = useState({
    name: "",
    pizzaSize: "",
    dough: "",
    materials: [],
    counter: 1,
    orderNote: "",
    selectionsPrice: 0,
    price: 0,
  });
  const changePage = (pageName) => {
    setPage(pageName)
  }
  const handleOrderSummary = (summary) => {
    setOrderSummary({ ...summary });
  }

  return (
    <div className="App">
      {page === 'Home' && (
        <Home onStartOrder={() => changePage('OrderForm')} />
      )}

      {page === 'OrderForm' && (
        <OrderForm
          handleOrderSummary={handleOrderSummary}
          onSuccess={() => changePage('Success')}
          onCancel={() => changePage('Home')}
        />
      )}

      {page === 'Success' && (
        <Success
          orderSummary={orderSummary}
          onStartOrder={() => changePage('Home')}
        />
      )}
    </div>
  )
}

export default App
