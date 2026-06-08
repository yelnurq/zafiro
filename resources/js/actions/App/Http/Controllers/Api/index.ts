import CloudPaymentsWebhookController from './CloudPaymentsWebhookController'
import PublicClubSettingsController from './PublicClubSettingsController'
import AgentAuthController from './AgentAuthController'
import MobileAuthController from './MobileAuthController'
import MobileClubController from './MobileClubController'

const Api = {
    CloudPaymentsWebhookController: Object.assign(CloudPaymentsWebhookController, CloudPaymentsWebhookController),
    PublicClubSettingsController: Object.assign(PublicClubSettingsController, PublicClubSettingsController),
    AgentAuthController: Object.assign(AgentAuthController, AgentAuthController),
    MobileAuthController: Object.assign(MobileAuthController, MobileAuthController),
    MobileClubController: Object.assign(MobileClubController, MobileClubController),
}

export default Api