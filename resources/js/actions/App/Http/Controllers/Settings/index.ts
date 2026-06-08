import ProfileController from './ProfileController'
import SecurityController from './SecurityController'
import ClubSettingsController from './ClubSettingsController'
import LoyaltySettingsController from './LoyaltySettingsController'
import ZoneController from './ZoneController'
import TariffController from './TariffController'

const Settings = {
    ProfileController: Object.assign(ProfileController, ProfileController),
    SecurityController: Object.assign(SecurityController, SecurityController),
    ClubSettingsController: Object.assign(ClubSettingsController, ClubSettingsController),
    LoyaltySettingsController: Object.assign(LoyaltySettingsController, LoyaltySettingsController),
    ZoneController: Object.assign(ZoneController, ZoneController),
    TariffController: Object.assign(TariffController, TariffController),
}

export default Settings