import React, { useState } from 'react';
import { 
  Mail, 
  Linkedin, 
  Phone, 
  ExternalLink, 
  BookOpen, 
  Award, 
  Briefcase, 
  Code2, 
  Cpu, 
  Globe2, 
  GraduationCap, 
  FileText, 
  Check, 
  Copy, 
  Sparkles,
  ChevronRight,
  Download,
  Github,
  MapPin,
  ShieldCheck,
  Leaf
} from 'lucide-react';

// Trilingual content dictionary (EN, ZH, MS)
const content = {
  en: {
    nav: {
      about: "About",
      education: "Education",
      honors: "Honors",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills"
    },
    hero: {
      badge: "Environmental Science Undergraduate • UMS",
      location: "Kota Kinabalu, Sabah, Malaysia",
      status: "Open to opportunities & internships",
      name: "Lim Yu Tian (林妤恬)",
      headline: "Bridging environmental science, leadership, and digital tools.",
      bio: "Undergraduate student at Universiti Malaysia Sabah (UMS), focusing on environmental science, student organization operations, and practical digital tool development. JPA Scholar.",
      emailBtn: "Email Me",
      linkedinBtn: "LinkedIn",
      githubBtn: "GitHub",
      whatsappBtn: "WhatsApp",
      copyEmail: "Copy Email",
      copied: "Copied!",
      downloadCvBtn: "Download CV"
    },
    sections: {
      educationTitle: "Education & Academic Training",
      honorsTitle: "Honors & Awards",
      certificationsTitle: "Certifications",
      experienceTitle: "Experience & Leadership",
      projectsTitle: "Selected Projects",
      skillsTitle: "Skills & Languages"
    },
    education: [
      {
        institution: "Universiti Malaysia Sabah (UMS)",
        degree: "Bachelor of Science in Environmental Science (Hons)",
        faculty: "Faculty of Science and Technology (FST)",
        period: "2024 – Present",
        scholarship: "JPA Scholar (Jabatan Perkhidmatan Awam)",
        courseworkTitle: "Key Coursework & Training",
        coursework: [
          "Environmental Statistics",
          "Air Quality & Noise Analysis",
          "Environmental Remote Sensing",
          "Environmental Laws",
          "Environmental Ecology & Microbiology",
          "Environmental Tourism",
          "Basic Entrepreneurship (APK)",
          "French",
          "Gender dan Masyarakat (Liberal Study)",
          "Baktisiswa (Co-curriculum)"
        ]
      }
    ],
    honors: [
      {
        title: "Dean's List Award (Anugerah Dekan)",
        organization: "Faculty of Science and Technology (FST), UMS",
        detail: "Awarded for 2 Semesters of academic excellence"
      },
      {
        title: "JPA Scholarship Recipient",
        organization: "Jabatan Perkhidmatan Awam (JPA)",
        detail: "Federal Government Undergraduate Scholarship"
      }
    ],
    certifications: [
      {
        title: "Pre-Contract Examination for Insurance Agents (PCIL)",
        organization: "Asian Institute of Insurance",
        detail: "Professional Licensing Qualification"
      }
    ],
    experience: [
      {
        role: "Timbalan Presiden II (Deputy President II)",
        organization: "Kelab Sains Sekitaran, UMS",
        period: "2026 – Present",
        description: "Coordinate daily club operations, establish internal SOPs, and plan the Green Horizons 2027 Earth Month series and Global EcoTalks 2027 webinar."
      },
      {
        role: "Chairperson / Project Lead",
        organization: "Eco & Mind Connect",
        period: "2026",
        description: "Led overall planning, speaker coordination (including Madam Kamsia and Tuan Chuan Ze Wen), and execution for the initiative, reaching 1,300+ supporters."
      },
      {
        role: "Technical & Multimedia Control Room",
        organization: "Faculty of Science and Technology (FST), UMS",
        period: "Nov 2026",
        description: "Supported live audio-visual control, OBS Studio operations, and visual transitions for faculty events including Majlis Anugerah Dekan."
      },
      {
        role: "Co-operator",
        organization: "Visionova (Campus Venture)",
        period: "2026",
        description: "Operated a campus pop-up booth during Karnival APK, handling promotional poster design, media coverage, and on-site execution."
      },
      {
        role: "Committee Member (AJK)",
        organization: "Various Faculty & Campus Events",
        period: "2025 – 2026",
        description: "Contributed to the planning and on-site execution of multiple university and faculty programmes across media, logistics, and operational support."
      }
    ],
    projects: [
      {
        title: "MyLocalPet",
        subtitle: "Local Desktop Companion Utility",
        tech: ["Python", "PyQt6"],
        description: "A lightweight local desktop pet application featuring custom character state animations, interactive dialogue widgets, and integrated local knowledge base queries.",
        linkText: "View Code",
        url: "https://github.com/lim131719-cyber"
      },
      {
        title: "Global EcoTalks 2027",
        subtitle: "International Environmental Online Forum",
        tech: ["Event Coordination", "Remote Sensing", "Global Outreach"],
        description: "An upcoming international virtual environmental science symposium planned for World Environment Day 2027, connecting student researchers across ASEAN regions.",
        linkText: "Learn More",
        url: "#"
      },
      {
        title: "Eco & Mind Connect",
        subtitle: "Environmental Awareness & Community Initiative",
        tech: ["Project Lead", "Speaker Coordination", "Community Outreach"],
        description: "Led overall planning, speaker coordination (including Madam Kamsia and Tuan Chuan Ze Wen), and execution, successfully reaching 1,300+ supporters.",
        linkText: "Learn More",
        url: "https://youtube.com/live/rXjDog6XdTQ"
      }
    ],
    skills: {
      toolsCategory: "Software & Digital Tools",
      tools: ["Adobe InDesign", "Canva", "OBS Studio", "Google Sheets", "GitHub", "Vercel", "ComfyUI"],
      techCategory: "Programming & Frameworks",
      tech: ["Python", "PyQt6", "Git", "Markdown"],
      languagesCategory: "Languages",
      languages: [
        { name: "Chinese (中文)", level: "Native" },
        { name: "English", level: "Fluent" },
        { name: "Bahasa Melayu", level: "Fluent" },
        { name: "French", level: "Basic (Level 3)" },
        { name: "Japanese", level: "Basic" }
      ]
    },
    footer: {
      copyright: "© 2026 Lim Yu Tian (林妤恬). Designed with Eco-Blue Bento Aesthetic.",
      tagline: "Universiti Malaysia Sabah • Environmental Science"
    }
  },
  zh: {
    nav: {
      about: "关于",
      education: "教育",
      honors: "荣誉",
      experience: "经历",
      projects: "项目",
      skills: "技能"
    },
    hero: {
      badge: "马来西亚沙巴大学环境科学本科生 • UMS",
      location: "马来西亚沙巴州亚庇 (Kota Kinabalu, Sabah)",
      status: "开放合作与实习交流",
      name: "林妤恬 (Lim Yu Tian)",
      headline: "连接环境科学、组织领导力与实用数字工具。",
      bio: "就读于马来西亚沙巴大学（UMS）环境科学专业。专注环境科学学术探索、学生社团事务协同与实用数字工具开发。公共服务局（JPA）奖学金得主。",
      emailBtn: "发送邮件",
      linkedinBtn: "领英主页",
      githubBtn: "GitHub",
      whatsappBtn: "WhatsApp",
      copyEmail: "复制邮箱",
      copied: "已复制！",
      downloadCvBtn: "下载简历 (CV)"
    },
    sections: {
      educationTitle: "教育背景与学术培训",
      honorsTitle: "荣誉与奖项",
      certificationsTitle: "资格证书",
      experienceTitle: "经历与职务",
      projectsTitle: "精选项目",
      skillsTitle: "技能与语言"
    },
    education: [
      {
        institution: "马来西亚沙巴大学 (UMS)",
        degree: "环境科学荣誉理学学士",
        faculty: "科学与技术学院 (FST)",
        period: "2024 – 至今",
        scholarship: "JPA 联邦政府奖学金得主 (Jabatan Perkhidmatan Awam)",
        courseworkTitle: "核心修读课程与培训",
        coursework: [
          "环境统计学 (Environmental Statistics)",
          "空气质量与噪声分析 (Air Quality & Noise Analysis)",
          "环境遥感 (Environmental Remote Sensing)",
          "环境法 (Environmental Laws)",
          "环境生态学与微生物学 (Environmental Ecology & Microbiology)",
          "生态旅游 (Environmental Tourism)",
          "基础创业 (Basic Entrepreneurship / APK)",
          "法语 (French)",
          "性别与社会（通识研究 Gender dan Masyarakat）",
          "社区服务（课外活动 Baktisiswa）"
        ]
      }
    ],
    honors: [
      {
        title: "院长名单奖 (Anugerah Dekan)",
        organization: "科学与技术学院 (FST), UMS",
        detail: "获颁两学期学术表现优异院长名单奖"
      },
      {
        title: "JPA 联邦政府奖学金",
        organization: "马来西亚公共服务局 (Jabatan Perkhidmatan Awam)",
        detail: "本科全额政府奖学金得主"
      }
    ],
    certifications: [
      {
        title: "保险代理人岗前资格考试 (PCIL)",
        organization: "亚洲保险学院 (Asian Institute of Insurance)",
        detail: "专业执业资格证书"
      }
    ],
    experience: [
      {
        role: "第二副主席 (Timbalan Presiden II)",
        organization: "马来西亚沙巴大学环境科学学会 (Kelab Sains Sekitaran, UMS)",
        period: "2026 – 至今",
        description: "负责社团日常运营事务协调、建立内部标准作业程序（SOP），并统筹 2027 年地球月活动（Green Horizons 2027）及线上研讨会（Global EcoTalks 2027）。"
      },
      {
        role: "主席 / 项目负责人 (Chairperson / Project Lead)",
        organization: "Eco & Mind Connect",
        period: "2026",
        description: "领导项目整体规划、特邀嘉宾统筹（包括 Madam Kamsia 与 Tuan Chuan Ze Wen 等）及活动执行，成功吸引 1,300+ 支持者。"
      },
      {
        role: "技术与多媒体控制室",
        organization: "马来西亚沙巴大学科学与技术学院 (FST)",
        period: "2026年11月",
        description: "协助学院活动（如 Majlis Anugerah Dekan 等）的现场音视频播控、OBS Studio 操作与视觉素材无缝切换。"
      },
      {
        role: "联合运营人员",
        organization: "Visionova (校园创业项目)",
        period: "2026年",
        description: "在校园创业市集（Karnival APK）运营快闪摊位，负责宣传海报设计、媒体宣传及现场执行。"
      },
      {
        role: "筹委委员 (AJK)",
        organization: "各主要院系及校园活动",
        period: "2025 – 2026",
        description: "积极参与多项校级与院级活动的策划与现场执行，涵盖媒体宣传、后勤保障及运营支持。"
      }
    ],
    projects: [
      {
        title: "MyLocalPet",
        subtitle: "本地桌面宠物与助手程序",
        tech: ["Python", "PyQt6"],
        description: "基于 Python 与 PyQt6 开发的轻量级本地桌面宠物软件，支持自定义角色动画状态、互动对话框及本地知识库资料查询集成。",
        linkText: "查看源码",
        url: "https://github.com/lim131719-cyber"
      },
      {
        title: "Global EcoTalks 2027",
        subtitle: "国际环境科学线上交流论坛",
        tech: ["活动统筹", "环境遥感", "国际联络"],
        description: "面向 2027 年世界环境日筹备的国际线上环境科学研讨会项目，旨在连接东盟各国青年环境研究者与学者。",
        linkText: "了解详情",
        url: "#"
      },
      {
        title: "Eco & Mind Connect",
        subtitle: "环保意识与社区倡议项目",
        tech: ["项目统筹", "嘉宾协调", "社群触达"],
        description: "领导项目整体规划、特邀嘉宾统筹（包括 Madam Kamsia 与 Tuan Chuan Ze Wen 等）及活动执行，成功吸引 1,300+ 支持者与参与者。",
        linkText: "了解详情",
        url: "https://youtube.com/live/rXjDog6XdTQ"
      }
    ],
    skills: {
      toolsCategory: "软件与数字工具",
      tools: ["Adobe InDesign", "Canva", "OBS Studio", "Google Sheets", "GitHub", "Vercel", "ComfyUI"],
      techCategory: "编程语言与框架",
      tech: ["Python", "PyQt6", "Git", "Markdown"],
      languagesCategory: "语言能力",
      languages: [
        { name: "中文 (Chinese)", level: "母语" },
        { name: "英语 (English)", level: "流利" },
        { name: "马来语 (Bahasa Melayu)", level: "流利" },
        { name: "法语 (French)", level: "基础 (Level 3)" },
        { name: "日语 (Japanese)", level: "基础" }
      ]
    },
    footer: {
      copyright: "© 2026 Lim Yu Tian (林妤恬). 采用生态蓝绿美学设计。",
      tagline: "Universiti Malaysia Sabah • 环境科学"
    }
  },
  ms: {
    nav: {
      about: "Mengenai",
      education: "Pendidikan",
      honors: "Anugerah",
      experience: "Pengalaman",
      projects: "Projek",
      skills: "Kemahiran"
    },
    hero: {
      badge: "Pelajar Sarjana Muda Sains Persekitaran • UMS",
      location: "Kota Kinabalu, Sabah, Malaysia",
      status: "Terbuka kepada peluang & latihan",
      name: "Lim Yu Tian (林妤恬)",
      headline: "Menghubungkan sains alam sekitar, kepimpinan, dan alat digital.",
      bio: "Pelajar Sarjana Muda di Universiti Malaysia Sabah (UMS), memfokuskan kepada sains alam sekitar, pengurusan pertubuhan pelajar, dan pembangunan alat digital praktikal. Pemegang Biasiswa JPA.",
      emailBtn: "Emel Saya",
      linkedinBtn: "LinkedIn",
      githubBtn: "GitHub",
      whatsappBtn: "WhatsApp",
      copyEmail: "Salin Emel",
      copied: "Disalin!",
      downloadCvBtn: "Muat Turun CV"
    },
    sections: {
      educationTitle: "Pendidikan & Latihan Akademik",
      honorsTitle: "Anugerah & Penghargaan",
      certificationsTitle: "Pensijilan",
      experienceTitle: "Pengalaman & Kepimpinan",
      projectsTitle: "Projek Pilihan",
      skillsTitle: "Kemahiran & Bahasa"
    },
    education: [
      {
        institution: "Universiti Malaysia Sabah (UMS)",
        degree: "Sarjana Muda Sains dengan Kepujian (Sains Persekitaran)",
        faculty: "Fakulti Sains dan Teknologi (FST)",
        period: "2024 – Kini",
        scholarship: "Biasiswa JPA (Jabatan Perkhidmatan Awam)",
        courseworkTitle: "Kursus & Latihan Utama",
        coursework: [
          "Statistik Persekitaran (Environmental Statistics)",
          "Analisis Kualiti Udara & Bising (Air Quality & Noise Analysis)",
          "Penginderaan Jauh Persekitaran (Environmental Remote Sensing)",
          "Undang-undang Alam Sekitar (Environmental Laws)",
          "Ekologi & Mikrobiologi Persekitaran",
          "Pelancongan Persekitaran (Environmental Tourism)",
          "Keusahawanan Asas (APK)",
          "Bahasa Perancis (French)",
          "Gender dan Masyarakat (Liberal Study)",
          "Baktisiswa (Ko-kurikulum)"
        ]
      }
    ],
    honors: [
      {
        title: "Anugerah Dekan (Dean's List)",
        organization: "Fakulti Sains dan Teknologi (FST), UMS",
        detail: "Dianugerahkan untuk 2 Semesta kecemerlangan akademik"
      },
      {
        title: "Penerima Biasiswa JPA",
        organization: "Jabatan Perkhidmatan Awam (JPA)",
        detail: "Biasiswa Persekutuan Peringkat Sarjana Muda"
      }
    ],
    certifications: [
      {
        title: "Pre-Contract Examination for Insurance Agents (PCIL)",
        organization: "Asian Institute of Insurance",
        detail: "Kelayakan Profesion Insurans"
      }
    ],
    experience: [
      {
        role: "Timbalan Presiden II",
        organization: "Kelab Sains Sekitaran, UMS",
        period: "2026 – Kini",
        description: "Penyelarasan operasi harian kelab, penubuhan SOP dalaman, serta perancangan siri Bulan Bumi Green Horizons 2027 dan webinar Global EcoTalks 2027."
      },
      {
        role: "Pengerusi / Ketua Projek",
        organization: "Eco & Mind Connect",
        period: "2026",
        description: "Memimpin perancangan keseluruhan, penyelarasan penceramah (termasuk Madam Kamsia dan Tuan Chuan Ze Wen), serta pelaksanaan inisiatif yang melibatkan 1,300+ penyokong."
      },
      {
        role: "Krew Bilik Kawalan Teknikal & Multimedia",
        organization: "Fakulti Sains dan Teknologi (FST), UMS",
        period: "Nov 2026",
        description: "Menyokong kawalan audio-visual langsung, operasi OBS Studio, dan peralihan visual untuk acara fakulti termasuk Majlis Anugerah Dekan."
      },
      {
        role: "Koperasi",
        organization: "Visionova (Usahawan Kampus)",
        period: "2026",
        description: "Mengendalikan gerai pop-up kampus semasa Karnival APK, menguruskan reka bentuk poster promosi, liputan media, dan pelaksanaan di tapak."
      },
      {
        role: "Ahli Jawatankuasa (AJK)",
        organization: "Pelbagai Program Fakulti & Kampus",
        period: "2025 – 2026",
        description: "Menyumbang kepada perancangan dan pelaksanaan di tapak untuk pelbagai program universiti dan fakulti merentasi media, logistik, dan sokongan operasi."
      }
    ],
    projects: [
      {
        title: "MyLocalPet",
        subtitle: "Utiliti Kompak Desktop Tempatan",
        tech: ["Python", "PyQt6"],
        description: "Aplikasi peliharaan desktop ringan berasaskan Python dan PyQt6 yang menampilkan animasi watak tersuai, widget dialog interaktif, dan integrasi pangkalan pengetahuan tempatan.",
        linkText: "Lihat Kod",
        url: "https://github.com/lim131719-cyber"
      },
      {
        title: "Global EcoTalks 2027",
        subtitle: "Forum Dalam Talian Sains Persekitaran Antarabangsa",
        tech: ["Penyelarasan Acara", "Penginderaan Jauh", "Jaringan Global"],
        description: "Simposium maya sains alam sekitar antarabangsa yang dirancang untuk Hari Alam Sekitar Sedunia 2027, menghubungkan penyelidik pelajar di seluruh rantau ASEAN.",
        linkText: "Ketahui Lanjut",
        url: "#"
      },
      {
        title: "Eco & Mind Connect",
        subtitle: "Inisiatif Kesedaran Alam Sekitar & Komuniti",
        tech: ["Ketua Projek", "Penyelarasan Penceramah", "Jaringan Komuniti"],
        description: "Memimpin perancangan keseluruhan, penyelarasan penceramah (termasuk Madam Kamsia dan Tuan Chuan Ze Wen), serta pelaksanaan inisiatif yang melibatkan 1,300+ penyokong.",
        linkText: "Ketahui Lanjut",
        url: "https://youtube.com/live/rXjDog6XdTQ"
      }
    ],
    skills: {
      toolsCategory: "Alat Perisian & Digital",
      tools: ["Adobe InDesign", "Canva", "OBS Studio", "Google Sheets", "GitHub", "Vercel", "ComfyUI"],
      techCategory: "Pengaturcaraan & Kerangka",
      tech: ["Python", "PyQt6", "Git", "Markdown"],
      languagesCategory: "Penguasaan Bahasa",
      languages: [
        { name: "Bahasa Cina (中文)", level: "Bahasa Ibunda" },
        { name: "Bahasa Inggeris (English)", level: "Fasih" },
        { name: "Bahasa Melayu", level: "Fasih" },
        { name: "Bahasa Perancis", level: "Asas (Tahap 3)" },
        { name: "Bahasa Jepun", level: "Asas" }
      ]
    },
    footer: {
      copyright: "© 2026 Lim Yu Tian (林妤恬). Direka dengan Estetik Biru & Hijau Eco.",
      tagline: "Universiti Malaysia Sabah • Sains Persekitaran"
    }
  }
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'zh' | 'ms'>('zh'); 
  const [copied, setCopied] = useState(false);
  const t = content[lang];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("lim131719@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F7F4] via-[#F4F6F9] to-[#EBF3FE] text-[#1D1D1F] font-sans antialiased selection:py-1 selection:bg-emerald-100 selection:text-emerald-900 pb-20 relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-200/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-blue-200/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* Floating Apple-style Navigation Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-emerald-900/5 transition-all shadow-2xs">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
            <span className="font-semibold tracking-tight text-sm md:text-base text-[#1D1D1F] flex items-center space-x-1.5">
              <span>Lim Yu Tian</span>
              <Leaf className="w-4 h-4 text-emerald-600" />
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-xs font-medium text-[#6E6E73]">
            <a href="#about" className="hover:text-emerald-700 transition">{t.nav.about}</a>
            <a href="#education" className="hover:text-emerald-700 transition">{t.nav.education}</a>
            <a href="#honors" className="hover:text-emerald-700 transition">{t.nav.honors}</a>
            <a href="#experience" className="hover:text-emerald-700 transition">{t.nav.experience}</a>
            <a href="#projects" className="hover:text-emerald-700 transition">{t.nav.projects}</a>
            <a href="#skills" className="hover:text-emerald-700 transition">{t.nav.skills}</a>
          </nav>

          {/* Capsule Language Switcher */}
          <div className="flex items-center bg-stone-100/90 backdrop-blur p-0.5 rounded-full border border-black/5 text-xs font-medium shadow-2xs">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full transition-all ${
                lang === 'en'
                  ? 'bg-emerald-600 text-white shadow-xs font-semibold'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('zh')}
              className={`px-3 py-1 rounded-full transition-all ${
                lang === 'zh'
                  ? 'bg-emerald-600 text-white shadow-xs font-semibold'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              中文
            </button>
            <button
              onClick={() => setLang('ms')}
              className={`px-3 py-1 rounded-full transition-all ${
                lang === 'ms'
                  ? 'bg-emerald-600 text-white shadow-xs font-semibold'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Malay
            </button>
          </div>
        </div>
      </header>

      {/* Main Container / Bento Grid */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-12 space-y-6 relative z-10">

        {/* Hero Card */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-emerald-900/10 shadow-sm flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-100/40 via-blue-100/30 to-transparent rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-20 -translate-y-20"></div>
            
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200/60">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t.hero.badge}</span>
                </div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-medium border border-blue-200/60">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                  <span>{t.hero.status}</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-3">
                {t.hero.name}
              </h1>

              <div className="flex items-center space-x-1.5 text-xs text-[#6E6E73] mb-4">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.hero.location}</span>
              </div>

              <p className="text-lg sm:text-xl font-medium text-[#424245] mb-4 leading-relaxed">
                {t.hero.headline}
              </p>

              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed max-w-2xl mb-8">
                {t.hero.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-emerald-900/5">
              <a
                href="mailto:lim131719@gmail.com"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full bg-emerald-700 text-white text-xs sm:text-sm font-medium hover:bg-emerald-800 transition shadow-xs"
              >
                <Mail className="w-4 h-4" />
                <span>{t.hero.emailBtn}</span>
              </a>

              <a
                href="https://www.linkedin.com/in/lim131719"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full bg-blue-50/70 text-blue-900 hover:bg-blue-100 text-xs sm:text-sm font-medium transition border border-blue-200/60"
              >
                <Linkedin className="w-4 h-4 text-blue-600" />
                <span>{t.hero.linkedinBtn}</span>
              </a>

              <a
                href="https://github.com/lim131719-cyber"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full bg-stone-100 text-[#1D1D1F] hover:bg-stone-200 text-xs sm:text-sm font-medium transition border border-black/5"
              >
                <Github className="w-4 h-4 text-[#1D1D1F]" />
                <span>{t.hero.githubBtn}</span>
              </a>

              <a
                href="https://wa.me/601115068867"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full bg-emerald-50 text-emerald-900 hover:bg-emerald-100 text-xs sm:text-sm font-medium transition border border-emerald-200/60"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>{t.hero.whatsappBtn}</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full bg-stone-100 text-[#1D1D1F] hover:bg-stone-200 text-xs sm:text-sm font-medium transition"
                title="Copy lim131719@gmail.com"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-[#6E6E73]" />}
                <span>{copied ? t.hero.copied : t.hero.copyEmail}</span>
              </button>

              <a
                href="./cv.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full bg-blue-700 text-white hover:bg-blue-800 text-xs sm:text-sm font-medium transition shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>{t.hero.downloadCvBtn}</span>
              </a>
            </div>
          </div>

          {/* Quick Stats / Mini Bento Card */}
          <div className="lg:col-span-4 bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-emerald-900/10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-md shadow-emerald-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight mb-2">Universiti Malaysia Sabah</h3>
              <p className="text-xs text-[#6E6E73] uppercase tracking-wider font-medium mb-4">Faculty of Science & Technology</p>
              <div className="space-y-3 text-sm text-[#424245]">
                <div className="flex items-center justify-between py-2 border-b border-stone-100">
                  <span className="text-[#6E6E73]">Program</span>
                  <span className="font-medium text-right text-emerald-800">Environmental Science</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-stone-100">
                  <span className="text-[#6E6E73]">Scholarship</span>
                  <span className="font-medium text-emerald-700">JPA Scholar</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-[#6E6E73]">Status</span>
                  <span className="font-medium text-blue-600">Undergraduate</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-stone-100 text-xs text-[#6E6E73] flex items-center justify-between">
              <span>Kota Kinabalu, Sabah</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            </div>
          </div>
        </section>

        {/* Education & Academic Training Bento Row */}
        <section id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-12 bg-white/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-emerald-900/10 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200/50">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">{t.sections.educationTitle}</h2>
            </div>

            {t.education.map((edu, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                <div className="md:col-span-5 space-y-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                    {edu.period}
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F]">{edu.institution}</h3>
                  <p className="text-base font-medium text-[#424245]">{edu.degree}</p>
                  <p className="text-sm text-[#6E6E73]">{edu.faculty}</p>
                  <div className="pt-2">
                    <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50/80 px-3 py-1 rounded-lg border border-emerald-200/60">
                      <Award className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{edu.scholarship}</span>
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7 bg-gradient-to-br from-emerald-50/20 to-blue-50/20 rounded-2xl p-6 border border-emerald-900/10 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-[#6E6E73] mb-3">
                      {edu.courseworkTitle}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, cIdx) => (
                        <span 
                          key={cIdx}
                          className="px-3 py-1.5 bg-white text-[#1D1D1F] text-xs font-medium rounded-xl border border-emerald-900/10 shadow-2xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-emerald-900/10 text-xs text-[#6E6E73]">
                    Focusing on applied analytical techniques, environmental regulations, and field research.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Honors & Awards Bento Row */}
        <section id="honors" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-12 bg-white/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-emerald-900/10 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200/50">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">{t.sections.honorsTitle}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.honors.map((honor, idx) => (
                <div key={idx} className="bg-gradient-to-br from-blue-50/30 to-emerald-50/20 rounded-2xl p-6 border border-emerald-900/10 flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-600 text-white flex items-center justify-center shrink-0 font-bold text-sm shadow-md">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1D1D1F] mb-1">{honor.title}</h3>
                    <p className="text-xs font-semibold text-blue-800 mb-2">{honor.organization}</p>
                    <p className="text-xs sm:text-sm text-[#6E6E73]">{honor.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Leadership Bento Row */}
        <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-12 bg-white/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-emerald-900/10 shadow-sm">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200/50">
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">{t.sections.experienceTitle}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.experience.map((exp, idx) => (
                <div 
                  key={idx} 
                  className="bg-gradient-to-br from-white to-[#F6FBF9] rounded-2xl p-6 border border-emerald-900/10 flex flex-col justify-between hover:border-emerald-300 transition shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                        {exp.period}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    </div>

                    <h3 className="text-base font-bold text-[#1D1D1F] mb-1">{exp.role}</h3>
                    <p className="text-xs font-medium text-emerald-800 mb-3">{exp.organization}</p>
                    
                    <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-emerald-900/10 flex items-center text-xs text-[#6E6E73]">
                    <span>UMS Student Leadership</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects & Certifications/Skills Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Projects (7 Cols) */}
          <section id="projects" className="lg:col-span-7 bg-white/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-emerald-900/10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200/50">
                  <Code2 className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">{t.sections.projectsTitle}</h2>
              </div>

              <div className="space-y-4">
                {t.projects.map((proj, idx) => (
                  <div 
                    key={idx}
                    className="p-5 rounded-2xl bg-gradient-to-br from-white to-blue-50/20 border border-emerald-900/10 hover:border-blue-300 transition group shadow-2xs"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-base font-bold text-[#1D1D1F] group-hover:text-blue-600 transition flex items-center space-x-2">
                          <span>{proj.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition text-[#6E6E73]" />
                        </h3>
                        <p className="text-xs font-medium text-[#6E6E73]">{proj.subtitle}</p>
                      </div>
                      <div className="flex space-x-1">
                        {proj.tech.map((tch, tIdx) => (
                          <span key={tIdx} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200/60 text-emerald-900">
                            {tch}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mb-3">
                      {proj.description}
                    </p>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1 text-xs font-medium text-blue-600 hover:text-blue-800"
                    >
                      <span>{proj.linkText}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-900/10 text-xs text-[#6E6E73] flex items-center justify-between">
              <span>Open Source & Academic Tools</span>
              <span className="font-mono text-emerald-800">Python / PyQt6 / YouTube</span>
            </div>
          </section>

          {/* Skills & Certifications (5 Cols) */}
          <section id="skills" className="lg:col-span-5 bg-white/90 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-emerald-900/10 shadow-sm flex flex-col justify-between space-y-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200/50">
                  <Cpu className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">{t.sections.skillsTitle}</h2>
              </div>

              <div className="space-y-6">
                {/* Certifications Block */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#6E6E73] mb-3 flex items-center space-x-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{t.sections.certificationsTitle}</span>
                  </h4>
                  <div className="space-y-2">
                    {t.certifications.map((cert, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-200/60">
                        <h5 className="text-xs font-bold text-[#1D1D1F] mb-0.5">{cert.title}</h5>
                        <p className="text-[11px] font-semibold text-emerald-800">{cert.organization}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#6E6E73] mb-3">
                    {t.skills.toolsCategory}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {t.skills.tools.map((tool, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl bg-[#F6FBF9] text-xs font-medium text-[#1D1D1F] border border-emerald-900/10">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#6E6E73] mb-3">
                    {t.skills.techCategory}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {t.skills.tech.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl bg-[#F6FBF9] text-xs font-medium text-[#1D1D1F] border border-emerald-900/10">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#6E6E73] mb-3">
                    {t.skills.languagesCategory}
                  </h4>
                  <div className="space-y-2">
                    {t.skills.languages.map((langItem, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-[#F6FBF9] border border-emerald-900/10">
                        <span className="font-medium text-[#1D1D1F]">{langItem.name}</span>
                        <span className="text-emerald-800 font-semibold">{langItem.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-emerald-900/10 flex items-center justify-between text-xs text-[#6E6E73]">
              <span>Multilingual Capability</span>
              <Globe2 className="w-4 h-4 text-emerald-600" />
            </div>
          </section>

        </div>

      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 mt-16 pt-8 border-t border-emerald-900/10 text-center space-y-2 relative z-10">
        <p className="text-xs font-medium text-[#1D1D1F]">{t.footer.copyright}</p>
        <p className="text-xs text-[#6E6E73]">{t.footer.tagline}</p>
      </footer>

    </div>
  );
}
