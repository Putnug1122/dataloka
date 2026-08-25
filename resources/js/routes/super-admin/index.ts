import users from './users'
import dataApprovals from './data-approvals'
import iku from './iku'
import categories from './categories'
import indicators from './indicators'
import values from './values'

const superAdmin = {
    users: Object.assign(users, users),
    dataApprovals: Object.assign(dataApprovals, dataApprovals),
    iku: Object.assign(iku, iku),
    categories: Object.assign(categories, categories),
    indicators: Object.assign(indicators, indicators),
    values: Object.assign(values, values),
}

export default superAdmin