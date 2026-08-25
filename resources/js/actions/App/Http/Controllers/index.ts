import HomeController from './HomeController'
import DashboardController from './DashboardController'
import TestimonialController from './TestimonialController'
import DataSelectionController from './DataSelectionController'
import AnalysisController from './AnalysisController'
import IKUController from './IKUController'
import GeografisController from './GeografisController'
import GeografisFacilityController from './GeografisFacilityController'
import DokumentasiController from './DokumentasiController'
import AdminController from './AdminController'
import UserManagementController from './UserManagementController'
import SuperAdminDataApprovalController from './SuperAdminDataApprovalController'
import IkuManagementController from './IkuManagementController'
import Settings from './Settings'

const Controllers = {
    HomeController: Object.assign(HomeController, HomeController),
    DashboardController: Object.assign(DashboardController, DashboardController),
    TestimonialController: Object.assign(TestimonialController, TestimonialController),
    DataSelectionController: Object.assign(DataSelectionController, DataSelectionController),
    AnalysisController: Object.assign(AnalysisController, AnalysisController),
    IKUController: Object.assign(IKUController, IKUController),
    GeografisController: Object.assign(GeografisController, GeografisController),
    GeografisFacilityController: Object.assign(GeografisFacilityController, GeografisFacilityController),
    DokumentasiController: Object.assign(DokumentasiController, DokumentasiController),
    AdminController: Object.assign(AdminController, AdminController),
    UserManagementController: Object.assign(UserManagementController, UserManagementController),
    SuperAdminDataApprovalController: Object.assign(SuperAdminDataApprovalController, SuperAdminDataApprovalController),
    IkuManagementController: Object.assign(IkuManagementController, IkuManagementController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers