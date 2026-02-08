const express = require("express");
const mercadopago = require("mercadopago");
const router = express.Router();

mercadopago.configure({
  access_token: process.env.MP_TOKEN
});

router.post("/create", async (req,res)=>{
  const preference = {
    items: req.body.items,
    back_urls: {
      success: "https://tusitio.com/success",
      failure: "https://tusitio.com/error"
    },
    auto_return: "approved"
  };

  const response = await mercadopago.preferences.create(preference);
  res.json({ init_point: response.body.init_point });
});

module.exports = router;
