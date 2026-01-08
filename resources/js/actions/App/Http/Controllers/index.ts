import HomeController from './HomeController'
import TestimonialController from './TestimonialController'
import DataSelectionController from './DataSelectionController'
import AnalysisController from './AnalysisController'
import IKUController from './IKUController'
import GeografisController from './GeografisController'
import DokumentasiController from './DokumentasiController'
import DashboardController from './DashboardController'
import Settings from './Settings'

const Controllers = {
    HomeController: Object.assign(HomeController, HomeController),
    TestimonialController: Object.assign(TestimonialController, TestimonialController),
    DataSelectionController: Object.assign(DataSelectionController, DataSelectionController),
    AnalysisController: Object.assign(AnalysisController, AnalysisController),
    IKUController: Object.assign(IKUController, IKUController),
    GeografisController: Object.assign(GeografisController, GeografisController),
    DokumentasiController: Object.assign(DokumentasiController, DokumentasiController),
    DashboardController: Object.assign(DashboardController, DashboardController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers