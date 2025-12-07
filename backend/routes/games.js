const express = require('express');
const gameController = require('../controllers/gameController');
const stripe = require('stripe')('your_stripe_secret_key');

const router = express.Router();

router.post('/place-bet', async (req, res) => {
  const { gameId, bet } = req.body;
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Bet',
          },
          unit_amount: bet * 100,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `http://localhost:3000/game/${gameId}?status=success`,
    cancel_url: `http://localhost:3000/game/${gameId}?status=cancel`,
  });

  res.json({ id: session.id });
});

module.exports = router;
