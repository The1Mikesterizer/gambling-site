const Game = require('../models/Game');

exports.setWinRatio = async (req, res) => {
  const { gameId, winRatio } = req.body;
  try {
    const game = await Game.findById(gameId);
    if (game) {
      game.winRatio = winRatio;
      await game.save();
      res.status(200).send('Win ratio updated');
    } else {
      res.status(404).send('Game not found');
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};
