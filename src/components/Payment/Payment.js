import React, { useEffect } from 'react';

const Payment = ({ amount, user }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handlePayment = async () => {
    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: amount * 100 }), // Convert to paise
      });

      const data = await res.json();

      const options = {
        key: 'YOUR_RAZORPAY_KEY_ID', // Replace with your Razorpay key ID
        amount: data.amount,
        currency: 'INR',
        name: 'Your Company Name',
        description: 'Order Payment',
        order_id: data.id,
        handler: function (response) {
          alert(`Payment Successful! ID: ${response.razorpay_payment_id}`);
          // Optionally: send response.razorpay_payment_id to backend for verification
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: '#0e7490',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error('Payment initiation failed:', err);
      alert('Something went wrong while processing the payment.');
    }
  };

  return (
    <div>
      <h2>Complete Payment</h2>
      <button onClick={handlePayment}>Pay ₹{amount}</button>
    </div>
  );
};

export default Payment;
