import Admin from './Admin'
import Api from './Api'
import ClubMapController from './ClubMapController'
import ConnectionRequestController from './ConnectionRequestController'
import DashboardController from './DashboardController'
import ActivityLogController from './ActivityLogController'
import OrderController from './OrderController'
import UserController from './UserController'
import BalanceController from './BalanceController'
import CashRegisterController from './CashRegisterController'
import ProductController from './ProductController'
import ProductCategoryController from './ProductCategoryController'
import NewsController from './NewsController'
import SupportController from './SupportController'
import ReviewController from './ReviewController'
import Settings from './Settings'

const Controllers = {
    Admin: Object.assign(Admin, Admin),
    Api: Object.assign(Api, Api),
    ClubMapController: Object.assign(ClubMapController, ClubMapController),
    ConnectionRequestController: Object.assign(ConnectionRequestController, ConnectionRequestController),
    DashboardController: Object.assign(DashboardController, DashboardController),
    ActivityLogController: Object.assign(ActivityLogController, ActivityLogController),
    OrderController: Object.assign(OrderController, OrderController),
    UserController: Object.assign(UserController, UserController),
    BalanceController: Object.assign(BalanceController, BalanceController),
    CashRegisterController: Object.assign(CashRegisterController, CashRegisterController),
    ProductController: Object.assign(ProductController, ProductController),
    ProductCategoryController: Object.assign(ProductCategoryController, ProductCategoryController),
    NewsController: Object.assign(NewsController, NewsController),
    SupportController: Object.assign(SupportController, SupportController),
    ReviewController: Object.assign(ReviewController, ReviewController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers