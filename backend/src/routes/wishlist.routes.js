import express from 'express'
import { authenticateUser } from '../middleware/auth.middleware.js';
import { addWishList, deleteWishList, getWishList } from '../controllers/wishlist.controller.js';


const wishlistRouter = express.Router();


wishlistRouter.post("/add/:productId",authenticateUser,addWishList)
wishlistRouter.get("/",authenticateUser,getWishList)
wishlistRouter.delete("/:productId",authenticateUser,deleteWishList)

export default wishlistRouter;