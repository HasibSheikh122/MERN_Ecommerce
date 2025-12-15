import React, { useEffect, useState } from 'react';
import { FaEye, FaRegHeart } from "react-icons/fa";
import { RiShoppingCartLine } from "react-icons/ri";
import Rating from '../Rating';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { add_to_card,add_to_wishlist,messageClear } from '../../store/reducers/cardReducer';
import toast from 'react-hot-toast';

const FeatureProducts = ({styles,products}) => {

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [quantity, setQuantity] = useState(1)
  const {userInfo } = useSelector(state => state.auth)
  const {errorMessage,successMessage } = useSelector(state => state.card)
  const {product,relatedProducts,moreProducts} = useSelector(state => state.home)

  const add_card = (id) => {
    if (userInfo) {
       dispatch(add_to_card({
        userId: userInfo.id,
        quantity : 1,
        productId : id
       }))
    } else {
        navigate('/login')
    }
}

useEffect(() => { 
    if (successMessage) {
        toast.success(successMessage)
        dispatch(messageClear())  
    } 
    if (errorMessage) {
        toast.error(errorMessage)
        dispatch(messageClear())  
    } 
    
},[successMessage,errorMessage])
  

  const add_wishlist = (pro) => {
    dispatch(add_to_wishlist({
        userId: userInfo.id,
        productId: pro._id,
        name: pro.name,
        price: pro.price,
        image: pro.images[0],
        discount: pro.discount,
        rating: pro.rating,
        slug: pro.slug
    }))
}

  const orderNow = () => {
    let price = 0;
    if (product.discount !== 0) {
        price = product.price - Math.floor((product.price * product.discount) / 100)
    } else {
        price = product.price
    }

    const obj = [
        {
            sellerId: product.sellerId,
            shopName: product.shopName,
            price :  quantity * (price - Math.floor((price * 5) / 100)),
            products : [
                {
                    quantity,
                    productInfo: product
                }
            ]
        }
    ]
    
    navigate('/shipping',{
        state: {
            products : obj,
            price: price * quantity,
            shipping_fee : 50,
            items: 1
        }
    }) 
}

    return (
        <div className='container px-2 lg:px-6'>
        <div className={`w-full grid ${styles === 'grid' ? 'grid-cols-5 md-lg:grid-cols-2 md:grid-cols-2' : 'grid-cols-1 md-lg:grid-cols-2 md:grid-cols-2'} gap-3 `}>
            {
                products.map((p, i)=> <div key={i} className={`flex transition-all shadow-sm shadow-lime-900 duration-1000 hover:shadow-md hover:-translate-y-3 ${styles === 'grid' ? 'flex-col justify-start items-start' : 'justify-start items-center md-lg:flex-col md-lg:justify-start md-lg:items-start'} w-full gap-4 bg-white p-1 rounded-md`}>

        <div className={styles === 'grid' ? 'w-full relative group h-[210px] md:h-[270px] xs:h-[170px] overflow-hidden' : 'md-lg:w-full relative group h-[210px] md:h-[270px] overflow-hidden'}>
            <Link to={`/product/details/${p.slug}`}>
            
            <img className='h-[240px] rounded-md md:h-[270px] xs:h-[170px] w-full object-cover' src={ p?.images[0] } alt="" />
            </Link>
          <ul className='flex transition-all duration-700 -bottom-10 justify-center items-center gap-2 absolute w-full group-hover:bottom-3'>
            <li onClick={() => add_wishlist(p)} className='w-[38px] h-[38px] cursor-pointer bg-white flex justify-center items-center rounded-full hover:bg-[#059473] hover:text-white hover:rotate-[720deg] transition-all'>
            <FaRegHeart />
            </li>
            <Link to={`/product/details/${p.slug}`} className='w-[38px] h-[38px] cursor-pointer bg-white flex justify-center items-center rounded-full hover:bg-[#059473] hover:text-white hover:rotate-[720deg] transition-all'>
            <FaEye />
            </Link>
            <li onClick={() => add_card(p._id)} className='w-[38px] h-[38px] cursor-pointer bg-white flex justify-center items-center rounded-full hover:bg-[#059473] hover:text-white hover:rotate-[720deg] transition-all'>
            <RiShoppingCartLine />
            </li>
        </ul>  
     </div>

     <div className='flex justify-start items-start flex-col gap-1 w-full'>
    <h2 className='font-bold'>{ p?.name }</h2>
    <div className='flex justify-start items-center gap-3'>
        <span className='text-md font-semibold'>${ p.price }</span>
        <div className='flex'>
            <Rating ratings={p.rating} />
        </div>
    </div>

    <div className='w-full flex bg-purple-800 cursor-pointer text-white p-3 rounded-md border-2 border-[#0a8a12] transition duration-300 hover:bg-orange-600 hover:border-[#1dd626] hover:shadow-lg'>
    <div onClick={() => add_card(p._id)} className='flex-3 basis-3/4 text-center bg-white text-purple-800 p-2 rounded-md font-bold text-sm md:text-base lg:text-lg'>
        Add To Cart
    </div>
    <div onClick={() => add_wishlist(p)} className='flex-1 basis-1/4 flex justify-center items-center bg-[#0a8a12] text-white p-2 rounded-md font-bold text-sm md:text-base lg:text-lg ml-2'>
        <FaRegHeart />
    </div>
</div>

    <div onClick={orderNow} className='w-full flex justify-center items-center bg-purple-800 text-white p-3 rounded-md border-2 border-[#0a8a12] transition duration-300 hover:bg-[#0a8a12] hover:border-[#1dd626] hover:shadow-lg'>
        <h2 className='font-bold text-sm md:text-base lg:text-lg'>
            Order Now
        </h2>
    </div>
</div>



                </div>
                
                )
            }
             
        </div>
        </div>
    );
};

export default FeatureProducts;