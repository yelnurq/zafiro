import auth from './auth'
import clubs from './clubs'

const mobile = {
    auth: Object.assign(auth, auth),
    clubs: Object.assign(clubs, clubs),
}

export default mobile