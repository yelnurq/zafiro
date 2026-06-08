import AdminPortalController from './AdminPortalController'
import ProductArchiveController from './ProductArchiveController'

const Admin = {
    AdminPortalController: Object.assign(AdminPortalController, AdminPortalController),
    ProductArchiveController: Object.assign(ProductArchiveController, ProductArchiveController),
}

export default Admin