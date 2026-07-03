import { useMemo, useState } from 'react'
import { apiRequest } from '../lib/api'

function getPriceAmount(price) {
  return Number(String(price).replace(/[^0-9.]/g, '')) || 0
}

function MenuOrderCard({ menu, source }) {
  const [selectedItem, setSelectedItem] = useState(menu[0]?.name || '')
  const [quantity, setQuantity] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('UPI')
  const [orderStatus, setOrderStatus] = useState('idle')
  const [orderFeedback, setOrderFeedback] = useState('')
  const [orderId, setOrderId] = useState('')

  const currentItem = useMemo(
    () => menu.find((item) => item.name === selectedItem) || menu[0],
    [menu, selectedItem],
  )

  const total = currentItem ? getPriceAmount(currentItem.price) * quantity : 0
  const currency = currentItem?.price?.replace(/[0-9.\s]/g, '') || '$'

  async function handlePayAndOrder() {
    if (!currentItem) {
      return
    }

    setOrderStatus('loading')
    setOrderFeedback('')

    try {
      const result = await apiRequest('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          itemName: currentItem.name,
          itemTag: currentItem.tag,
          itemPrice: currentItem.price,
          quantity,
          paymentMethod,
        }),
      })

      setOrderId(result.data?._id || `BURGER-${Date.now()}`)
      setOrderStatus('paid')
      setOrderFeedback(result.message || 'Order placed')
    } catch (error) {
      setOrderStatus('error')
      setOrderFeedback(error.message)
    }
  }

  function handleNewOrder() {
    setQuantity(1)
    setPaymentMethod('UPI')
    setOrderStatus('idle')
    setOrderFeedback('')
    setOrderId('')
  }

  return (
    <div className="contact-card order-card">
      <p className="api-status">Data source: {source}</p>

      <div className="order-menu-list">
        {menu.map((item) => (
          <button
            className={selectedItem === item.name ? 'menu-row selected' : 'menu-row'}
            key={item.name}
            onClick={() => {
              setSelectedItem(item.name)
              setOrderStatus('idle')
            }}
            type="button"
          >
            <span>{item.tag}</span>
            <strong>{item.name}</strong>
            <em>{item.price}</em>
          </button>
        ))}
      </div>

      <div className="checkout-panel">
        <div className="checkout-summary">
          <span>Selected food</span>
          <strong>{currentItem?.name}</strong>
          <p>Total: {currency}{total}</p>
        </div>

        <div className="quantity-control" aria-label="Quantity">
          <button
            aria-label="Decrease quantity"
            disabled={quantity === 1}
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            type="button"
          >
            -
          </button>
          <span>{quantity}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQuantity((value) => value + 1)}
            type="button"
          >
            +
          </button>
        </div>

        <div className="payment-methods" aria-label="Payment method">
          {['UPI', 'Card', 'Cash'].map((method) => (
            <button
              className={paymentMethod === method ? 'selected' : ''}
              key={method}
              onClick={() => {
                setPaymentMethod(method)
                setOrderStatus('idle')
              }}
              type="button"
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      {orderStatus === 'paid' ? (
        <div className="order-success" role="status">
          <strong>{orderFeedback}</strong>
          <p>{currentItem?.name} x {quantity} paid by {paymentMethod}. Order ID {orderId}.</p>
          <button className="ghost-button" onClick={handleNewOrder} type="button">New order</button>
        </div>
      ) : (
        <>
          {orderStatus === 'error' && (
            <p className="form-error" role="status">{orderFeedback}</p>
          )}
          <div className="contact-actions">
            <button
              className="primary-button"
              disabled={orderStatus === 'loading'}
              onClick={handlePayAndOrder}
              type="button"
            >
              {orderStatus === 'loading' ? 'Placing order...' : 'Pay & place order'}
            </button>
            <a className="ghost-button" href="tel:+919999999999">Call to order</a>
          </div>
        </>
      )}
    </div>
  )
}

export default MenuOrderCard
