<?php

namespace Database\Seeders;

use App\Models\IkuIndicator;
use App\Models\IkuIndicatorValue;
use App\Models\IkuMission;
use App\Models\IkuObjective;
use App\Models\IkuVision;
use Illuminate\Database\Seeder;

class IkuSeeder extends Seeder
{
    public function run(): void
    {
        $vision = IkuVision::updateOrCreate(
            ['name' => 'Lebong Maju, Berkeadilan dan Berdaya Saing Berwawasan Lingkungan'],
            [
                'description' => 'Visi Kabupaten Lebong',
                'is_active' => true,
            ]
        );

        $missionsData = $this->getMissionsData();

        foreach ($missionsData as $mIndex => $missionData) {
            $mission = IkuMission::updateOrCreate(
                [
                    'vision_id' => $vision->id,
                    'number' => $missionData['number'],
                ],
                [
                    'title' => $missionData['title'],
                    'description' => $missionData['description'],
                    'display_order' => $mIndex + 1,
                    'is_active' => true,
                ]
            );

            foreach ($missionData['objectives'] as $oIndex => $objectiveData) {
                $objective = IkuObjective::updateOrCreate(
                    [
                        'mission_id' => $mission->id,
                        'number' => $objectiveData['number'],
                    ],
                    [
                        'title' => $objectiveData['title'],
                        'description' => $objectiveData['description'] ?? null,
                        'display_order' => $oIndex + 1,
                    ]
                );

                foreach ($objectiveData['indicators'] as $iIndex => $indicatorData) {
                    $indicator = IkuIndicator::updateOrCreate(
                        [
                            'objective_id' => $objective->id,
                            'name' => $indicatorData['name'],
                        ],
                        [
                            'unit' => $indicatorData['unit'] ?? null,
                            'display_order' => $iIndex + 1,
                        ]
                    );

                    foreach ($indicatorData['realizationValues'] as $i => $value) {
                        IkuIndicatorValue::updateOrCreate(
                            [
                                'indicator_id' => $indicator->id,
                                'year' => $indicatorData['realizationYears'][$i],
                                'type' => IkuIndicatorValue::TYPE_REALIZATION,
                            ],
                            ['value' => $value]
                        );
                    }

                    foreach ($indicatorData['targetValues'] as $i => $value) {
                        IkuIndicatorValue::updateOrCreate(
                            [
                                'indicator_id' => $indicator->id,
                                'year' => $indicatorData['targetYears'][$i],
                                'type' => IkuIndicatorValue::TYPE_TARGET,
                            ],
                            ['value' => $value]
                        );
                    }
                }
            }
        }
    }

