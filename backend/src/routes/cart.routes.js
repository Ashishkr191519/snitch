import express from 'express'
import { authenticateUser } from '../middleware/auth.middleware.js';
import { addToCartValidator } from '../validator/cart.validator.js';
import { addToCart } from '../controllers/cart.controller.js';


const cartRouter = express.Router();


cartRouter.post("/add/:productId/:variantId",authenticateUser,addToCartValidator,addToCart)


export default cartRouter;