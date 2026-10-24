import { useState, useEffect } from 'react';
import { ChevronDown, Clapperboard, Briefcase, Scale, FolderKanban, Monitor, Gavel, Mail, Phone, Menu, Linkedin, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', ...(projects.length > 0 ? ['projects'] : []), 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), ...(certifications.length > 0 ? ['certifications'] : []), 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Legal professional with 3+ years of experience in legal research, contract drafting, intellectual property, media and entertainment law, corporate and commercial law, and regulatory compliance. Drafted 350+ case briefs and legal advisory notes, supported 30+ copyright and trademark matters involving claims exceeding ₹200M, and reviewed commercial, licensing, and content distribution agreements. Holds an LLM in Emerging Technology and the Law, with expertise in data privacy, technology law, dispute resolution, legal documentation, and media rights management.";

  const experience = [
    {
      company: "Permanent Mission of Greece to the United Nations",
      role: "Legal Intern",
      location: "",
      dates: "Jun 2026",
      highlights: [
        "Researched international law, multilateral treaties, human rights, and technology policy; prepared legal briefing notes and analytical reports for senior diplomatic officials.",
        "Analysed UN General Assembly, Human Rights Council, and UNECE proceedings, delivering reports on regulatory developments, international legal frameworks, and policy discussions."
      ]
    },
    {
      company: "Clifford Chance",
      role: "Cyber Security Intern",
      location: "United Kingdom",
      dates: "Oct 2025",
      highlights: [
        "Completed simulated legal advisory matters involving data breaches, regulatory investigations, cybersecurity, and damages claims.",
        "Conducted legal risk assessments following data breach scenarios, identifying compliance gaps and potential liability exposure.",
        "Analysed ICO dawn raid procedures and regulatory enforcement requirements.",
        "Drafted structured responses to data-related damages claims, strengthening legal research, drafting, and client advisory skills.",
        "Applied data protection and cybersecurity law principles to assess regulatory and commercial risks."
      ]
    },
    {
      company: "Zee Entertainment Enterprises Limited",
      role: "Legal Intern",
      location: "",
      dates: "Mar 2025 – Apr 2025",
      highlights: [
        "Drafted and reviewed 50+ legal documents, including cease-and-desist notices, demand notices, and contractual correspondence, strengthening legal compliance and dispute management.",
        "Formulated 100+ responses to external legal communications and audit observations, addressing regulatory requirements, contractual obligations, and compliance risks.",
        "Drafted 20 settlement deeds and Memorandums of Understanding (MoUs) supporting dispute resolution in matters valued at ₹100M+, alongside copyright, media rights, and content licensing agreements.",
        "Assessed 30+ third-party relationships for contractual liability, data privacy, and regulatory risks; maintained contract and litigation trackers covering 120+ matters."
      ]
    },
    {
      company: "Tata Steel Utilities and Infrastructure Limited",
      role: "Legal Intern",
      location: "",
      dates: "Jan 2025 – Feb 2025",
      highlights: [
        "Developed 10+ case briefs, legal memoranda, and compliance reports across litigation, commercial contracts, and arbitration, contributing to legal research and dispute resolution.",
        "Researched the Trade Marks Act, Copyright Act, and Digital Personal Data Protection (DPDP) framework, contributing to intellectual property, data protection, and regulatory compliance assessments."
      ]
    },
    {
      company: "Tata Steel Limited",
      role: "Legal Intern",
      location: "",
      dates: "Jul 2024 – Aug 2024",
      highlights: [
        "Drafted 4 legal memoranda covering trademark, copyright, criminal, and regulatory law; evaluated 5 client contracts and assisted in negotiating and drafting 3 commercial agreements."
      ]
    },
    {
      company: "Tata Motors Limited",
      role: "Legal Intern",
      location: "",
      dates: "Jul 2023 – Aug 2023",
      highlights: [
        "Drafted 50 contractual boilerplate templates, analysed 5 commercial agreements, and contributed to 3 mergers and acquisitions (M&A) matters, strengthening transaction documentation and contractual risk assessment."
      ]
    },
    {
      company: "Advocate Mukesh Kumar",
      role: "Legal Assistant",
      location: "",
      dates: "Jul 2020 – Jun 2023",
      highlights: [
        "Drafted 350+ case briefs, legal research reports, and advisory notes across intellectual property, media, energy, and commercial law, supporting litigation strategy and legal decision-making.",
        "Conducted legal research, drafted pleadings, and contributed to intellectual property rights enforcement across 30+ intellectual property disputes involving copyright infringement and trademark protection, with claims exceeding ₹200M.",
        "Reviewed and drafted 25+ commercial contracts, licensing agreements, and content distribution agreements involving transactions valued at ₹150M+, strengthening contractual compliance and risk assessment.",
        "Prepared 40+ legal notices, pleadings, and advisory documents while managing 300+ case files, tracking litigation deadlines, and coordinating legal documentation for 50+ clients and stakeholders."
      ]
    },
    {
      company: "The Amikus Qriae",
      role: "Legal Trainee",
      location: "Hybrid",
      dates: "Apr 2023 – May 2023",
      highlights: [
        "Conducted legal research on 10+ legal issues, analysing statutes and case law to support structured legal analysis and drafting exercises.",
        "Drafted 5+ legal documents and judgment drafts, strengthening skills in legal drafting, argument formulation, and procedural reasoning.",
        "Produced 3+ research papers and analytical reports, demonstrating strong legal research, citation, and critical thinking abilities.",
        "Solved multiple practical legal problem scenarios, applying doctrinal principles to simulated case-based legal questions.",
        "Gained exposure to legal research and drafting processes, developing proficiency in professional legal documentation and analytical writing."
      ]
    },
    {
      company: "Advocate Rohit Ranjan",
      role: "Legal Trainee",
      location: "Ranchi, Jharkhand, India · On-site",
      dates: "Jul 2022 – Aug 2022",
      highlights: [
        "Conducted legal research on 10+ criminal law matters, analysing statutory provisions and precedents to support case preparation.",
        "Drafted 8+ structured case briefs and summaries, improving documentation accuracy and assisting in litigation strategy development.",
        "Assisted in reviewing 5+ client case files, organising legal documents and evidence to support courtroom readiness.",
        "Observed and analysed multiple court proceedings, developing practical understanding of criminal procedure and advocacy techniques.",
        "Supported the advocate in legal drafting and documentation tasks, ensuring clarity, accuracy, and adherence to procedural requirements."
      ]
    },
    {
      company: "Supreme Court of India (Advocate Wajahat Ansari)",
      role: "Legal Intern",
      location: "Delhi, India · Hybrid",
      dates: "Jul 2021",
      highlights: [
        "Analysed 15+ case files, statutes, and Supreme Court judgments, strengthening legal research and case law interpretation skills in constitutional and civil matters.",
        "Participated in 10+ legal discussions, lectures, and webinars on litigation strategy and judicial reasoning, gaining exposure to real Supreme Court practice.",
        "Drafted and reviewed 8–10 legal documents and research notes, improving legal drafting accuracy and understanding of procedural documentation.",
        "Conducted comparative legal research on multiple case laws, supporting legal arguments and enhancing analytical interpretation of judicial precedents.",
        "Translated and summarised 5+ legal documents and case materials, improving accessibility of legal information and strengthening documentation skills."
      ]
    },
    {
      company: "Patna High Court (Rajpati and Associates)",
      role: "Legal Trainee",
      location: "Patna, Bihar, India · Hybrid",
      dates: "Jul 2021",
      highlights: [
        "Drafted 8+ legal documents, including bail petitions, writs, legal notices, and compromise petitions, strengthening litigation drafting and procedural accuracy.",
        "Conducted 10+ legal research tasks on recent case law and statutory provisions, supporting preparation for pleadings and court submissions.",
        "Analysed 15+ legal documents including FIRs, judgments, and court orders, developing strong case analysis and legal interpretation skills.",
        "Participated in 5+ group discussions on recent judicial decisions, contributing legal insights and enhancing case law understanding.",
        "Assisted in litigation support activities involving matrimonial and criminal matters, improving knowledge of trial procedures and pleading strategy."
      ]
    },
    {
      company: "CSA Advisor",
      role: "Social Media Marketing Executive",
      location: "Delhi, India · Hybrid",
      dates: "Jun 2021",
      highlights: [
        "Managed and scheduled 25+ social media posts across digital platforms, improving online engagement and brand visibility during this period.",
        "Conducted market research on 10+ competitors and industry trends, supporting strategic content planning and digital outreach initiatives.",
        "Assisted in creating 15+ marketing creatives and captions, strengthening brand communication and audience interaction.",
        "Analysed weekly engagement metrics and campaign performance, contributing insights that improved content reach and consistency.",
        "Collaborated with the marketing team to support client outreach and promotional campaigns, enhancing digital marketing execution."
      ]
    },
    {
      company: "Supreme Court of India (Adv. Dr. Abhishek Atrey)",
      role: "Legal Trainee",
      location: "Delhi, India",
      dates: "Jun 2021",
      highlights: [
        "Analysed 15+ Supreme Court matters across multiple benches, strengthening understanding of jurisdiction, court procedure, and litigation strategy.",
        "Observed and documented 20+ hearings in virtual benches of the Supreme Court of India, developing practical insights into courtroom advocacy and argument structure.",
        "Researched and summarised 10+ landmark Supreme Court judgments, preparing structured case notes to support legal analysis and case preparation.",
        "Assisted in reviewing 8+ pleadings, including Special Leave Petitions (SLPs), review petitions, curative petitions, and counter affidavits.",
        "Supported preparation of 5+ draft pleadings, including SLPs, writ petitions, and counter affidavits, through detailed legal and factual research."
      ]
    },
    {
      company: "Jharkhand State Legal Services Authority",
      role: "Legal Trainee",
      location: "Ranchi, Jharkhand, India · On-site",
      dates: "Jun 2021",
      highlights: [
        "Supported day-to-day operations at Jharkhand State Legal Services Authority (JHALSA), assisting in 5+ legal aid programmes and administrative activities to promote access to justice.",
        "Attended 8+ mediation sessions at the legal services mediation centre, observing dispute resolution processes and alternative dispute settlement mechanisms.",
        "Prepared 6–8 structured mediation briefs and case notes, summarising facts, arguments, and outcomes to support documentation and case understanding.",
        "Assisted in organising 4+ legal awareness and outreach initiatives, contributing to community legal literacy and access to public legal services.",
        "Conducted preliminary legal research and documentation on 3–5 matters, strengthening analytical, reporting, and case preparation skills."
      ]
    }
  ];

  const projects: {
    title: string; subtitle: string; category: string; introduction: string; problem: string;
    objective: string; methodology: string[]; results: string[]; conclusion: string;
  }[] = [];

  const skillCategories = [
    {
      icon: Clapperboard,
      title: 'Media, IP & Technology Law',
      skills: ['Media & Entertainment Law', 'Intellectual Property Law (IPR)', 'Copyright & Trademark Law', 'Technology Law', 'Data Privacy & Protection', 'Media Rights Management', 'Licensing & Content Distribution Agreements']
    },
    {
      icon: Briefcase,
      title: 'Corporate & Commercial',
      skills: ['Corporate & Commercial Law', 'Contract Drafting & Review', 'Commercial Agreements', 'Contract Negotiation', 'Due Diligence', 'Memorandums of Understanding (MoUs)', 'Settlement Agreements']
    },
    {
      icon: Scale,
      title: 'Litigation & Compliance',
      skills: ['Legal Research & Drafting', 'Litigation Support', 'Dispute Resolution', 'Arbitration', 'Regulatory Compliance', 'Legal Risk Assessment', 'Legal Notices & Pleadings', 'Cease-and-Desist Notices']
    },
    {
      icon: FolderKanban,
      title: 'Legal Operations',
      skills: ['Legal Operations', 'Case Management', 'Stakeholder Coordination', 'Contract Tracking', 'Document Management Systems', 'Electronic Legal File Management', 'Legal Document Preparation', 'Electronic Signature Platforms']
    },
    {
      icon: Monitor,
      title: 'Software & Tools',
      skills: ['Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint', 'Microsoft Outlook', 'Microsoft Teams']
    }
  ];

  const education = [
    {
      school: "Newcastle University",
      degree: "Master of Laws (LLM) in Emerging Technology and the Law",
      location: "United Kingdom",
      dates: "Sep 2025 – Sep 2026",
      details: ""
    },
    {
      school: "Amity University",
      degree: "Bachelor of Laws (LLB)",
      location: "India",
      dates: "Jun 2020 – Jun 2025",
      details: ""
    }
  ];
  const papers: { title: string; publication: string; year: string; link: string }[] = [];

  const certifications: { title: string; platform: string; description: string; link: string }[] = [
    { title: "Cyber Security Job Simulation", platform: "Clifford Chance", description: "", link: "" },
    { title: "Juvenile Justice & Child Protection Laws Certification", platform: "NUSRL & iProbono", description: "", link: "" },
    { title: "Innovation & Intellectual Property Rights (IPR) Workshop", platform: "NRDC, Amity University", description: "", link: "" }
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="relative flex items-center justify-center">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 flex-shrink-0">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="absolute right-0 md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Shambhavi"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-black mb-6 tracking-wide leading-tight break-words">
              SHAMBHAVI
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Legal Assistant · Media & Entertainment Law · Intellectual Property · Corporate & Commercial Law
            </div>
            <div className="text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-brown/80 mb-1">
              UNITED KINGDOM
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🚀 VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'CASE BRIEFS & ADVISORY NOTES', value: '350+', detail: 'Drafted Across IP, Media & Commercial Law' },
              { label: 'IP DISPUTES SUPPORTED', value: '30+', detail: 'Claims Exceeding ₹200M' },
              { label: 'CASE FILES MANAGED', value: '300+', detail: 'For 50+ Clients & Stakeholders' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Legal professional combining media, intellectual property, and commercial law experience with an LLM in Emerging Technology and the Law.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Clapperboard,
                title: 'Media & Intellectual Property',
                detail: 'Supported 30+ copyright and trademark matters with claims exceeding ₹200M, and drafted media rights and content licensing agreements.'
              },
              {
                icon: Briefcase,
                title: 'Corporate & Commercial Law',
                detail: 'Reviewed and drafted 25+ commercial, licensing, and content distribution agreements, with transactions valued at ₹150M+.'
              },
              {
                icon: Gavel,
                title: 'Technology Law & Compliance',
                detail: 'LLM in Emerging Technology and the Law, with experience in data privacy, the DPDP framework, and regulatory compliance.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Legal internships and assistant roles across media, industrial, and international organisations.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location}{role.location && role.dates ? ' · ' : ''}{role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {projects.length > 0 && (
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Academic and industry projects in airport operations, general aviation, and aerospace supply chain strategy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>

              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed methodology or technical documentation?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project details.
              </button>
            </p>
          </div>
        </div>
      </section>

      )}

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Media, IP, commercial law, litigation support, and legal operations expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  {(edu.location || edu.dates) && (
                    <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                      {edu.location}{edu.location && edu.dates ? ' · ' : ''}{edu.dates}
                    </div>
                  )}
                </div>
                {edu.details && (
                  <p className="text-brown leading-relaxed font-light">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Papers Published Section */}
      {papers.length > 0 && (
      <section id="papers" className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">PAPERS PUBLISHED</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Research and publications in AI, machine learning, and technology.
            </p>
          </div>
          <div className="space-y-8">
            {papers.map((paper, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                <p className="text-brown font-medium mb-2">{paper.publication} · {paper.year}</p>
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                >
                  View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Certifications Section */}
      {certifications.length > 0 && (
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                {cert.description && <p className="text-brown leading-relaxed font-light">{cert.description}</p>}
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                    View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 tracking-wide leading-tight break-words">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss legal roles in media and entertainment, intellectual property, or corporate and commercial law.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+447887148741"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +44 7887 148741
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/shambhavishambhavi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:shambhavi.legal11@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                shambhavi.legal11@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2026 Shambhavi · Legal.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
