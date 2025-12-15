import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Banner from '../components/Banner';
import Categorys from '../components/Categorys';
import FeatureProducts from '../components/products/FeatureProducts';
import Products from '../components/products/Products';
import Footer from '../components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { get_products } from '../store/reducers/homeReducer';
import { BsFillGridFill } from 'react-icons/bs';
import { FaThList } from 'react-icons/fa';
import Pagination from '../components/Pagination';
import { query_products } from '../store/reducers/homeReducer';

const Home = () => {

    const dispatch = useDispatch()
    const {categorys,priceRange,products,latest_product,topRated_product,discount_product,parPage, totalProduct} = useSelector(state => state.home)
    const [styles, setStyles] = useState('grid')
    const [sortPrice, setSortPrice] = useState('')
    const [pageNumber, setPageNumber] = useState(1)
    const [state, setState] = useState({values: [priceRange.low, priceRange.high]})
    const [category, setCategory] = useState('')
    const [rating, setRating] = useState('')

    

    useEffect(() => { 
        setState({
            values: [priceRange.low, priceRange.high]
        })
    },[priceRange])
    
    
    useEffect(() => {
        dispatch(get_products())
    },[])
    useEffect(() => { 
        dispatch(
            query_products({
                low: state.values[0],
                high: state.values[1],
                category,
                rating,
                sortPrice,
                pageNumber
            })
         )
    },[state.values[0],state.values[1],category,rating,sortPrice,pageNumber])

    return (
        <div className='w-full'>
            <Header  />
            <Banner/>
            <Categorys />
            <div className='py-[45px] container'>
                {/* Work This */}
                <div className=' md-lg:w-8/12 md:w-full'>
            <div className='pl-12 md:pl-0'>
                <div className='py-4 bg-white mb-10 px-3 rounded-md flex justify-between items-start border'>
                    <h2 className='text-lg font-medium text-slate-600'>({totalProduct}) Products </h2>
        <div className='flex justify-center items-center gap-3'>
            <select onChange={(e)=>setSortPrice(e.target.value)} className='p-1 border outline-0 text-slate-600 font-semibold' name="" id="">
                <option value="">Sort By</option>
                <option value="low-to-high">Low to High Price</option>
                <option value="high-to-low">High to Low Price </option>
            </select>
        <div className='flex justify-center items-start gap-4 md-lg:hidden'>
            <div onClick={()=> setStyles('grid')} className={`p-2 ${styles === 'grid' && 'bg-slate-300'} text-slate-600 hover:bg-slate-300 cursor-pointer rounded-sm `} >
                  <BsFillGridFill/>  
            </div>
            <div onClick={()=> setStyles('list')} className={`p-2 ${styles === 'list' && 'bg-slate-300'} text-slate-600 hover:bg-slate-300 cursor-pointer rounded-sm `} >
                  <FaThList/>  
            </div> 
        </div> 
        </div> 
         </div> 

         <div className='pb-8'>
                  <FeatureProducts products={products} styles={styles} />  
         </div>

         <div>
           {
             totalProduct > parPage &&  <Pagination pageNumber={pageNumber} setPageNumber={setPageNumber} totalItem={totalProduct} parPage={parPage} showItem={Math.floor(totalProduct / parPage )} />
           }
         </div>





            </div> 
                </div>  

                {/* Work End  */}




            {/* <FeatureProducts products={products} /> */}


            </div>
           
            <div className='py-10'>
                <div className='w-[85%] flex flex-wrap mx-auto'>
                    <div className='grid w-full grid-cols-3 md-lg:grid-cols-2 md:grid-cols-1 gap-7'>
            <div className='overflow-hidden'>
                <Products title='Latest Product' products={latest_product} />
            </div>
            
            <div className='overflow-hidden'>
                <Products title='Top Rated Product' products={topRated_product}/>
            </div>

            <div className='overflow-hidden'>
                <Products title='Discount Product' products={discount_product}/>
            </div>

                    </div> 
                </div> 
            </div>
            <Footer/>


        </div>
    );
};

export default Home;