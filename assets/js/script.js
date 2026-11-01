const translations = {
  en: {
    navHome: "Home", navAbout: "About", navSkills: "Skills", navExperience: "Work Experience", navCertifications: "Training & Certifications",
    experienceEyebrow: "WHERE I'VE CONTRIBUTED", experienceTitle: 'Experience that <span>shapes me.</span>', experienceIntro: "Practical experience in IT support, computer networks, and backend web development.",
    experienceType1: "INTERNSHIP / PRACTICAL WORK", experiencePlace1: "SMK Dharma Patra Pangkalan Brandan", experienceRole1: "IT Support & Computer Network Maintenance", experienceDesc1: "Supported day-to-day computer and network operations in a school environment.", experienceTask1a: "Performed computer network maintenance.", experienceTask1b: "Diagnosed and troubleshot computer hardware and software issues.", experienceTask1c: "Installed and reconfigured operating systems.",
    experienceType2: "WEB DEVELOPMENT PROJECT", experiencePlace2: "University Study Program", experienceRole2: "Backend Web Developer", experienceDesc2: "Contributed to the development of a study program/department website, focusing on its backend.", experienceTask2a: "Developed backend features and website functionality.", experienceTask2b: "Managed website data and content-related operations.", experienceTask2c: "Connected system requirements with the website interface.",
    certEyebrow: "LEARNING & GROWTH", certTitle: 'Training & <span>certifications.</span>', certIntro: "Training experiences that helped me explore mobile development and user-centered design.", certMobile: "Mobile Application Development", certUiux: "UI/UX Design", viewCertificate: "View certificate ↗", certNote: "Select a card to preview its certificate.", certModalEyebrow: "TRAINING CERTIFICATE", certModalFallback: "Add your certificate image to the matching file in assets/images/certificates/ to display it here.",
    navProjects: "Projects", navContact: "Contact", letsTalk: "Let's talk",
    availability: "Open to opportunities", heroEyebrow: "", heroTitle: 'HELLO,<br>I`M <span>HANIFUL FIKRI</span>',
    heroDescription: "I'm a Software Developer interested in building useful web and mobile applications, exploring technology, and turning real-world problems into practical solutions.",
    viewWork: "Explore my work", downloadCv: "Download CV", codeLabel: "Thoughtful solutions", visualCaption: "SOFTWARE DEVELOPER", scrollExplore: "SCROLL TO EXPLORE",
    aboutEyebrow: "GET TO KNOW ME", aboutTitle: 'A little about <span>me.</span>',
    aboutLead: "I enjoy creating digital products that are not only functional, but also solve problems and make things easier for people.",
    aboutBody: "An Informatics Engineering graduate from Universitas Malikussaleh with experience in developing a website for the study program during university. Additionally, gained practical experience at SMK Dharma Patra Pangkalan Brandan, working on computer network maintenance, computer troubleshooting, and operating system installation and reconfiguration. Passionate about continuously developing skills in information technology and ready to learn and adapt to a professional working environment.",
    factOne: "Curious by nature", factTwo: "Focused on solutions", factThree: "Always learning", skillsEyebrow: "WHAT I WORK WITH", skillsTitle: 'Tools of my <span>trade.</span>',
    technicalSkills: "Technical Skills",
    technicalSkillsDesc: "Technologies and tools I use to build and develop solutions.",
    programmingLanguages: "Programming Languages",
    frameworksTechnologies: "Frameworks & Technologies",
    databaseTools: "Database & Development Tools",
    softwarePlatforms: "Software & Platforms",
    personalSkills: "Personal Skills",
    personalSkillsDesc: "Personal qualities that support my work and collaboration.",
    problemSolving: "Problem Solving",
    problemSolvingDesc: "Capable of analyzing problems and finding effective solutions.",
    adaptability: "Adaptability",
    adaptabilityDesc: "Able to adjust quickly to new environments and challenges.",
    timeManagement: "Time Management",
    timeManagementDesc: "Skilled at managing time and prioritizing tasks efficiently.",
    teamwork: "Teamwork",
    teamworkDesc: "Able to work effectively with others to achieve common goals.",
    criticalThinking: "Critical Thinking",
    criticalThinkingDesc: "Able to evaluate information logically and make informed decisions.",
    continuousLearning: "Continuous Learning",
    continuousLearningDesc: "Committed to continuously developing knowledge and skills.",
    collaboration: "Collaboration",
    collaborationDesc: "Able to cooperate, share ideas, and contribute to team success.",
    communication: "Communication",
    communicationDesc: "Able to communicate ideas clearly and effectively.",
    skillsIntro: "A selection of technologies I've used while building projects and exploring software development.",
    projectsEyebrow: "SELECTED WORK", projectsTitle: "Things I've <span>built.</span>", projectsIntro: "A few projects that represent my learning journey and interests.",
    sentimentDesc: "A web-based application to analyze Indonesian app reviews using text preprocessing and machine learning classification.",
    santaporaDesc: "A mobile application concept for recording food intake and tracking daily nutrition information.",
    prodiDesc: "An informational website for a university study program, featuring content management and public information pages.",
    arDesc: "An augmented reality concept for simulating document-service procedures in a faculty building.",
    satsetDesc: "A daily financial tracking application that helps users quickly and easily record their income and expenses without complicated processes.",
    findlyDesc: "A mobile application that helps users discover nearby daily services and essential needs quickly and conveniently.",
    quizDesc: "A simple quiz game application featuring general knowledge questions to challenge users and test their knowledge through an interactive gaming experience.",
    sourceCode: "Source code ↗", projectDisclaimer: "",
    contactEyebrow: "GET IN TOUCH", contactTitle: "Have an idea?<br><span>Let's build it.</span>", contactText: "I'm open to conversations about opportunities, collaboration, and interesting projects.",
    basedIn: "Based in Indonesia", footerText: "Designed & built with care.", backTop: "Back to top ↑"
  },
  id: {
    navHome: "Beranda", navAbout: "Tentang", navSkills: "Keahlian", navExperience: "Pengalaman Kerja", navCertifications: "Pelatihan & Sertifikasi",
    experienceEyebrow: "PENGALAMAN SAYA", experienceTitle: 'Pengalaman yang <span>membentuk saya.</span>', experienceIntro: "Pengalaman praktis dalam dukungan TI, jaringan komputer, dan pengembangan backend website.",
    experienceType1: "PRAKTIK KERJA LAPANGAN", experiencePlace1: "SMK Dharma Patra Pangkalan Brandan", experienceRole1: "IT Support & Pemeliharaan Jaringan Komputer", experienceDesc1: "Mendukung operasional komputer dan jaringan di lingkungan sekolah.", experienceTask1a: "Melakukan pemeliharaan jaringan komputer.", experienceTask1b: "Melakukan diagnosis dan troubleshooting perangkat keras maupun perangkat lunak komputer.", experienceTask1c: "Melakukan instalasi dan konfigurasi ulang sistem operasi.",
    experienceType2: "PROYEK PENGEMBANGAN WEBSITE", experiencePlace2: "Website Program Studi", experienceRole2: "Backend Web Developer", experienceDesc2: "Berkontribusi dalam pengembangan website program studi/jurusan dengan berfokus pada bagian backend.", experienceTask2a: "Mengembangkan fitur backend dan fungsionalitas website.", experienceTask2b: "Mengelola data website dan proses yang berkaitan dengan konten.", experienceTask2c: "Menghubungkan kebutuhan sistem dengan tampilan website.",
    certEyebrow: "PEMBELAJARAN & PENGEMBANGAN", certTitle: 'Pelatihan & <span>sertifikasi.</span>', certIntro: "Pengalaman pelatihan yang membantu saya mendalami pengembangan aplikasi mobile dan desain yang berpusat pada pengguna.", certMobile: "Pengembangan Aplikasi Mobile", certUiux: "Desain UI/UX", viewCertificate: "Lihat sertifikat ↗", certNote: "Pilih kartu untuk melihat pratinjau sertifikat.", certModalEyebrow: "SERTIFIKAT PELATIHAN", certModalFallback: "Tambahkan gambar sertifikat pada file yang sesuai di assets/images/certificates/ agar dapat ditampilkan di sini.",
    navProjects: "Proyek", navContact: "Kontak", letsTalk: "Hubungi saya",
    availability: "Terbuka untuk peluang", heroEyebrow: "", heroTitle: 'HAI,  <br> SAYA<span> HANIFUL FIKRI</span>',
    heroDescription: "Saya seorang Software Developer yang tertarik membangun aplikasi web dan mobile yang bermanfaat, mengeksplorasi teknologi, serta mengubah permasalahan nyata menjadi solusi praktis.",
    viewWork: "Lihat proyek saya", downloadCv: "Unduh CV", codeLabel: "Solusi yang terencana", visualCaption: "SOFTWARE DEVELOPER", scrollExplore: "GULIR UNTUK MENJELAJAHI",
    aboutEyebrow: "KENALI SAYA", aboutTitle: 'Sedikit tentang <span>saya.</span>',
    aboutLead: "Saya senang membuat produk digital yang tidak hanya berfungsi, tetapi juga mampu menyelesaikan masalah dan memudahkan aktivitas penggunanya.",
    aboutBody: "Lulusan Program Studi Teknik Informatika Universitas Malikussaleh yang memiliki pengalaman dalam pengembangan website untuk program studi selama masa perkuliahan. Selain itu, memiliki pengalaman Kerja Praktik Industri di SMK Dharma Patra Pangkalan Brandan dengan tugas pemeliharaan jaringan komputer, troubleshooting perangkat komputer, serta instalasi dan konfigurasi ulang sistem operasi. Memiliki ketertarikan untuk terus mengembangkan kemampuan di bidang teknologi informasi serta siap belajar dan beradaptasi dengan lingkungan kerja profesional.",
    factOne: "Memiliki rasa ingin tahu", factTwo: "Berorientasi pada solusi", factThree: "Terus belajar", skillsEyebrow: "TEKNOLOGI YANG DIGUNAKAN", skillsTitle: 'Perangkat dalam <span>berkarya.</span>',
    technicalSkills: "Keahlian Teknis",
    technicalSkillsDesc: "Teknologi dan alat yang saya gunakan untuk membangun dan mengembangkan berbagai solusi.",
    programmingLanguages: "Bahasa Pemrograman",
    frameworksTechnologies: "Framework & Teknologi",
    databaseTools: "Database & Alat Pengembangan",
    softwarePlatforms: "Perangkat Lunak & Platform",
    personalSkills: "Keahlian Personal",
    personalSkillsDesc: "Kualitas pribadi yang mendukung pekerjaan dan kemampuan saya dalam bekerja sama.",
    problemSolving: "Pemecahan Masalah",
    problemSolvingDesc: "Mampu menganalisis permasalahan dan menemukan solusi yang efektif.",
    adaptability: "Kemampuan Beradaptasi",
    adaptabilityDesc: "Mampu menyesuaikan diri dengan cepat terhadap lingkungan dan tantangan baru.",
    timeManagement: "Manajemen Waktu",
    timeManagementDesc: "Mampu mengatur waktu dan menentukan prioritas tugas secara efektif.",
    teamwork: "Kerja Sama Tim",
    teamworkDesc: "Mampu bekerja sama dengan orang lain untuk mencapai tujuan bersama.",
    criticalThinking: "Berpikir Kritis",
    criticalThinkingDesc: "Mampu mengevaluasi informasi secara logis dan mengambil keputusan yang tepat.",
    continuousLearning: "Pembelajaran Berkelanjutan",
    continuousLearningDesc: "Memiliki komitmen untuk terus mengembangkan pengetahuan dan keterampilan.",
    collaboration: "Kolaborasi",
    collaborationDesc: "Mampu bekerja sama, berbagi ide, dan berkontribusi dalam mencapai keberhasilan tim.",
    communication: "Komunikasi",
    communicationDesc: "Mampu menyampaikan ide dan informasi dengan jelas dan efektif.",
    skillsIntro: "Beberapa teknologi yang pernah saya gunakan dalam membangun proyek dan mempelajari pengembangan perangkat lunak.",
    projectsEyebrow: "KARYA PILIHAN", projectsTitle: 'Hal yang telah saya <span>bangun.</span>', projectsIntro: "Beberapa proyek yang mewakili perjalanan belajar dan ketertarikan saya.",
    sentimentDesc: "Aplikasi berbasis web untuk menganalisis ulasan aplikasi berbahasa Indonesia menggunakan preprocessing teks dan klasifikasi machine learning.",
    santaporaDesc: "Konsep aplikasi mobile untuk mencatat konsumsi makanan dan memantau informasi nutrisi harian.",
    prodiDesc: "Website informasi program studi perguruan tinggi yang dilengkapi pengelolaan konten dan halaman informasi publik.",
    arDesc: "Konsep augmented reality untuk simulasi prosedur pelayanan pengurusan berkas di lingkungan gedung fakultas.",
    satsetDesc: "Aplikasi pencatatan keuangan harian yang membantu pengguna mencatat pemasukan dan pengeluaran secara cepat, praktis, dan tanpa proses yang rumit.",
    findlyDesc: "Aplikasi mobile yang membantu pengguna menemukan berbagai layanan kebutuhan harian terdekat dengan cepat dan praktis.",
    quizDesc: "Aplikasi permainan kuis sederhana yang menyajikan berbagai pertanyaan pengetahuan umum untuk menguji dan menantang wawasan pengguna melalui pengalaman bermain yang interaktif.",
    sourceCode: "Kode sumber ↗", projectDisclaimer: "",
    contactEyebrow: "MARI TERHUBUNG", contactTitle: "Punya sebuah ide?<br><span>Mari wujudkan.</span>", contactText: "Saya terbuka untuk berdiskusi mengenai peluang, kolaborasi, dan proyek menarik.",
    basedIn: "Berbasis di Indonesia", footerText: "Dirancang & dibangun dengan sepenuh hati.", backTop: "Kembali ke atas ↑"
  }
};

