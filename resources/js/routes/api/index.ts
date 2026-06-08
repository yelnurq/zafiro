import payments from './payments'
import settings from './settings'
import agent from './agent'
import clubMap from './club-map'
import mobile from './mobile'

const api = {
    payments: Object.assign(payments, payments),
    settings: Object.assign(settings, settings),
    agent: Object.assign(agent, agent),
    clubMap: Object.assign(clubMap, clubMap),
    mobile: Object.assign(mobile, mobile),
}

export default api