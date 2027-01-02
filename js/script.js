
        let currentLang = 'id';
        let currentPage = document.body.dataset.page;
        let currentOrgView = 'chart';
        const STORAGE_KEY = 'api_org_officer_names_v2';

        const defaultNames = {
            ketua: 'Rose',
            wku: 'Bpk Sean',
            sekjen: 'Ibu Marine',
            bendum: 'Ibu Maria',
            wajen1: 'Bang Fachry',
            wajen2: 'Mr Illia',
            wabendum: 'Bpk Edi'
        };

        let officerNames = loadOfficerNames();

        function loadOfficerNames() {
            // Nama pengurus diubah oleh pembuat web pada defaultNames di atas
            return { ...defaultNames };
        }

        function persistOfficerNames() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(officerNames));
            } catch (e) {
                // Ignore storage errors
            }
        }

        const i18nData = {
            id: {
                nav_vision: 'Visi',
                nav_pillars: 'Pilar',
                nav_strategy: 'Strategi',
                nav_structure: 'Struktur',
                nav_gallery: 'Galeri', gal_title: 'Dokumentasi Kegiatan', gal_all: 'Lihat Semua Foto', gal_page: 'Galeri',
                nav_cta: 'Gabung',
                hero_badge: 'TITIK KUMPUL EKOSISTEM PROPTECH INDONESIA',
                hero_title_1: 'Gerbang Inovasi',
                hero_title_2: 'PropTech & AI Global',
                hero_title_3: 'untuk Indonesia',
                hero_subtitle: 'Menghubungkan perusahaan teknologi properti dan AI dunia secara langsung dengan developer, broker, bank/investor, pemerintah, dan akademisi dalam satu ekosistem yang eksklusif, berkelas, dan terkurasi.',
                hero_cta_primary: 'Gabung Keanggotaan',
                btn_view_structure: 'Lihat Struktur Organisasi',
                stat_pillars: 'Pilar Utama',
                stat_values: 'Nilai Inti',
                stat_hub: 'Simpul Regional',
                vision_label: 'Visi Organisasi',
                vision_title: 'Ekosistem Properti Digital Terbesar & Paling Berpengaruh',
                vision_body: 'Menjadi asosiasi dan ekosistem properti digital terbesar, paling inovatif, dan paling berpengaruh di Indonesia, yang menghubungkan manusia, teknologi, bisnis, pendidikan, dan pemerintah untuk menciptakan industri properti yang profesional, berkelanjutan, dan berdaya saing global.',
                mission_label: 'Arah Utama',
                mission_title: 'Simpul Regional Penyerapan Teknologi & AI Dunia',
                mission_body: 'Menjadikan Indonesia sebagai pintu masuk dan pusat penyerapan teknologi properti serta kecerdasan buatan (AI) dari perusahaan teknologi global melalui exhibition, forum kolaborasi, dan kemitraan strategis—sehingga Indonesia bukan sekadar pasar pasif, melainkan simpul regional yang aktif menarik inovasi dunia.',
                pillars_eyebrow: '7 PILAR UTAMA',
                pillars_title: 'Tujuan dan Fungsi',
                pillars_subtitle: 'Tujuh peran utama kami dalam menghubungkan teknologi, pelaku industri, dan pemerintah agar ekosistem properti Indonesia tumbuh lebih cepat.',
                values_eyebrow: 'PRINSIP & BUDAYA ORGANISASI',
                values_title: 'Nilai Organisasi',
                values_subtitle: 'Prinsip yang kami pegang bersama agar ekosistem tetap terbuka, adil, dan saling menguatkan.',
                strategy_eyebrow: 'PETA JALAN & EKSEKUSI',
                strategy_title: 'Strategi & Kolaborasi',
                strategy_subtitle: 'Langkah nyata kami menghadirkan teknologi global, membangun sinergi pemerintah, dan menciptakan nilai berkelanjutan bagi anggota.',
                org_back: 'Kembali ke Beranda',
                org_kicker: 'KEPENGURUSAN INTI • 7 PENGURUS',
                org_title: 'Struktur Organisasi',
                org_subtitle: 'Susunan pengurus inti Asosiasi PropTech Indonesia yang menjalankan tata kelola, kolaborasi strategis, dan arah pengembangan ekosistem.',
                view_chart: 'Bagan Hierarki',
                view_grid: 'Daftar Pengurus',
                btn_edit_names: 'Edit Nama Pengurus',
                dir_kicker: 'Direktori Pengurus',
                dir_title: 'Ringkasan Pengurus Inti',
                dir_count: '7 Pengurus Inti',
                dir_col_name: 'Nama',
                dir_col_role: 'Jabatan',
                dir_col_focus: 'Fokus Peran',
                helper_note: 'Anda dapat langsung mengubah nama ketujuh pengurus melalui tombol Edit Nama Pengurus. Perubahan tersimpan otomatis di browser Anda.',
                edit_modal_title: 'Edit Nama Pengurus Inti',
                edit_modal_subtitle: 'Isi nama lengkap ketujuh pengurus di bawah ini. Perubahan langsung tampil dan tersimpan otomatis.',
                edit_save: 'Simpan Perubahan',
                edit_reset: 'Reset Default',
                footer_tagline: 'Titik kumpul ekosistem property technology Indonesia.',
                modal_title: 'Formulir Minat Bergabung',
                modal_subtitle: 'Pilih kategori dan lengkapi data untuk dihubungi tim kami.',
                form_category: 'Kategori Keanggotaan',
                opt_member: 'Member — Perusahaan PropTech (Lokal / Internasional)',
                opt_partner: 'Mitra Strategis — Developer, Broker, Investor, Pemerintah, Akademisi',
                form_name: 'Nama Lengkap',
                form_role: 'Jabatan',
                form_company: 'Nama Perusahaan / Instansi',
                form_email: 'Email Kerja',
                form_submit: 'Kirim Pendaftaran Minat',
                success_title: 'Terima Kasih!',
                success_body: 'Minat pendaftaran Anda telah kami terima. Tim Asosiasi PropTech Indonesia akan segera menghubungi Anda melalui email untuk informasi lebih lanjut.',
                success_close: 'Tutup',
                bento: [
                    { num: '01', icon: 'network', title: 'Ecosystem Orchestrator', desc: 'Menghimpun pemilik & eksekutif PropTech lokal maupun internasional sebagai Member, sekaligus menjembatani mereka dengan developer, broker/agen, bank/investor, pemerintah, dan akademisi.', span: 'lg:col-span-2', style: 'featured' },
                    { num: '02', icon: 'shield-check', title: 'Solusi Persoalan Nyata', desc: 'Menjawab tantangan pendanaan, kepastian regulasi, talenta digital, serta adopsi teknologi bagi pelaku industri konvensional.', span: '', style: 'default' },
                    { num: '03', icon: 'cpu', title: 'Akselerasi Digital & AI', desc: 'Mempercepat adopsi kecerdasan buatan (AI) di industri properti nasional dan membuka akses pasar Indonesia bagi perusahaan teknologi global.', span: '', style: 'default' },
                    { num: '04', icon: 'handshake', title: 'Business Matching Nyata', desc: 'Mempertemukan pelaku PropTech lokal dan global dengan developer, broker, investor, serta pemerintah untuk transaksi dan kolaborasi nyata.', span: '', style: 'blue' },
                    { num: '05', icon: 'landmark', title: 'Mitra Kebijakan Pemerintah', desc: 'Menjadi mitra strategis tepercaya dalam perumusan kebijakan sektor properti dan penyediaan data industri yang akurat & terintegrasi.', span: '', style: 'default' },
                    { num: '06', icon: 'award', title: 'Standar & Sertifikasi', desc: 'Mengembangkan standar profesional, sertifikasi kompetensi, dan tata kelola (governance) guna memperkuat kredibilitas industri.', span: '', style: 'default' },
                    { num: '07', icon: 'file-check-2', title: 'Pendampingan Legalitas & PMA', desc: 'Memfasilitasi kemudahan perizinan usaha dan struktur investasi (termasuk Penanaman Modal Asing / PMA) bagi perusahaan teknologi lokal maupun asing.', span: 'md:col-span-2 lg:col-span-2', style: 'violet' }
                ],
                values: [
                    { letter: 'T', name: 'Transparency', sub: 'Transparansi', desc: 'Tata kelola, keuangan, dan keputusan keanggotaan terbuka serta dapat dipertanggungjawabkan.' },
                    { letter: 'R', name: 'Respect', sub: 'Penghormatan', desc: 'Setiap anggota diperlakukan setara tanpa memandang ukuran perusahaan, senioritas, atau latar belakang.' },
                    { letter: 'U', name: 'Unity Above Self-Interest', sub: 'Persatuan', desc: 'Mengutamakan kepentingan bersama ekosistem—bukan kepentingan pribadi atau golongan tertentu.' },
                    { letter: 'S', name: 'Service to the Ecosystem', sub: 'Pengabdian', desc: 'Asosiasi hadir untuk melayani anggotanya dan ekosistem PropTech secara luas.' },
                    { letter: 'T', name: 'Technology-Forward', sub: 'Berorientasi Teknologi', desc: 'Menjadikan inovasi dan teknologi terkini sebagai identitas utama, bukan pelengkap.' },
                    { letter: 'E', name: 'Ethics & Integrity', sub: 'Etika & Integritas', desc: 'Menjunjung tinggi kejujuran, profesionalisme, dan etika dalam setiap transaksi dan relasi.' },
                    { letter: 'D', name: 'Depoliticized', sub: 'Non-Politik', desc: 'Bersikap netral secara politik dan tidak menjadi kendaraan partai atau kandidat manapun.' }
                ],
                stackCards: [
                    {
                        num: '01',
                        badge: 'Exhibition & Event',
                        title: 'Jalan Masuk Teknologi Global',
                        desc: 'Alih-alih menunggu teknologi masuk sendiri, Asosiasi membuka jalannya—menghadirkan perusahaan teknologi dan AI global langsung ke pasar Indonesia.',
                        style: 'dark',
                        items: [
                            { icon: 'globe', title: 'PropTech Indonesia Summit', text: 'Exhibisi tahunan yang mengundang perusahaan AI & PropTech global memamerkan produk langsung.' },
                            { icon: 'handshake', title: 'Business Matching', text: 'Mempertemukan startup teknologi asing dengan pelaku properti lokal untuk kolaborasi & uji coba.' },
                            { icon: 'terminal', title: 'Workshop Hands-On AI', text: 'Pelatihan langsung penggunaan tools AI dari prinsipal teknologi, bukan sekadar teori.' },
                            { icon: 'building-2', title: 'Fasilitasi Pemerintah', text: 'Pemerintah dilibatkan sebagai fasilitator kebijakan dan perizinan agar transfer teknologi lancar.' }
                        ]
                    },
                    {
                        num: '02',
                        badge: 'Sinergi Kebijakan',
                        title: 'Enam Langkah Audiensi ke Pemerintah',
                        desc: 'Pendekatan terstruktur untuk membangun kepercayaan, menghadirkan program percontohan bersama, dan menjadi rujukan data properti nasional.',
                        style: 'blue',
                        steps: [
                            { n: '1', t: 'Pemetaan', d: 'Identifikasi kementerian relevan: PKP, ATR/BPN, Kemendag, dan Pemda.' },
                            { n: '2', t: 'Pendekatan Awal', d: 'Courtesy visit dengan jembatan asosiasi yang dikenal seperti REI/AREBI.' },
                            { n: '3', t: 'Presentasi Grand Design', d: 'Menyampaikan visi, data pilot chapter, dan hasil awal sebagai bukti kredibilitas.' },
                            { n: '4', t: 'Program Percontohan', d: 'Usulan exhibition teknologi & edukasi program rumah subsidi / 3 juta rumah.' },
                            { n: '5', t: 'Penandatanganan MoU', d: 'Kerja sama resmi setelah program percontohan menunjukkan hasil nyata.' },
                            { n: '6', t: 'Keterlibatan Berkelanjutan', d: 'Masuk forum kebijakan nasional dan menjadi rujukan data industri.' }
                        ]
                    },
                    {
                        num: '03',
                        badge: 'Model Keanggotaan',
                        title: 'Edukasi Dulu, Akses Jadi Nilai, Kontribusi Mengikuti',
                        desc: 'Lima tahap berkelanjutan dalam mengakuisisi anggota, memberikan manfaat nyata, dan memperkuat kemandirian organisasi.',
                        style: 'violet',
                        flow: [
                            { n: '01', t: 'Edukasi (Awareness & Trust)', d: 'Webinar, workshop, dan konten gratis membangun kepercayaan.' },
                            { n: '02', t: 'Akses (Nilai Keanggotaan)', d: 'Co-broking, direktori mitra, dan sertifikasi resmi.' },
                            { n: '03', t: 'Konversi (Kontribusi Anggota)', d: 'Pendaftaran dan iuran berjenjang sesuai kategori.' },
                            { n: '04', t: 'Pendapatan Tambahan', d: 'Sertifikasi berbayar, sponsorship, expo, dan riset pasar.' },
                            { n: '05', t: 'Retensi & Upgrade', d: 'Value baru berkelanjutan menjaga anggota aktif & naik jenjang.' }
                        ]
                    },
                    {
                        num: '04',
                        badge: 'Mari Berkolaborasi',
                        title: 'Jadilah Bagian dari Masa Depan Properti Indonesia',
                        desc: 'Terbuka untuk perusahaan PropTech lokal & internasional sebagai Member, serta developer, broker/agen, bank/investor, pemerintah, dan akademisi sebagai Mitra Strategis.',
                        style: 'cta',
                        btn1: 'Daftar sebagai Member (PropTech)',
                        btn2: 'Daftar sebagai Mitra Strategis',
                        btn3: 'Lihat Struktur Organisasi'
                    }
                ],
                officers: [
                    { id: 'ketua', badge: 'KETUA', initials: 'KT', role: 'Ketua Umum', shortRole: 'Ketua', focus: 'Memimpin arah strategis, visi organisasi, dan koordinasi utama ekosistem PropTech Indonesia.', accent: 'featured' },
                    { id: 'wku', badge: 'WKU', initials: 'WK', role: 'Wakil Ketua Umum (Wku)', shortRole: 'Wku', focus: 'Mendampingi Ketua dalam eksekusi program strategis, kemitraan lintas sektor, dan ekspansi anggota.', accent: 'blue' },
                    { id: 'sekjen', badge: 'SEKJEN', initials: 'SJ', role: 'Sekretaris Jenderal (Sekjen)', shortRole: 'Sekjen', focus: 'Mengelola tata kelola organisasi, administrasi kesekretariatan, dan koordinasi antar pengurus.', accent: 'violet' },
                    { id: 'bendum', badge: 'BENDUM', initials: 'BD', role: 'Bendahara Umum (Bendum)', shortRole: 'Bendum', focus: 'Bertanggung jawab atas manajemen keuangan, transparansi anggaran, dan akuntabilitas asosiasi.', accent: 'blue' },
                    { id: 'wajen1', badge: 'WAJEN 1', initials: 'W1', role: 'Wakil Sekretaris Jenderal 1 (Wajen 1)', shortRole: 'Wajen 1', focus: 'Mendukung kesekretariatan pada koordinasi operasional, keanggotaan, dan program kolaborasi.', accent: 'default' },
                    { id: 'wajen2', badge: 'WAJEN 2', initials: 'W2', role: 'Wakil Sekretaris Jenderal 2 (Wajen 2)', shortRole: 'Wajen 2', focus: 'Mendukung kesekretariatan pada kemitraan internasional, dokumentasi, dan inisiatif strategis.', accent: 'default' },
                    { id: 'wabendum', badge: 'WABENDUM', initials: 'WB', role: 'Wakil Bendahara Umum (Wabendum)', shortRole: 'Wabendum', focus: 'Mendampingi Bendum dalam pencatatan transaksi, pelaporan keuangan, dan dukungan pendanaan.', accent: 'default' }
                ]
            },
            en: {
                nav_vision: 'Vision',
                nav_pillars: 'Pillars',
                nav_strategy: 'Strategy',
                nav_structure: 'Structure',
                nav_gallery: 'Gallery', gal_title: 'Our Activities', gal_all: 'View All Photos', gal_page: 'Gallery',
                nav_cta: 'Join',
                hero_badge: "THE GATHERING POINT FOR INDONESIA'S PROPTECH ECOSYSTEM",
                hero_title_1: 'Gateway for Global',
                hero_title_2: 'PropTech & AI',
                hero_title_3: 'in Indonesia',
                hero_subtitle: 'Connecting global property technology and AI companies directly with developers, brokers, banks/investors, government, and academia in one exclusive, curated, high-caliber ecosystem.',
                hero_cta_primary: 'Join Membership',
                btn_view_structure: 'View Organizational Structure',
                stat_pillars: 'Core Pillars',
                stat_values: 'Core Values',
                stat_hub: 'Regional Node',
                vision_label: 'Organizational Vision',
                vision_title: 'Largest & Most Influential Digital Property Ecosystem',
                vision_body: "To become Indonesia's largest, most innovative, and most influential digital property association and ecosystem — connecting people, technology, business, education, and government to build a property industry that is professional, sustainable, and globally competitive.",
                mission_label: 'Core Direction',
                mission_title: 'Regional Node for Global Technology & AI Adoption',
                mission_body: "Making Indonesia the entry point and absorption hub for property technology and Artificial Intelligence (AI) from global tech firms through exhibitions, collaboration forums, and strategic partnerships—turning Indonesia into an active regional innovation node.",
                pillars_eyebrow: '7 CORE PILLARS',
                pillars_title: 'Objectives and Functions',
                pillars_subtitle: "Our seven core roles in connecting technology, industry players, and government so Indonesia's property ecosystem grows faster.",
                values_eyebrow: 'ORGANIZATIONAL PRINCIPLES & CULTURE',
                values_title: 'Organizational Values',
                values_subtitle: 'The principles we uphold together to keep the ecosystem open, fair, and mutually supportive.',
                strategy_eyebrow: 'ROADMAP & EXECUTION',
                strategy_title: 'Strategy & Collaboration',
                strategy_subtitle: 'Concrete steps to bring global tech to Indonesia, build government synergy, and deliver lasting value to members.',
                org_back: 'Back to Home',
                org_kicker: 'EXECUTIVE BOARD • 7 OFFICERS',
                org_title: 'Organizational Structure',
                org_subtitle: 'The executive board leading governance, strategic collaboration, and ecosystem growth for the Indonesia PropTech Association.',
                view_chart: 'Hierarchy Chart',
                view_grid: 'Card Grid',
                btn_edit_names: 'Edit Officer Names',
                dir_kicker: 'Board Directory',
                dir_title: 'Core Leadership Summary',
                dir_count: '7 Core Leaders',
                dir_col_name: 'Name',
                dir_col_role: 'Position',
                dir_col_focus: 'Role Focus',
                helper_note: 'You can directly update the names of all seven officers using the Edit Officer Names button. Changes are saved automatically in your browser.',
                edit_modal_title: 'Edit Executive Board Names',
                edit_modal_subtitle: 'Enter the full names for all seven officers below. Updates appear immediately and are saved automatically.',
                edit_save: 'Save Changes',
                edit_reset: 'Reset Default',
                footer_tagline: "The gathering point for Indonesia's property technology ecosystem.",
                modal_title: 'Membership Interest Form',
                modal_subtitle: 'Select your category and complete the details for our team to reach out.',
                form_category: 'Membership Category',
                opt_member: 'Member — PropTech Company (Local / International)',
                opt_partner: 'Strategic Partner — Developer, Broker, Investor, Government, Academia',
                form_name: 'Full Name',
                form_role: 'Job Title',
                form_company: 'Company / Institution Name',
                form_email: 'Work Email',
                form_submit: 'Submit Application',
                success_title: 'Thank You!',
                success_body: 'We have received your registration interest. Our team at Indonesia PropTech Association will contact you via email shortly.',
                success_close: 'Close',
                bento: [
                    { num: '01', icon: 'network', title: 'Ecosystem Orchestrator', desc: "Uniting local and international PropTech owners & executives as Members, bridging them with developers, brokers/agents, banks/investors, government, and academia.", span: 'lg:col-span-2', style: 'featured' },
                    { num: '02', icon: 'shield-check', title: 'Solving Real Pain Points', desc: 'Addressing funding access, regulatory certainty, digital talent, and technology adoption for conventional industry players.', span: '', style: 'default' },
                    { num: '03', icon: 'cpu', title: 'Digital & AI Acceleration', desc: "Accelerating AI adoption across the national property industry and opening Indonesia's market to global tech companies.", span: '', style: 'default' },
                    { num: '04', icon: 'handshake', title: 'Real Business Matching', desc: 'Connecting local and global PropTech players with developers, brokers, investors, and government for real collaboration & deals.', span: '', style: 'blue' },
                    { num: '05', icon: 'landmark', title: 'Government Policy Partner', desc: 'Serving as a trusted strategic partner in property sector policy formulation and providing accurate, integrated industry data.', span: '', style: 'default' },
                    { num: '06', icon: 'award', title: 'Standards & Certification', desc: 'Developing professional standards, competency certification, and governance to strengthen industry credibility.', span: '', style: 'default' },
                    { num: '07', icon: 'file-check-2', title: 'Legality & FDI (PMA) Support', desc: 'Facilitating business licensing and investment structuring (including Foreign Direct Investment / PMA) for local and foreign tech players.', span: 'md:col-span-2 lg:col-span-2', style: 'violet' }
                ],
                values: [
                    { letter: 'T', name: 'Transparency', sub: 'Open Governance', desc: 'Governance, finances, and membership decisions are conducted openly and remain accountable.' },
                    { letter: 'R', name: 'Respect', sub: 'Equal Treatment', desc: 'Every member is treated with equal respect regardless of company size, seniority, or background.' },
                    { letter: 'U', name: 'Unity Above Self-Interest', sub: 'Collective Good', desc: 'Every decision serves the collective interest of the ecosystem—never individual agendas.' },
                    { letter: 'S', name: 'Service to the Ecosystem', sub: 'Member-First', desc: 'The association exists to serve its members and the broader PropTech ecosystem.' },
                    { letter: 'T', name: 'Technology-Forward', sub: 'Innovation Identity', desc: 'Embracing emerging technology and innovation as our core identity, not an afterthought.' },
                    { letter: 'E', name: 'Ethics & Integrity', sub: 'Professional Conduct', desc: 'Upholding honesty, professionalism, and ethical conduct in every transaction and relation.' },
                    { letter: 'D', name: 'Depoliticized', sub: 'Non-Partisan', desc: 'Strictly non-partisan—never a platform or vehicle for any political party or candidate.' }
                ],
                stackCards: [
                    {
                        num: '01',
                        badge: 'Exhibition & Event',
                        title: 'Gateway for Global Technology',
                        desc: 'Instead of waiting for technology to arrive, the association opens the door—bringing global PropTech & AI firms directly to Indonesia.',
                        style: 'dark',
                        items: [
                            { icon: 'globe', title: 'PropTech Indonesia Summit', text: 'Annual exhibition inviting global AI & PropTech companies to showcase products live.' },
                            { icon: 'handshake', title: 'Business Matching', text: 'Connecting foreign tech startups with local property players for pilots and deals.' },
                            { icon: 'terminal', title: 'Hands-On AI Workshops', text: 'Direct practical training on AI tools from technology principals, beyond theory.' },
                            { icon: 'building-2', title: 'Government Facilitation', text: 'Government involved as policy & licensing facilitator to ensure smooth tech transfer.' }
                        ]
                    },
                    {
                        num: '02',
                        badge: 'Policy Synergy',
                        title: 'Six Steps to Government Audience',
                        desc: 'A structured approach to build trust, deliver joint pilot programs, and become a national property data reference.',
                        style: 'blue',
                        steps: [
                            { n: '1', t: 'Mapping', d: 'Identify relevant ministries: PKP, ATR/BPN, Ministry of Trade, and local governments.' },
                            { n: '2', t: 'Initial Approach', d: 'Courtesy visits bridged through established associations like REI/AREBI.' },
                            { n: '3', t: 'Grand Design Pitch', d: 'Present vision, pilot chapter data, and early results as credibility proof.' },
                            { n: '4', t: 'Joint Pilot Program', d: 'Propose tech exhibitions & public education for subsidized / 3 million housing.' },
                            { n: '5', t: 'MoU Signing', d: 'Formalize partnership after the pilot program demonstrates tangible impact.' },
                            { n: '6', t: 'Ongoing Involvement', d: 'Join national policy forums and serve as an industry data reference.' }
                        ]
                    },
                    {
                        num: '03',
                        badge: 'Membership Model',
                        title: 'Educate First, Access Creates Value, Contribution Follows',
                        desc: 'Five sustainable stages to acquire members, deliver real benefits, and strengthen organizational resilience.',
                        style: 'violet',
                        flow: [
                            { n: '01', t: 'Education (Awareness & Trust)', d: 'Free webinars, workshops, and content build trust.' },
                            { n: '02', t: 'Access (Membership Value)', d: 'Co-broking, partner directory, and official certification.' },
                            { n: '03', t: 'Conversion (Contribution)', d: 'Registration and tiered membership dues by category.' },
                            { n: '04', t: 'Additional Revenue', d: 'Paid certification, sponsorship, expo, and market reports.' },
                            { n: '05', t: 'Retention & Upgrade', d: 'Continuous new value keeps members active and upgrading.' }
                        ]
                    },
                    {
                        num: '04',
                        badge: 'Let’s Collaborate',
                        title: 'Be Part of the Future of Indonesian Property',
                        desc: 'Open to local & international PropTech companies as Members, and developers, brokers/agents, banks/investors, government, and academia as Strategic Partners.',
                        style: 'cta',
                        btn1: 'Apply as Member (PropTech)',
                        btn2: 'Apply as Strategic Partner',
                        btn3: 'View Organizational Structure'
                    }
                ],
                officers: [
                    { id: 'ketua', badge: 'CHAIRPERSON', initials: 'CP', role: 'Chairperson (Ketua Umum)', shortRole: 'Ketua', focus: 'Leads strategic direction, organizational vision, and primary ecosystem coordination.', accent: 'featured' },
                    { id: 'wku', badge: 'VICE CHAIR', initials: 'VC', role: 'Vice Chairperson (Wku)', shortRole: 'Wku', focus: 'Supports the Chairperson in executing strategic programs, cross-sector partnerships, and growth.', accent: 'blue' },
                    { id: 'sekjen', badge: 'SEC. GEN.', initials: 'SG', role: 'Secretary General (Sekjen)', shortRole: 'Sekjen', focus: 'Oversees organizational governance, secretariat administration, and board coordination.', accent: 'violet' },
                    { id: 'bendum', badge: 'TREASURER', initials: 'GT', role: 'General Treasurer (Bendum)', shortRole: 'Bendum', focus: 'Responsible for financial management, budget transparency, and association accountability.', accent: 'blue' },
                    { id: 'wajen1', badge: 'DEP. SEC. 1', initials: 'D1', role: 'Deputy Secretary General 1 (Wajen 1)', shortRole: 'Wajen 1', focus: 'Supports secretariat operations, membership coordination, and collaboration programs.', accent: 'default' },
                    { id: 'wajen2', badge: 'DEP. SEC. 2', initials: 'D2', role: 'Deputy Secretary General 2 (Wajen 2)', shortRole: 'Wajen 2', focus: 'Supports international partnerships, documentation, and strategic secretariat initiatives.', accent: 'default' },
                    { id: 'wabendum', badge: 'DEP. TREAS.', initials: 'DT', role: 'Deputy Treasurer (Wabendum)', shortRole: 'Wabendum', focus: 'Assists the Treasurer General in transaction records, financial reporting, and funding support.', accent: 'default' }
                ]
            }
        };

        Object.assign(i18nData.id, {"f_title": "Filosofi Logo", "f_tag": "Gerbang Kolaborasi dan Inovasi", "f_lead": "Membuka jalan bagi teknologi global, mempertemukan seluruh pemangku kepentingan, serta membangun industri properti Indonesia yang profesional, berkelanjutan, dan berdaya saing dunia.", "f_shape": "Makna Bentuk", "f_color": "Makna Warna", "s1": "Gerbang terbuka", "s1d": "Misi menjadikan Indonesia pintu masuk dan pusat penyerapan teknologi properti serta AI, sekaligus akses ke pengetahuan, pasar, kemitraan, dan peluang usaha.", "s2": "Dua bidang yang saling melengkapi", "s2d": "Pertemuan properti dan teknologi dalam satu ekosistem, dari perusahaan teknologi, developer, broker, perbankan, dan investor hingga pemerintah dan akademisi.", "s3": "Struktur tegak dan geometris", "s3d": "Fondasi organisasi yang kokoh, yaitu profesionalisme, tata kelola, standar industri, dan integritas.", "s4": "Huruf P tersirat", "s4d": "Memperkuat identitas Property Technology.", "c1": "Biru", "c1d": "Kepercayaan, kompetensi, dan tanggung jawab sebagai mitra anggota, industri, dan pemerintah.", "c2": "Ungu", "c2d": "Inovasi, kreativitas, dan keberanian mengembangkan pendekatan baru melalui teknologi dan AI.", "c3": "Gradasi biru-ungu", "c3d": "Transformasi berkesinambungan, dari kepercayaan menuju inovasi dengan profesionalisme yang tetap terjaga.", "c4": "Navy (tulisan)", "c4d": "Ketegasan, kredibilitas kelembagaan, dan keseriusan menjalankan amanah.", "c5": "Putih dan ruang terbuka", "c5d": "Transparansi, keterbukaan terhadap gagasan, dan kejelasan tata kelola."});
        Object.assign(i18nData.en, {"f_title": "Logo Philosophy", "f_tag": "Gateway of Collaboration and Innovation", "f_lead": "Opening the way for global technology, bringing all stakeholders together, and building an Indonesian property industry that is professional, sustainable, and globally competitive.", "f_shape": "Meaning of the Shape", "f_color": "Meaning of the Colors", "s1": "An open gate", "s1d": "The mission to make Indonesia the entry point and absorption hub for property technology and AI, with access to knowledge, markets, partnerships, and business opportunities.", "s2": "Two complementary planes", "s2d": "Property and technology meeting in one ecosystem, from tech companies, developers, brokers, banks, and investors to government and academia.", "s3": "Upright, geometric structure", "s3d": "A solid organizational foundation: professionalism, governance, industry standards, and integrity.", "s4": "An implied letter P", "s4d": "Reinforces the Property Technology identity.", "c1": "Blue", "c1d": "Trust, competence, and responsibility as a partner to members, industry, and government.", "c2": "Purple", "c2d": "Innovation, creativity, and the courage to develop new approaches through technology and AI.", "c3": "Blue-purple gradient", "c3d": "Continuous transformation, from trust to innovation while keeping professionalism intact.", "c4": "Navy (wordmark)", "c4d": "Firmness, institutional credibility, and seriousness in carrying out the mandate.", "c5": "White and open space", "c5d": "Transparency, openness to ideas, and clear governance."});

        function pickColor(n) {
            document.querySelectorAll('.fi-opt').forEach((b, i) => b.setAttribute('aria-pressed', i === n - 1));
            document.querySelectorAll('.fi-panel').forEach((p, i) => p.hidden = i !== n - 1);
        }

        Object.assign(i18nData.id, {"k_title": "Hubungi Kami", "k_addr": "Alamat", "k_wa": "Chat via WhatsApp", "k_map": "Buka di Google Maps"});
        Object.assign(i18nData.en, {"k_title": "Contact Us", "k_addr": "Address", "k_wa": "Chat on WhatsApp", "k_map": "Open in Google Maps"});

        function getInitials(name, fallback) {
            const cleaned = (name || '').trim();
            if (!cleaned) return fallback;
            const parts = cleaned.split(/\s+/).filter(Boolean);
            if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
            return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        }

        function renderBentoGrid() {
            if (!document.getElementById('bento-grid')) return;
            const container = document.getElementById('bento-grid');
            const items = i18nData[currentLang].bento;
            container.innerHTML = items.map((item, idx) => {
                let extraStyle = '';
                let iconBg = 'bg-white/[0.06] border-white/15 text-blue-300';
                if (item.style === 'featured') {
                    extraStyle = 'bg-gradient-to-br from-electric/15 via-[#0B1121] to-violet/15 border-electric/35';
                    iconBg = 'gradient-bg text-white border-transparent shadow-[0_0_20px_-4px_rgba(29,99,255,0.65)]';
                } else if (item.style === 'blue') {
                    extraStyle = 'border-electric/25';
                    iconBg = 'bg-electric/15 border-electric/30 text-blue-300';
                } else if (item.style === 'violet') {
                    extraStyle = 'bg-gradient-to-br from-violet/15 via-[#0B1121] to-electric/10 border-violet/30';
                    iconBg = 'bg-violet/20 border-violet/35 text-violet-300';
                }
                return `
                    <div class="glass-card spotlight-card rounded-[2rem] p-7 sm:p-8 flex flex-col justify-between reveal ${item.span} ${extraStyle}" style="transition-delay: ${idx * 45}ms;">
                        <div>
                            <div class="flex items-center justify-between mb-6">
                                <div class="w-12 h-12 rounded-2xl border flex items-center justify-center ${iconBg}">
                                    <i data-lucide="${item.icon}" class="w-6 h-6"></i>
                                </div>
                                <span class="font-display text-sm font-bold text-slate-500">${item.num}</span>
                            </div>
                            <h3 class="font-display text-xl sm:text-2xl font-bold text-white mb-3">${item.title}</h3>
                            <p class="text-slate-400 text-sm sm:text-[15px] leading-relaxed">${item.desc}</p>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function renderValuesGrid() {
            if (!document.getElementById('values-grid')) return;
            const container = document.getElementById('values-grid');
            const items = i18nData[currentLang].values;
            container.innerHTML = items.map((val, idx) => `
                <div class="glass-card spotlight-card rounded-3xl p-6 reveal ${idx === 6 ? 'sm:col-span-2 lg:col-span-2' : ''}" style="transition-delay: ${idx * 40}ms;">
                    <div class="flex items-center gap-3 mb-4">
                        <span class="w-11 h-11 rounded-2xl gradient-bg text-white font-display text-xl font-extrabold flex items-center justify-center shadow-[0_0_20px_-4px_rgba(124,58,237,0.65)] shrink-0">
                            ${val.letter}
                        </span>
                        <div>
                            <h3 class="font-display font-bold text-white text-base leading-tight">${val.name}</h3>
                            <p class="text-xs font-medium text-blue-300 mt-0.5">${val.sub}</p>
                        </div>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${val.desc}</p>
                </div>
            `).join('');
        }

        function renderStackingCards() {
            if (!document.getElementById('stacking-container')) return;
            const container = document.getElementById('stacking-container');
            const cards = i18nData[currentLang].stackCards;
            container.innerHTML = cards.map((card, idx) => {
                const topOffset = 88 + idx * 18;
                let borderClass = 'border-white/10 bg-[#0A0F1F]/95';
                let badgeClass = 'bg-white/[0.06] text-blue-300 border border-white/10';
                if (card.style === 'blue') {
                    borderClass = 'border-electric/35 bg-gradient-to-br from-[#0B142C] to-[#080C1B]';
                    badgeClass = 'bg-electric/15 text-blue-200 border border-electric/35';
                } else if (card.style === 'violet') {
                    borderClass = 'border-violet/35 bg-gradient-to-br from-[#140E29] to-[#080C1B]';
                    badgeClass = 'bg-violet/15 text-violet-200 border border-violet/35';
                } else if (card.style === 'cta') {
                    borderClass = 'border-electric/45 bg-gradient-to-br from-electric/20 via-[#0B1121] to-violet/25';
                    badgeClass = 'gradient-bg text-white';
                }

                let innerContent = '';
                if (card.items) {
                    innerContent = `
                        <div class="grid sm:grid-cols-2 gap-4 mt-8">
                            ${card.items.map(it => `
                                <div class="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                                    <div class="w-10 h-10 rounded-xl bg-electric/15 text-blue-300 flex items-center justify-center mb-3">
                                        <i data-lucide="${it.icon}" class="w-5 h-5"></i>
                                    </div>
                                    <h4 class="font-display font-bold text-white text-base mb-1.5">${it.title}</h4>
                                    <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${it.text}</p>
                                </div>
                            `).join('')}
                        </div>
                    `;
                } else if (card.steps) {
                    innerContent = `
                        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                            ${card.steps.map(st => `
                                <div class="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                                    <span class="inline-flex w-8 h-8 rounded-full gradient-bg text-white text-xs font-extrabold items-center justify-center mb-3">${st.n}</span>
                                    <h4 class="font-display font-bold text-white text-sm sm:text-base mb-1.5">${st.t}</h4>
                                    <p class="text-xs text-slate-400 leading-relaxed">${st.d}</p>
                                </div>
                            `).join('')}
                        </div>
                    `;
                } else if (card.flow) {
                    innerContent = `
                        <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mt-8">
                            ${card.flow.map(fl => `
                                <div class="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex flex-col justify-between">
                                    <div>
                                        <span class="font-display text-xs font-extrabold text-violet-300">${fl.n}</span>
                                        <h4 class="font-display font-bold text-white text-sm mt-1.5 mb-2 leading-snug">${fl.t}</h4>
                                    </div>
                                    <p class="text-xs text-slate-400 leading-relaxed">${fl.d}</p>
                                </div>
                            `).join('')}
                        </div>
                    `;
                } else if (card.style === 'cta') {
                    innerContent = `
                        <div class="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
                            <button onclick="openJoinModal('member')" class="px-8 py-3.5 rounded-full font-semibold text-white gradient-bg shadow-[0_0_28px_-4px_rgba(29,99,255,0.7)] hover:opacity-95 transition-all">${card.btn1}</button>
                            <button onclick="openJoinModal('partner')" class="px-8 py-3.5 rounded-full font-semibold text-white bg-white/[0.06] border border-white/20 hover:bg-white/[0.12] transition-all">${card.btn2}</button>
                        </div>
                        <div class="mt-5 text-center">
                            <button onclick="showPage('structure')" class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-300 hover:text-white transition-colors">
                                <span>${card.btn3}</span>
                                <i data-lucide="arrow-right" class="w-4 h-4"></i>
                            </button>
                        </div>
                    `;
                }

                return `
                    <div class="stack-card" style="top: ${topOffset}px;" data-index="${idx}">
                        <div class="rounded-[2rem] border p-7 sm:p-10 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl ${borderClass} ${card.style === 'cta' ? 'text-center py-12 sm:py-16' : ''}">
                            <div class="flex flex-wrap items-center ${card.style === 'cta' ? 'justify-center' : 'justify-between'} gap-3 mb-5">
                                <span class="px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] ${badgeClass}">${card.badge}</span>
                                ${card.style !== 'cta' ? `<span class="font-display text-sm font-bold text-slate-500">${card.num} / 03</span>` : ''}
                            </div>
                            <h3 class="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight ${card.style === 'cta' ? 'max-w-2xl mx-auto' : ''}">${card.title}</h3>
                            <p class="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed ${card.style === 'cta' ? 'max-w-2xl mx-auto' : 'max-w-3xl'}">${card.desc}</p>
                            ${innerContent}
                        </div>
                    </div>
                `;
            }).join('');
        }

        const photos = [{src:"images/galeri-1.jpg",id:"Rapat Asosiasi",en:"Association Meeting"},
{src:"images/galeri-2.jpg",id:"Diskusi",en:"Discussion"},
{src:"images/galeri-3.jpg",id:"Rapat Asosiasi",en:"Association Meeting"},
{src:"images/galeri-4.jpg",id:"Pertemuan",en:"Meet-up"},
{src:"images/galeri-5.jpg",id:"Diskusi",en:"Discussion"},
{src:"images/galeri-6.jpg",id:"Diskusi",en:"Discussion"},
{src:"images/galeri-7.jpg",id:"Diskusi",en:"Discussion"},
{src:"images/galeri-8.jpg",id:"Pertemuan",en:"Meet-up"}];
        let photoIndex = 0;
        function renderGallery() {
            const card = (p, i) => `<button type="button" class="shot" onclick="openPhoto(${i})"><img src="${p.src}" alt="${p[currentLang]}" loading="lazy"><span>${p[currentLang]}</span></button>`;
            if (document.getElementById('home-gallery')) document.getElementById('home-gallery').innerHTML = photos.slice(0, 5).map(card).join('');
            if (document.getElementById('full-gallery')) document.getElementById('full-gallery').innerHTML = photos.map(card).join('');
        }
        function openPhoto(i) {
            photoIndex = (i + photos.length) % photos.length;
            const img = document.getElementById('lightbox-img');
            img.src = photos[photoIndex].src; img.alt = photos[photoIndex][currentLang];
            document.getElementById('lightbox').classList.add('open');
        }
        function stepPhoto(d) { openPhoto(photoIndex + d); }
        function closePhoto() { document.getElementById('lightbox').classList.remove('open'); }
        addEventListener('keydown', e => {
            if (!document.getElementById('lightbox').classList.contains('open')) return;
            if (e.key === 'Escape') closePhoto();
            if (e.key === 'ArrowLeft') stepPhoto(-1);
            if (e.key === 'ArrowRight') stepPhoto(1);
        });

        function createOfficerCard(officer, extraClass = '') {
            const customName = (officerNames[officer.id] || '').trim() || '[Isi Nama]';
            const avatarText = getInitials(customName, officer.initials);
            const isFeatured = officer.accent === 'featured';

            let badgeClasses = 'bg-white/[0.06] text-slate-300 border border-white/10';
            let avatarClasses = 'bg-white/[0.06] border border-white/15 text-slate-200';
            if (isFeatured) {
                badgeClasses = 'gradient-bg text-white shadow-[0_0_16px_-4px_rgba(29,99,255,0.75)]';
                avatarClasses = 'gradient-bg text-white shadow-[0_0_24px_-4px_rgba(124,58,237,0.7)]';
            } else if (officer.accent === 'blue') {
                badgeClasses = 'bg-electric/15 text-blue-300 border border-electric/30';
                avatarClasses = 'bg-electric/15 border border-electric/35 text-blue-200';
            } else if (officer.accent === 'violet') {
                badgeClasses = 'bg-violet/15 text-violet-300 border border-violet/30';
                avatarClasses = 'bg-violet/15 border border-violet/35 text-violet-200';
            }

            return `
                <div class="glass-card spotlight-card rounded-3xl p-6 text-center flex flex-col items-center justify-between ${isFeatured ? 'ketua-glow p-7 sm:p-8' : ''} ${extraClass}">
                    <div class="flex flex-col items-center w-full">
                        <span class="px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase mb-5 ${badgeClasses}">
                            ${officer.badge}
                        </span>
                        <div class="${isFeatured ? 'w-16 h-16 text-xl' : 'w-14 h-14 text-lg'} rounded-2xl ${avatarClasses} font-display font-extrabold flex items-center justify-center mb-4">
                            ${avatarText}
                        </div>
                        <h3 class="font-display ${isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'} font-bold text-white leading-snug">
                            ${customName}
                        </h3>
                        <p class="text-xs font-semibold ${isFeatured ? 'text-blue-300' : 'text-violet-400'} mt-1">
                            ${officer.role}
                        </p>
                        <p class="text-xs sm:text-[13px] text-slate-400 leading-relaxed mt-3 max-w-xs">
                            ${officer.focus}
                        </p>
                    </div>
                </div>
            `;
        }

        function renderOrgSection() {
            if (!document.getElementById('org-hierarchy-view')) return;
            const list = i18nData[currentLang].officers;
            const map = Object.fromEntries(list.map(o => [o.id, o]));

            document.getElementById('org-hierarchy-view').innerHTML = `
                <div class="flex flex-col items-center">
                    <div class="w-full max-w-md">${createOfficerCard(map.ketua)}</div>
                    <div class="connector-v h-8 sm:h-10"></div>
                    <div class="w-full max-w-sm">${createOfficerCard(map.wku)}</div>
                    <div class="connector-v h-8 sm:h-10"></div>

                    <div class="hidden lg:block w-[56%] relative">
                        <div class="connector-h w-full"></div>
                        <div class="connector-v h-8 absolute left-0 top-0"></div>
                        <div class="connector-v h-8 absolute right-0 top-0"></div>
                    </div>

                    <div class="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 lg:mt-8">
                        <div class="flex flex-col items-center">
                            <div class="w-full max-w-sm">${createOfficerCard(map.sekjen)}</div>
                            <div class="connector-v h-8"></div>
                            <div class="hidden sm:block w-[56%] relative">
                                <div class="connector-h w-full"></div>
                                <div class="connector-v h-7 absolute left-0 top-0"></div>
                                <div class="connector-v h-7 absolute right-0 top-0"></div>
                            </div>
                            <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-5 sm:mt-7">
                                ${createOfficerCard(map.wajen1, 'h-full')}
                                ${createOfficerCard(map.wajen2, 'h-full')}
                            </div>
                        </div>

                        <div class="flex flex-col items-center">
                            <div class="w-full max-w-sm">${createOfficerCard(map.bendum)}</div>
                            <div class="connector-v h-8 lg:h-[60px]"></div>
                            <div class="w-full max-w-sm">${createOfficerCard(map.wabendum, 'h-full')}</div>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('org-grid-view').innerHTML = `
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${list.map((officer, idx) => `
                        <div class="${idx === 0 ? 'sm:col-span-2 lg:col-span-3 max-w-xl mx-auto w-full' : ''}">
                            ${createOfficerCard(officer, 'h-full')}
                        </div>
                    `).join('')}
                </div>
            `;

            document.getElementById('org-directory-body').innerHTML = list.map((officer, idx) => {
                const name = (officerNames[officer.id] || '').trim() || '[Isi Nama]';
                const monogram = getInitials(name, officer.initials);
                return `
                    <tr class="hover:bg-white/[0.02] transition-colors">
                        <td class="py-4 pr-4 font-display font-bold text-slate-500">0${idx + 1}</td>
                        <td class="py-4 px-4">
                            <div class="flex items-center gap-3">
                                <span class="w-9 h-9 rounded-xl gradient-bg text-white font-display font-bold text-xs flex items-center justify-center shrink-0">${monogram}</span>
                                <span class="font-display font-bold text-white whitespace-nowrap">${name}</span>
                            </div>
                        </td>
                        <td class="py-4 px-4">
                            <span class="inline-block px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-blue-200 whitespace-nowrap">${officer.role}</span>
                        </td>
                        <td class="py-4 pl-4 text-slate-400 hidden md:table-cell">${officer.focus}</td>
                    </tr>
                `;
            }).join('');
        }

        function switchOrgView(view) {
            currentOrgView = view;
            const hierarchyEl = document.getElementById('org-hierarchy-view');
            const gridEl = document.getElementById('org-grid-view');
            const chartBtn = document.getElementById('view-chart-btn');
            const gridBtn = document.getElementById('view-grid-btn');

            if (view === 'chart') {
                hierarchyEl.classList.remove('hidden');
                gridEl.classList.add('hidden');
                chartBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all bg-white/15 text-white shadow-sm';
                gridBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all text-slate-400 hover:text-white';
            } else {
                hierarchyEl.classList.add('hidden');
                gridEl.classList.remove('hidden');
                gridBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all bg-white/15 text-white shadow-sm';
                chartBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all text-slate-400 hover:text-white';
            }
            lucide.createIcons();
            initSpotlightEffect();
        }

        function showPage(page, hash) {
            const file = { home: 'index.html', structure: 'struktur.html', gallery: 'galeri.html' }[page];
            if (page === currentPage) {
                const target = hash && document.querySelector(hash);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
                else window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                try { sessionStorage.setItem('lewati_intro', '1'); } catch (e) {}
                location.href = file + (hash && hash !== '#top' ? hash : '');
            }
        }

        function openJoinModal(type) {
            const modal = document.getElementById('join-modal');
            document.getElementById('join-form').classList.remove('hidden');
            document.getElementById('join-success').classList.add('hidden');
            document.getElementById('category-select').value = type;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeJoinModal() {
            const modal = document.getElementById('join-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function handleFormSubmit(e) {
            e.preventDefault();
            document.getElementById('join-form').classList.add('hidden');
            document.getElementById('join-success').classList.remove('hidden');
            lucide.createIcons();
        }

        function initSpotlightEffect() {
            document.querySelectorAll('.spotlight-card').forEach(card => {
                card.onmousemove = (e) => {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                };
            });
        }

        let revealObserver;
        function initRevealObserver() {
            if (revealObserver) revealObserver.disconnect();
            revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('is-visible');
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
            document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
        }

        let ticking = false;
        function updateScrollEffects() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            const progressBar = document.getElementById('scroll-progress');
            if (progressBar) progressBar.style.width = `${progress}%`;

            const pill = document.getElementById('floating-pill');
            if (pill) {
                if (scrollTop > 24) pill.classList.add('scrolled');
                else pill.classList.remove('scrolled');
            }

            // Sticky stacking card depth effect on home view
            if (currentPage === 'home') {
                const cards = document.querySelectorAll('.stack-card');
                cards.forEach((card, i) => {
                    const next = cards[i + 1];
                    if (!next) return;
                    const rect = card.getBoundingClientRect();
                    const nextRect = next.getBoundingClientRect();
                    const overlap = Math.max(0, Math.min(1, (window.innerHeight * 0.65 - nextRect.top) / 360));
                    if (rect.top <= 140) {
                        const scale = 1 - overlap * 0.045;
                        const brightness = 1 - overlap * 0.25;
                        card.style.transform = `scale(${scale.toFixed(3)})`;
                        card.style.filter = `brightness(${brightness.toFixed(3)})`;
                    } else {
                        card.style.transform = 'scale(1)';
                        card.style.filter = 'brightness(1)';
                    }
                });
            }
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        }, { passive: true });

        function setLanguage(lang) {
            currentLang = lang;
            try { localStorage.setItem('api_lang', lang); } catch (e) {}
            document.documentElement.lang = lang;

            const btnId = document.getElementById('btn-id');
            const btnEn = document.getElementById('btn-en');
            if (lang === 'id') {
                btnId.className = 'px-2 py-1 rounded-full text-[11px] font-bold transition-all bg-white/15 text-white shadow-sm';
                btnEn.className = 'px-2 py-1 rounded-full text-[11px] font-bold transition-all text-slate-400 hover:text-white';
            } else {
                btnEn.className = 'px-2 py-1 rounded-full text-[11px] font-bold transition-all bg-white/15 text-white shadow-sm';
                btnId.className = 'px-2 py-1 rounded-full text-[11px] font-bold transition-all text-slate-400 hover:text-white';
            }

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (i18nData[lang][key]) el.textContent = i18nData[lang][key];
            });

            renderBentoGrid();
            renderValuesGrid();
            renderStackingCards();
            renderOrgSection();
            renderGallery();
            lucide.createIcons();
            initSpotlightEffect();
            initRevealObserver();
            updateScrollEffects();
        }

        window.addEventListener('DOMContentLoaded', () => {
            let saved = 'id';
            try { saved = localStorage.getItem('api_lang') || 'id'; } catch (e) {}
            setLanguage(saved);
            const target = location.hash && document.querySelector(location.hash);
            if (target) setTimeout(() => target.scrollIntoView(), 100);
        });
    
        // Kembang api ringan di hero
        (function () {
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const cv = document.getElementById('fireworks');
            if (!cv) return;
            const ctx = cv.getContext('2d');
            let w, h, sparks = [], last = 0;
            const size = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight; };
            addEventListener('resize', size); size();
            (function frame(t) {
                requestAnimationFrame(frame);
                if (!w || currentPage !== 'home') { if (cv.offsetWidth) size(); return; }
                if (scrollY > h) return;
                if (t - last > 900) {
                    last = t;
                    const x = Math.random() < 0.5 ? Math.random() * w * 0.22 : w - Math.random() * w * 0.22;
                    const y = 90 + Math.random() * h * 0.4, c = ['#ffffff', '#9fd8ff', '#ffc2da', '#ffe29a'][Math.random() * 4 | 0];
                    for (let i = 0; i < 46; i++) {
                        const a = i / 46 * Math.PI * 2, v = 0.7 + Math.random() * 1.8;
                        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c });
                    }
                }
                ctx.clearRect(0, 0, w, h);
                sparks = sparks.filter(p => (p.life -= 0.012) > 0);
                for (const p of sparks) {
                    p.x += p.vx; p.y += p.vy; p.vy += 0.012; p.vx *= 0.985; p.vy *= 0.985;
                    ctx.globalAlpha = p.life; ctx.strokeStyle = p.c; ctx.lineWidth = 1.6;
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 5, p.y - p.vy * 5); ctx.stroke();
                }
            })(0);
        })();
    