    private function getMissionsData(): array
    {
        return [
            [
                'number' => '1',
                'title' => 'Misi 1',
                'description' => 'Membangun birokrasi yang bersih, professional dan melayani',
                'objectives' => [
                    [
                        'number' => '1.1',
                        'title' => 'Mewujudkan tata kelola pemerintahan yang bersih, profesional, transparan, dan berorientasi pada pelayanan publik yang efektif dan efisien',
                        'description' => 'Realizing clean, professional, transparent, and public service-oriented governance that is effective and efficient',
                        'indicators' => [
                            [
                                'name' => 'Indeks Reformasi Birokrasi',
                                'unit' => 'Indeks',
                                'realizationValues' => [66.88, 70],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [72, 74, 76, 78, 80],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '1.1.1',
                        'title' => 'Terwujudnya tata kelola pemerintahan yang profesional, bersih dari KKN dan berbasis digital',
                        'description' => 'Realizing professional governance, free from corruption, collusion, and nepotism, and digitally-based',
                        'indicators' => [
                            [
                                'name' => 'Indeks Pencegahan Korupsi Daerah (IPKD)/ MCSP KPK',
                                'unit' => 'Indeks',
                                'realizationValues' => [63.09, 73],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [74, 75, 76, 77, 78],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Nilai Kepatuhan Penyelenggaraan Pelayanan Publik',
                                'unit' => 'Nilai',
                                'realizationValues' => [93.76, 93.76],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [94.5, 95, 95.5, 96, 96.5],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '1.1.2',
                        'title' => 'Terwujudnya keterbukaan, akuntabilitas dan transparansi informasi penyelenggaraan pemerintahan dan pembangunan',
                        'description' => 'Realizing openness, accountability, and transparency of information in government and development administration',
                        'indicators' => [
                            [
                                'name' => 'Nilai SAKIP Daerah',
                                'unit' => 'Nilai',
                                'realizationValues' => [63.33, 66],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [72, 72, 73, 74, 75],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Opini atas Laporan Keuangan Pemerintah Daerah',
                                'unit' => 'Opinion',
                                'realizationValues' => [0, 1],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [1, 1, 1, 1, 1],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '1.1.3',
                        'title' => 'Meningkatnya kualitas aparatur pemerintah berbasis sistem merit',
                        'description' => 'Improving the quality of government apparatus based on a merit system',
                        'indicators' => [
                            [
                                'name' => 'Indeks Sistem Merit ASN',
                                'unit' => 'Indeks',
                                'realizationValues' => [0, 250],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [260, 270, 280, 290, 300],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                ],
            ],
            [
                'number' => '2',
                'title' => 'Misi 2',
                'description' => 'Meningkatkan kualitas sumber daya manusia yang bertumpu pada nilai-nilai agama dan budaya',
                'objectives' => [
                    [
                        'number' => '2.1',
                        'title' => 'Mewujudkan sumber daya manusia yang berkualitas, berdaya saing, serta berkarakter berdasarkan nilai-nilai agama dan budaya lokal.',
                        'description' => 'Mewujudkan sumber daya manusia yang berkualitas dan berkarakter',
                        'indicators' => [
                            [
                                'name' => 'Indeks Pembangunan Manusia (IPM)',
                                'unit' => 'Indeks',
                                'realizationValues' => [73.54, 74.1],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [74.62, 75.11, 75.57, 76, 76.43],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '2.1.1',
                        'title' => 'Terwujudnya pemerataan pendidikan yang unggul dan berkualitas',
                        'description' => 'Achieving equitable and quality education',
                        'indicators' => [
                            [
                                'name' => 'Harapan Lama Sekolah',
                                'unit' => 'Tahun',
                                'realizationValues' => [12.91, 12.94],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [12.96, 12.99, 13.02, 13.03, 13.07],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Rata - Rata Lama Sekolah',
                                'unit' => 'Tahun',
                                'realizationValues' => [8.41, 8.42],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [8.44, 8.5, 8.58, 8.64, 8.7],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '2.1.2',
                        'title' => 'Meningkatnya kualitas kehidupan beragama yang harmonis',
                        'description' => 'Improving the quality of harmonious religious life',
                        'indicators' => [
                            [
                                'name' => 'Indeks Kerukunan Umat Beragama (KUB)',
                                'unit' => 'Indeks',
                                'realizationValues' => [0, 74.03],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [74.4, 74.8, 75.2, 75.51, 75.8],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '2.1.3',
                        'title' => 'Meningkatnya pengembangan potensi seni budaya, kepemudaan dan olahraga',
                        'description' => 'Increasing the development of cultural arts, youth, and sports potential',
                        'indicators' => [
                            [
                                'name' => 'Indeks Pembangunan Kebudayaan (IPK)',
                                'unit' => 'Indeks',
                                'realizationValues' => [0, 0.24],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [0.274, 0.346, 0.474, 0.574, 0.674],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Indeks Pembangunan Olahraga (IPO)',
                                'unit' => '%',
                                'realizationValues' => [60, 60],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [65, 68, 70, 72, 75],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                ],
            ],
            [
                'number' => '3',
                'title' => 'Misi 3',
                'description' => 'Memperkuat ekonomi kerakyatan berdasarkan potensi lokal yang berorientasi pada partisipasi, efisiensi dan keunggulan bersaing',
                'objectives' => [
                    [
                        'number' => '3.1',
                        'title' => 'Meningkatkan ekonomi kerakyatan berbasis potensi lokal dengan pemberdayaan masyarakat, penguatan infrastruktur, dan peningkatan daya saing produk lokal',
                        'description' => 'Strengthening the local potential-based people\'s economy through community empowerment, infrastructure strengthening, and increasing local product competitiveness',
                        'indicators' => [
                            [
                                'name' => 'Pertumbuhan Ekonomi',
                                'unit' => '%',
                                'realizationValues' => [4.3, 2.85],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [3.5, 4.2, 4.6, 4.9, 5.3],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Persentase pertumbuhan sektor unggulan terhadap PDRB',
                                'unit' => '%',
                                'realizationValues' => [45, 47, 49, 51],
                                'realizationYears' => [2022, 2023, 2024, 2025],
                                'targetValues' => [53, 55, 57, 59, 61],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '3.1.1',
                        'title' => 'Mmeningkatnya Pertumbuhan Sektor Unggulan terhadap pertumbuhan ekonoi',
                        'description' => 'Meningkatkan pertumbuhan sektor unggulan',
                        'indicators' => [
                            [
                                'name' => 'PDRB Sektor Pertanian, Kehutanan dan Perikanan',
                                'unit' => '%',
                                'realizationValues' => [43.67, 43.67],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [43.67, 43.67, 43.67, 43.67, 43.67],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Tingkat Pengangguran Terbuka (TPT)',
                                'unit' => 'Angka',
                                'realizationValues' => [2.55, 2.55],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [2.53, 2.45, 2.42, 2.38, 2.34],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '3.1.2',
                        'title' => 'Berkurangnya Ketimpangan antar Wilayah',
                        'description' => 'Reducing regional disparities',
                        'indicators' => [
                            [
                                'name' => 'Rasio Gini',
                                'unit' => 'Angka',
                                'realizationValues' => [0.2924, 0.25],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [0.25, 0.25, 0.25, 0.25, 0.25],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '3.1.3',
                        'title' => 'Meningkatnya Nilai Investasi Daerah',
                        'description' => 'Increasing regional investment value',
                        'indicators' => [
                            [
                                'name' => 'Nilai Investasi',
                                'unit' => 'Milyar Rupiah',
                                'realizationValues' => [450, 500],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [525, 550, 575, 600, 625],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                ],
            ],
            [
                'number' => '4',
                'title' => 'Misi 4',
                'description' => 'Meningkatkan kesejahteraan sosial dan pemberdayaan Masyarakat',
                'objectives' => [
                    [
                        'number' => '4.1',
                        'title' => 'Meningkatnya Kualitas Kesejahteraan Masyarakat',
                        'description' => 'Improving community welfare',
                        'indicators' => [
                            [
                                'name' => 'Angka Kemiskinan',
                                'unit' => '%',
                                'realizationValues' => [10.45, 10.1],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [9.8, 9.55, 9.35, 9.2, 9],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '4.1.1',
                        'title' => 'Meningkatnya Pendapatan Perkapita Masyarakat',
                        'description' => 'Meningkatnya pendapatan perkapita masyarakat',
                        'indicators' => [
                            [
                                'name' => 'Pendapatan perkapita Masyarakat',
                                'unit' => 'Juta',
                                'realizationValues' => [40.99, 41.47],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [42.01, 42.58, 43.17, 43.74, 44.32],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '4.1.2',
                        'title' => 'Meningkatkan Kualitas Sumber Daya Manusia (SDM) yang Sehat, Cerdas, dan Sejahtera',
                        'description' => 'Peningkatan kualitas SDM yang sehat, cerdas, dan sejahtera',
                        'indicators' => [
                            [
                                'name' => 'Prevelensi Stunting',
                                'unit' => 'Angka',
                                'realizationValues' => [22.7, 18.8],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [17.5, 16.3, 15.2, 14.2, 13.1],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Usia Harapan Hidup (UHH)',
                                'unit' => 'Tahun',
                                'realizationValues' => [72.81, 74.43],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [74.67, 74.92, 75.16, 75.4, 75.64],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '4.1.3',
                        'title' => 'Terwujudnya Pelayanan Perlindungan Sosial',
                        'description' => 'Realizing social protection services',
                        'indicators' => [
                            [
                                'name' => 'Cakupan Jaminan Kesehatan Nasional (JKN)',
                                'unit' => '%',
                                'realizationValues' => [98.63, 98.7],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [98.8, 98.9, 99, 99.03, 99.5],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Cakupan Kepesertaan Jaminan Sosial Ketenagakerjaan',
                                'unit' => '%',
                                'realizationValues' => [11, 29.04],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [29.44, 30.23, 31.42, 32.06, 33.02],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '4.1.4',
                        'title' => 'Terwujudnya Perlindungan dan pemberdayaan Perempuan dan Anak',
                        'description' => 'Realizing protection and empowerment of women and children',
                        'indicators' => [
                            [
                                'name' => 'Indeks Pemenuhan Hak Anak (IPHA)',
                                'unit' => 'Indeks',
                                'realizationValues' => [65, 68.5],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [72, 75, 78, 81.5, 85],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '4.1.5',
                        'title' => 'Terwujudnya Kualitas Hidup Keluarga dan pemberdayaan gender (iBangga)',
                        'description' => 'Realizing quality family life and gender empowerment (iBangga)',
                        'indicators' => [
                            [
                                'name' => 'Indeks Pembangunan Keluarga (iBangga)',
                                'unit' => 'Indeks',
                                'realizationValues' => [60.2, 63.87],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [64.87, 65.87, 66.8, 67.06, 67.5],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                ],
            ],
            [
                'number' => '5',
                'title' => 'Misi 5',
                'description' => 'Mempercepat pertumbuhan dan pemerataan pembangunan infrastruktur yang berkelanjutan dan berwawasan lingkungan',
                'objectives' => [
                    [
                        'number' => '5.1',
                        'title' => 'Mempercepat pertumbuhan dan pemerataan Pembangunan infrastruktur yang berkelanjutan dan berwawasan lingkungan',
                        'description' => 'Accelerating sustainable and environmentally sound infrastructure development and equity',
                        'indicators' => [
                            [
                                'name' => 'Indeks Pembangunan Infrastruktur (IPI)',
                                'unit' => 'Indeks',
                                'realizationValues' => [60.25, 62.25],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [65.93, 68.2, 70.78, 73.09, 75.38],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '5.1.1',
                        'title' => 'Meningkatnya Kuantitas dan Kualitas Pembangunan Jalan dan Jembatan',
                        'description' => 'Increasing the quantity and quality of road and bridge construction',
                        'indicators' => [
                            [
                                'name' => 'Persentase jalan dan jembatan kabupaten dalam kondisi mantap',
                                'unit' => '%',
                                'realizationValues' => [50.23, 51.31],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [52.38, 53.45, 54.53, 55.6, 56.68],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '5.1.2',
                        'title' => 'Terwujudnya pembangunan dan perbaikan Infrastruktur Irigasi dan Drainase',
                        'description' => 'Realizing irrigation and drainage infrastructure development and improvement',
                        'indicators' => [
                            [
                                'name' => 'Persentase Kondisi irigasi kewenangan kab/kota',
                                'unit' => '%',
                                'realizationValues' => [68.45, 69.95],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [71.45, 72.95, 74.45, 75.95, 77.45],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                            [
                                'name' => 'Persentase Cakupan Drainase dalam Kondisi baik',
                                'unit' => '%',
                                'realizationValues' => [0.3, 0.3],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [0.6, 0.9, 1.2, 1.5, 1.8],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '5.1.3',
                        'title' => 'Meningkatnya Pemenuhan Kebutuhan Infrastuktur Perhubungan',
                        'description' => 'Increasing the fulfillment of transportation infrastructure needs',
                        'indicators' => [
                            [
                                'name' => 'Persentase Kelengkapan Jalan Yang Telah Terpasang Terhadap Kondisi Ideal',
                                'unit' => '%',
                                'realizationValues' => [16.6, 17.58],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [19.41, 20.01, 22.23, 23.64, 25.05],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '5.1.4',
                        'title' => 'Terwujudnya peyediaan dan perbaikan Pengadaan Air Bersih dan Air Minum yang Layak bagi Masyarakat',
                        'description' => 'Realizing the provision and improvement of clean water and decent drinking water for the community',
                        'indicators' => [
                            [
                                'name' => 'Persentase Rumah Tangga yang menggunakan Layanan Air Minum yang dikelola secara Layak',
                                'unit' => '%',
                                'realizationValues' => [55.4, 56.23],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [57.07, 57.93, 58.79, 59.68, 60.57],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '5.1.5',
                        'title' => 'Terwujudnya peyediaan dan perbaikan Hunian denagn Akses sanitasi Layak',
                        'description' => 'Realizing the provision and improvement of housing with decent sanitation access',
                        'indicators' => [
                            [
                                'name' => 'Persentase rumah tangga yang menempati hunian dengan akses sanitasi layak',
                                'unit' => '%',
                                'realizationValues' => [71.68, 73.76],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [75.84, 77.92, 80, 82.08, 84.16],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '5.1.6',
                        'title' => 'Terwujudnya Masyarakat Tangguh Bencana',
                        'description' => 'Realizing a disaster-resilient society',
                        'indicators' => [
                            [
                                'name' => 'Indeks Risiko Bencana',
                                'unit' => 'Angka',
                                'realizationValues' => [99.33, 95],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [90, 85, 80, 75, 70],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                    [
                        'number' => '5.1.7',
                        'title' => 'Terwujudnya lingkungan hidup yang berkualitas dan berketahanan iklim',
                        'description' => 'Realizing a quality and climate-resilient living environment',
                        'indicators' => [
                            [
                                'name' => 'Penurunan Intensitas Emisi GRK',
                                'unit' => 'Angka',
                                'realizationValues' => [57.74, 57.74],
                                'realizationYears' => [2024, 2025],
                                'targetValues' => [60.07, 63.07, 66.11, 70.35, 72.4],
                                'targetYears' => [2026, 2027, 2028, 2029, 2030],
                            ],
                        ],
                    ],
                ],
            ],
        ];
    }
}
