const router = require("express").Router();
const {
  createCart,
  updateCart,
  getCart,
  deleteCart,
} = require("../controllers/cartController");

router.post("/", createCart);
router.put("/:id", updateCart);
router.get("/:id", getCart);
router.delete("/:id", deleteCart);

module.exports = router;