let currentLanguage = "en";
const languageButton = document.querySelector(".language-toggle");
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelector(".lang-current").textContent = language.toUpperCase();
  document.querySelector(".lang-other").textContent = language === "en" ? "ID" : "EN";
}
languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "id" : "en"));

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Certificate preview modal
const certificateModal = document.getElementById("certificateModal");
const certificateModalTitle = document.getElementById("certificateModalTitle");
const certificateModalImage = document.getElementById("certificateModalImage");
const certificateModalFallback = document.getElementById("certificateModalFallback");
const certificateFiles = {
  mobile: { title: "Mobile Application Development", src: "assets/images/certificates/mobile-app-development.jpg" },
  uiux: { title: "UI/UX Design", src: "assets/images/certificates/ui-ux-design.jpg" }
};

document.querySelectorAll("[data-cert]").forEach((card) => {
  card.addEventListener("click", () => {
    const certificate = certificateFiles[card.dataset.cert];
    certificateModalTitle.textContent = certificate.title;
    certificateModalImage.src = certificate.src;
    certificateModalImage.alt = certificate.title + " certificate";
    certificateModalImage.style.display = "block";
    certificateModalFallback.style.display = "none";
    certificateModalImage.onerror = () => {
      certificateModalImage.style.display = "none";
      certificateModalFallback.style.display = "block";
    };
    certificateModal.classList.add("open");
    certificateModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  });
});

function closeCertificateModal() {
  certificateModal.classList.remove("open");
  certificateModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}
certificateModal.querySelectorAll("[data-close-cert]").forEach((element) => element.addEventListener("click", closeCertificateModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && certificateModal.classList.contains("open")) closeCertificateModal();
});
