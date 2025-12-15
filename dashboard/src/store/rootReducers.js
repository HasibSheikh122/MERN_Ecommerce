import { combineReducers } from 'redux';
import authReducer from './reducers/authReducer';
import categoryReducer from "./reducers/categoryReducer";
import productReducer from './reducers/productReducer';
import sellerReducer from './reducers/sellerReducer';
import chatReducer from "./reducers/chatReducer";
import OrderReducer from "./reducers/OrderReducer";
import dashboardReducer from "./reducers/dashboardReducer";
import bannerReducer from "./reducers/bannerReducer";

const rootReducer = combineReducers({
    auth: authReducer,
    category: categoryReducer,
    product: productReducer,
    seller: sellerReducer,
    chat: chatReducer,
    order: OrderReducer,
    dashboard: dashboardReducer,
    banner: bannerReducer
});

export default rootReducer;
