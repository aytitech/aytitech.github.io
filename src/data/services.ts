export interface LocalizedService {
	title: string;
	summary: string;
	capabilities: string[];
	outcomes: string[];
}

export interface Service {
	slug: string;
	group: 'Cloud' | 'DevOps' | 'Platform' | 'Talent';
	color: 'yellow' | 'teal' | 'blue' | 'purple';
	en: LocalizedService;
	tr: LocalizedService;
	de: LocalizedService;
}

export const services: Service[] = [
	{
		slug: 'sovereign-cloud-native-platform', group: 'Platform', color: 'blue',
		en: { title: 'Sovereign Cloud Native Platform', summary: 'Run a modern application platform where your data, infrastructure and operating model remain under your control.', capabilities: ['Sovereignty and architecture assessment', 'Kubernetes platform and open-source foundations', 'GitOps, CI/CD and developer self-service', 'Managed operations, security and resilience', 'Team enablement and knowledge transfer'], outcomes: ['Control over data location and platform operations', 'Reduced dependency on any single infrastructure provider', 'A portable Cloud Native operating model', 'Transparent and optimizable total cost of ownership', 'An enabled internal team, not a black box'] },
		tr: { title: 'Sovereign Cloud Native Platform', summary: 'Verinizin, altyapınızın ve işletim modelinizin kontrolü sizde kalırken modern bir uygulama platformu çalıştırın.', capabilities: ['Veri egemenliği ve mimari değerlendirme', 'Kubernetes platformu ve açık kaynak temeller', 'GitOps, CI/CD ve developer self-service', 'Yönetilen operasyon, güvenlik ve dayanıklılık', 'Ekip yetkinleştirme ve bilgi transferi'], outcomes: ['Veri konumu ve platform operasyonu üzerinde kontrol', 'Tek bir altyapı sağlayıcısına daha düşük bağımlılık', 'Taşınabilir Cloud Native işletim modeli', 'Şeffaf ve optimize edilebilir toplam sahip olma maliyeti', 'Black box yerine yetkinleşmiş iç ekip'] },
		de: { title: 'Sovereign Cloud Native Platform', summary: 'Betreiben Sie eine moderne Anwendungsplattform, bei der Daten, Infrastruktur und Betriebsmodell unter Ihrer Kontrolle bleiben.', capabilities: ['Souveränitäts- und Architekturanalyse', 'Kubernetes-Plattform und Open-Source-Grundlagen', 'GitOps, CI/CD und Developer-Self-Service', 'Gemanagte Operationen, Sicherheit und Resilienz', 'Team-Enablement und Wissenstransfer'], outcomes: ['Kontrolle über Datenstandort und Plattformbetrieb', 'Geringere Abhängigkeit von einem einzelnen Infrastrukturanbieter', 'Ein portables Cloud-Native-Betriebsmodell', 'Transparente und optimierbare Gesamtbetriebskosten', 'Ein befähigtes internes Team statt einer Blackbox'] },
	},
	{
		slug: 'cloud-cost-optimization', group: 'Cloud', color: 'yellow',
		en: { title: 'Cloud Cost Optimization', summary: 'Reduce cloud spend while protecting performance, resilience and delivery speed.', capabilities: ['Cost and usage assessment', 'Rightsizing and commitment strategy', 'FinOps governance and reporting'], outcomes: ['Clear ownership and cost visibility', 'Prioritized savings with measured impact', 'A repeatable optimization operating model'] },
		tr: { title: 'Bulut Maliyet Optimizasyonu', summary: 'Performans, dayanıklılık ve teslimat hızını korurken cloud harcamalarını azaltın.', capabilities: ['Maliyet ve kullanım değerlendirmesi', 'Rightsizing ve taahhüt stratejisi', 'FinOps governance ve raporlama'], outcomes: ['Net sahiplik ve maliyet görünürlüğü', 'Etkisi ölçülen öncelikli tasarruflar', 'Tekrarlanabilir optimizasyon işletim modeli'] },
		de: { title: 'Cloud-Kostenoptimierung', summary: 'Senken Sie Cloud-Ausgaben, ohne Leistung, Resilienz und Liefergeschwindigkeit zu gefährden.', capabilities: ['Kosten- und Nutzungsanalyse', 'Rightsizing und Commitment-Strategie', 'FinOps-Governance und Reporting'], outcomes: ['Klare Verantwortlichkeiten und Kostentransparenz', 'Priorisierte Einsparungen mit messbarer Wirkung', 'Ein wiederholbares Optimierungs-Betriebsmodell'] },
	},
	{
		slug: 'infrastructure-modernization-cloud-migration', group: 'Cloud', color: 'yellow',
		en: { title: 'Infrastructure Modernization and Cloud Migration', summary: 'Modernize applications and infrastructure through a safe, measurable migration path.', capabilities: ['Portfolio and dependency assessment', 'Landing zone and migration design', 'Migration waves and modernization'], outcomes: ['Lower migration risk and disruption', 'Secure, governed cloud foundations', 'A roadmap tied to business outcomes'] },
		tr: { title: 'Altyapı Modernizasyonu ve Bulut Geçişi', summary: 'Uygulama ve altyapıları güvenli, ölçülebilir bir migration yoluyla modernize edin.', capabilities: ['Portföy ve bağımlılık değerlendirmesi', 'Landing zone ve migration tasarımı', 'Migration dalgaları ve modernizasyon'], outcomes: ['Daha düşük geçiş riski ve kesinti', 'Güvenli ve yönetilen cloud temeli', 'İş sonuçlarına bağlı yol haritası'] },
		de: { title: 'Infrastrukturmodernisierung und Cloud-Migration', summary: 'Modernisieren Sie Anwendungen und Infrastruktur über einen sicheren, messbaren Migrationspfad.', capabilities: ['Portfolio- und Abhängigkeitsanalyse', 'Landing-Zone- und Migrationsdesign', 'Migrationswellen und Modernisierung'], outcomes: ['Geringeres Migrationsrisiko und weniger Unterbrechungen', 'Sichere, gemanagte Cloud-Grundlagen', 'Eine an Geschäftsergebnisse geknüpfte Roadmap'] },
	},
	{
		slug: 'managed-cloud-services', group: 'Cloud', color: 'yellow',
		en: { title: 'Managed Cloud Services', summary: 'Operate AWS and Azure environments with proactive support, security and cost control.', capabilities: ['Monitoring and incident response', 'Configuration, backup and recovery', 'Security, compliance and cost operations'], outcomes: ['Reliable day-two cloud operations', 'Reduced operational load on product teams', 'Visible service health and improvement'] },
		tr: { title: 'Bulut Yönetim Hizmetleri', summary: 'AWS ve Azure ortamlarını proaktif destek, güvenlik ve maliyet kontrolüyle işletin.', capabilities: ['Monitoring ve incident response', 'Konfigürasyon, backup ve recovery', 'Güvenlik, uyum ve maliyet operasyonu'], outcomes: ['Güvenilir day-two cloud operasyonu', 'Ürün ekiplerinde azalan operasyon yükü', 'Görünür servis sağlığı ve iyileştirme'] },
		de: { title: 'Managed Cloud Services', summary: 'Betreiben Sie AWS- und Azure-Umgebungen mit proaktivem Support, Sicherheit und Kostenkontrolle.', capabilities: ['Monitoring und Incident Response', 'Konfiguration, Backup und Recovery', 'Sicherheits-, Compliance- und Kostenbetrieb'], outcomes: ['Zuverlässiger Day-2-Cloud-Betrieb', 'Weniger operative Last für Produktteams', 'Sichtbarer Servicezustand und Verbesserung'] },
	},
	{
		slug: 'devops-capability-assessment', group: 'DevOps', color: 'teal',
		en: { title: 'DevOps Capability Assessment', summary: 'Establish how work flows today and where engineering investment will create the most value.', capabilities: ['Value-stream and maturity assessment', 'DORA metrics and delivery baseline', 'Prioritized improvement roadmap'], outcomes: ['Evidence-based view of delivery performance', 'Shared priorities across teams', 'Measurable transformation goals'] },
		tr: { title: 'DevOps Yetenek Değerlendirmesi', summary: 'İşin bugün nasıl aktığını ve mühendislik yatırımının en fazla değeri nerede yaratacağını belirleyin.', capabilities: ['Değer akışı ve olgunluk değerlendirmesi', 'DORA metrikleri ve teslimat baseline', 'Öncelikli iyileştirme yol haritası'], outcomes: ['Teslimat performansının kanıta dayalı görünümü', 'Ekipler arasında ortak öncelikler', 'Ölçülebilir dönüşüm hedefleri'] },
		de: { title: 'DevOps-Fähigkeitsanalyse', summary: 'Ermitteln Sie, wie Arbeit heute fließt und wo Engineering-Investitionen den größten Wert schaffen.', capabilities: ['Wertstrom- und Reifegradanalyse', 'DORA-Metriken und Delivery-Baseline', 'Priorisierte Verbesserungs-Roadmap'], outcomes: ['Evidenzbasierte Sicht auf die Lieferperformance', 'Gemeinsame Prioritäten über Teams hinweg', 'Messbare Transformationsziele'] },
	},
	{
		slug: 'ci-cd-design-implementation', group: 'DevOps', color: 'teal',
		en: { title: 'CI/CD Design and Implementation', summary: 'Build secure, maintainable delivery pipelines that shorten feedback and release cycles.', capabilities: ['Pipeline and branching design', 'Automated quality and security controls', 'Progressive delivery and environment governance'], outcomes: ['Faster, safer software releases', 'Reusable delivery standards', 'Lower change failure rate'] },
		tr: { title: 'CI/CD Tasarımı ve Uygulaması', summary: 'Geri bildirim ve release döngülerini kısaltan güvenli, sürdürülebilir delivery pipeline’ları kurun.', capabilities: ['Pipeline ve branching tasarımı', 'Otomatik kalite ve güvenlik kontrolleri', 'Progressive delivery ve environment governance'], outcomes: ['Daha hızlı ve güvenli release’ler', 'Tekrar kullanılabilir teslimat standartları', 'Daha düşük change failure rate'] },
		de: { title: 'CI/CD-Design und -Implementierung', summary: 'Bauen Sie sichere, wartbare Delivery-Pipelines, die Feedback- und Release-Zyklen verkürzen.', capabilities: ['Pipeline- und Branching-Design', 'Automatisierte Qualitäts- und Sicherheitskontrollen', 'Progressive Delivery und Environment-Governance'], outcomes: ['Schnellere, sicherere Software-Releases', 'Wiederverwendbare Lieferstandards', 'Geringere Change-Failure-Rate'] },
	},
	{
		slug: 'devops-coaching', group: 'DevOps', color: 'teal',
		en: { title: 'DevOps Coaching', summary: 'Change delivery practices through pairing, facilitation and hands-on technical guidance.', capabilities: ['Team coaching and office hours', 'Practice design and adoption', 'Leadership and operating-model facilitation'], outcomes: ['Stronger internal decision-making', 'New practices applied to real work', 'Sustainable continuous improvement'] },
		tr: { title: 'DevOps Koçluğu', summary: 'Pairing, facilitation ve uygulamalı teknik rehberlikle teslimat pratiklerini değiştirin.', capabilities: ['Ekip koçluğu ve ofis saatleri', 'Pratik tasarımı ve adaptasyon', 'Liderlik ve işletim modeli facilitation'], outcomes: ['Daha güçlü iç karar verme yeteneği', 'Gerçek işe uygulanan yeni pratikler', 'Sürdürülebilir sürekli iyileştirme'] },
		de: { title: 'DevOps-Coaching', summary: 'Verändern Sie Delivery-Praktiken durch Pairing, Facilitation und praxisnahe technische Anleitung.', capabilities: ['Team-Coaching und Office Hours', 'Praxisdesign und -einführung', 'Leadership- und Betriebsmodell-Facilitation'], outcomes: ['Stärkere interne Entscheidungsfindung', 'Neue Praktiken, auf echte Arbeit angewendet', 'Nachhaltige kontinuierliche Verbesserung'] },
	},
	{
		slug: 'containerization-platform-management', group: 'Platform', color: 'blue',
		en: { title: 'Containerization and Platform Management', summary: 'Create a reliable container platform that gives teams a safe path to production.', capabilities: ['Container and Kubernetes architecture', 'Platform automation and self-service', 'Operations, observability and reliability'], outcomes: ['Consistent application delivery', 'Reduced platform toil', 'A scalable developer experience'] },
		tr: { title: 'Konteynerleştirme ve Platform Yönetimi', summary: 'Ekiplere production’a güvenli bir yol sunan güvenilir container platformu oluşturun.', capabilities: ['Container ve Kubernetes mimarisi', 'Platform otomasyonu ve self-service', 'Operasyon, observability ve güvenilirlik'], outcomes: ['Tutarlı uygulama teslimatı', 'Azalan platform toil', 'Ölçeklenebilir developer experience'] },
		de: { title: 'Containerisierung und Plattform-Management', summary: 'Schaffen Sie eine zuverlässige Container-Plattform, die Teams einen sicheren Weg in die Produktion bietet.', capabilities: ['Container- und Kubernetes-Architektur', 'Plattform-Automatisierung und Self-Service', 'Betrieb, Observability und Zuverlässigkeit'], outcomes: ['Konsistente Anwendungsauslieferung', 'Weniger Plattform-Toil', 'Skalierbare Developer Experience'] },
	},
	{
		slug: 'cloud-infrastructure-devops-security', group: 'Platform', color: 'blue',
		en: { title: 'Cloud, Infrastructure and DevOps Security', summary: 'Integrate security into cloud foundations, platforms and software delivery workflows.', capabilities: ['Cloud and platform security assessment', 'Identity, policy and supply-chain controls', 'DevSecOps automation and enablement'], outcomes: ['Security earlier in delivery', 'Consistent technical controls', 'Lower operational and compliance risk'] },
		tr: { title: 'Bulut, Altyapı ve DevOps Güvenliği', summary: 'Güvenliği cloud temellerine, platformlara ve yazılım teslimat akışlarına entegre edin.', capabilities: ['Cloud ve platform güvenlik değerlendirmesi', 'Identity, policy ve supply-chain kontrolleri', 'DevSecOps otomasyonu ve enablement'], outcomes: ['Teslimatta daha erken güvenlik', 'Tutarlı teknik kontroller', 'Daha düşük operasyon ve uyum riski'] },
		de: { title: 'Cloud-, Infrastruktur- und DevOps-Sicherheit', summary: 'Integrieren Sie Sicherheit in Cloud-Grundlagen, Plattformen und Software-Delivery-Workflows.', capabilities: ['Cloud- und Plattform-Sicherheitsanalyse', 'Identity-, Policy- und Supply-Chain-Kontrollen', 'DevSecOps-Automatisierung und Enablement'], outcomes: ['Sicherheit früher in der Lieferung', 'Konsistente technische Kontrollen', 'Geringeres operatives und Compliance-Risiko'] },
	},
	{
		slug: 'data-management-analytics', group: 'Platform', color: 'blue',
		en: { title: 'Data Management and Analytics', summary: 'Build governed data foundations that turn operational data into usable insight.', capabilities: ['Data-platform and workload assessment', 'Architecture, integration and governance', 'Observability, quality and lifecycle management'], outcomes: ['Trusted and accessible data', 'Scalable analytics foundations', 'Clear governance and ownership'] },
		tr: { title: 'Veri Yönetimi ve Analitik', summary: 'Operasyonel veriyi kullanılabilir içgörüye dönüştüren yönetilen veri temelleri kurun.', capabilities: ['Data platformu ve workload değerlendirmesi', 'Mimari, entegrasyon ve governance', 'Observability, kalite ve lifecycle yönetimi'], outcomes: ['Güvenilir ve erişilebilir veri', 'Ölçeklenebilir analitik temeli', 'Net governance ve sahiplik'] },
		de: { title: 'Datenmanagement und Analytics', summary: 'Bauen Sie gemanagte Daten-Grundlagen, die operative Daten in nutzbare Erkenntnisse verwandeln.', capabilities: ['Datenplattform- und Workload-Analyse', 'Architektur, Integration und Governance', 'Observability, Qualität und Lifecycle-Management'], outcomes: ['Vertrauenswürdige und zugängliche Daten', 'Skalierbare Analytics-Grundlagen', 'Klare Governance und Verantwortlichkeiten'] },
	},
	{
		slug: 'outsourced-it-talent', group: 'Talent', color: 'purple',
		en: { title: 'Outsourced IT Talent', summary: 'Extend cloud and DevOps teams with engineers who can contribute in your operating context.', capabilities: ['Role and capability definition', 'Technical matching and onboarding', 'Delivery integration and ongoing support'], outcomes: ['Faster access to specialist capability', 'Lower onboarding risk', 'Flexible team capacity'] },
		tr: { title: 'Dış Kaynaklı BT Yetenekleri', summary: 'Cloud ve DevOps ekiplerini işletim bağlamınıza katkı sunabilen mühendislerle genişletin.', capabilities: ['Rol ve yetkinlik tanımı', 'Teknik eşleştirme ve onboarding', 'Teslimat entegrasyonu ve sürekli destek'], outcomes: ['Uzman yetkinliğe daha hızlı erişim', 'Daha düşük onboarding riski', 'Esnek ekip kapasitesi'] },
		de: { title: 'Ausgelagerte IT-Fachkräfte', summary: 'Erweitern Sie Cloud- und DevOps-Teams mit Ingenieuren, die in Ihrem Betriebskontext beitragen können.', capabilities: ['Rollen- und Kompetenzdefinition', 'Technisches Matching und Onboarding', 'Lieferintegration und laufender Support'], outcomes: ['Schnellerer Zugang zu Fachkompetenz', 'Geringeres Onboarding-Risiko', 'Flexible Teamkapazität'] },
	},
	{
		slug: 'headhunting', group: 'Talent', color: 'purple',
		en: { title: 'Technical Headhunting', summary: 'Find and assess specialist cloud, platform and DevOps professionals.', capabilities: ['Role calibration and market mapping', 'Technical screening and structured assessment', 'Candidate and hiring-process support'], outcomes: ['A stronger qualified candidate pool', 'Evidence-based hiring decisions', 'Reduced time spent by engineering leaders'] },
		tr: { title: 'Teknik Headhunting', summary: 'Cloud, platform ve DevOps alanlarında uzman profesyonelleri bulun ve değerlendirin.', capabilities: ['Rol kalibrasyonu ve pazar haritalama', 'Teknik screening ve yapılandırılmış değerlendirme', 'Aday ve işe alım süreci desteği'], outcomes: ['Daha güçlü nitelikli aday havuzu', 'Kanıta dayalı işe alım kararları', 'Teknik liderler için azalan zaman yükü'] },
		de: { title: 'Technisches Headhunting', summary: 'Finden und bewerten Sie spezialisierte Cloud-, Plattform- und DevOps-Fachkräfte.', capabilities: ['Rollenkalibrierung und Markt-Mapping', 'Technisches Screening und strukturierte Bewertung', 'Kandidaten- und Hiring-Prozess-Support'], outcomes: ['Ein stärkerer Pool qualifizierter Kandidaten', 'Evidenzbasierte Einstellungsentscheidungen', 'Weniger Zeitaufwand für Engineering-Leads'] },
	},
	{
		slug: 'technology-outsourcing', group: 'Talent', color: 'purple',
		en: { title: 'Technology Outsourcing', summary: 'Add accountable technical delivery capacity without building every capability internally.', capabilities: ['Scope and delivery-model design', 'Managed engineering capacity', 'Governance, reporting and knowledge transfer'], outcomes: ['Predictable delivery capacity', 'Access to multidisciplinary expertise', 'Knowledge retained by the organization'] },
		tr: { title: 'Teknoloji Dış Kaynak Kullanımı', summary: 'Her yetkinliği içeride kurmadan sorumluluk alan teknik teslimat kapasitesi ekleyin.', capabilities: ['Kapsam ve teslimat modeli tasarımı', 'Yönetilen mühendislik kapasitesi', 'Governance, raporlama ve bilgi transferi'], outcomes: ['Öngörülebilir teslimat kapasitesi', 'Çok disiplinli uzmanlığa erişim', 'Organizasyonda kalan bilgi'] },
		de: { title: 'Technologie-Outsourcing', summary: 'Fügen Sie verantwortliche technische Lieferkapazität hinzu, ohne jede Fähigkeit intern aufzubauen.', capabilities: ['Scope- und Delivery-Modell-Design', 'Gemanagte Engineering-Kapazität', 'Governance, Reporting und Wissenstransfer'], outcomes: ['Vorhersehbare Lieferkapazität', 'Zugang zu multidisziplinärer Expertise', 'Wissen bleibt in der Organisation'] },
	},
];
