import { useState, useEffect } from 'react';
import { ChevronDown, ClipboardList, ShieldCheck, FlaskConical, Microscope, Monitor, MessageSquare, Mail, Phone, MapPin, Menu, Linkedin, ExternalLink, X } from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'papers', label: 'Publications' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const { id: section } of navItems) {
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

  const summary = "Doctor of Pharmacy and MSc graduate of the School of Biotechnology, Dublin City University, with clinical, laboratory and computational training and a record of ten peer-reviewed publications. Formally trained in ICH-GCP, clinical trial design and documentation, pharmacovigilance and biostatistics; twelve months of full-time hospital experience including adverse drug reaction reporting, medication review and patient counselling; assessed laboratory practicals in microbiology, pharmaceutical analysis and formulation; and independent experience building and running data pipelines on Linux and high-performance computing. Open to roles in clinical research, pharmacovigilance, laboratory and quality science, and medical information across Ireland.";

  const experience = [
    {
      company: "Dublin City University (DCU) - School of Biotechnology",
      role: "MSc Research Student - Genomics & Bioinformatics",
      location: "Dublin, Ireland",
      dates: "2026",
      highlights: [
        "Designed and executed a complete analytical workflow for 1,040 bacterial genomes, from data acquisition through quality control, assembly, typing and statistical interpretation - built and troubleshot independently on the Linux command line using high-performance computing.",
        "Applied defined quality-control criteria to accept or reject each sample, excluding 22 of 1,062 datasets against species-specific thresholds; interpreted and visualised results in R.",
        "Characterised antimicrobial resistance across bacterial lineages and wrote the full scientific report, with methods reproducible by a third party."
      ]
    },
    {
      company: "Gandhi Government Hospital",
      role: "Clinical Research Student",
      location: "",
      dates: "2024 – 2025",
      highlights: [
        "Six-month prospective observational study of 120 inpatients: protocol design, ethics committee approval, structured data collection, statistical analysis (chi-square, paired comparisons) and manuscript preparation. Published in the International Journal of Basic & Clinical Pharmacology, 2025."
      ]
    },
    {
      company: "Be Independent Home Care",
      role: "Healthcare Assistant (Part-time)",
      location: "Dublin, Ireland",
      dates: "Dec 2025 – Present",
      highlights: [
        "Deliver person-centred healthcare services in accordance with individual care plans, maintaining accurate clinical documentation and adherence to established care protocols.",
        "Monitor and document changes in patient conditions, escalating clinical observations to nursing teams to support patient safety and continuity of care."
      ]
    },
    {
      company: "Gandhi Government Hospital",
      role: "PharmD Intern",
      location: "Secunderabad, India",
      dates: "2024 – 2025",
      highlights: [
        "Delivered clinical pharmacy services across 4 specialised departments during a 12-month hospital internship, encompassing General Medicine, Paediatrics, General Surgery and Psychiatry.",
        "Identified, assessed and reported adverse drug reactions (ADRs), contributing to pharmacovigilance, adverse event documentation, drug safety monitoring and medication risk assessment.",
        "Evaluated prescriptions and medication charts during daily clinical ward rounds, assessing therapeutic appropriateness, medication safety and potential drug-related concerns.",
        "Resolved medical information queries and provided medication counselling, reinforcing rational drug use, therapeutic awareness and patient understanding of prescribed treatments.",
        "Documented clinical cases, medication histories and therapeutic observations while supporting inpatient and outpatient pharmaceutical dispensing and clinical pharmacy operations."
      ]
    }
  ];

  const skillCategories = [
    {
      icon: ClipboardList,
      title: 'Clinical Research',
      skills: ['ICH-GCP Principles', 'Phases of Clinical Trials', 'Study Documentation (Protocol, CRF, Informed Consent)', 'IRB/IEC Composition & Procedures', 'Informed Consent Process', 'Safety Monitoring', 'Clinical Data Management']
    },
    {
      icon: ShieldCheck,
      title: 'Pharmacovigilance & Clinical Practice',
      skills: ['ADR Detection, Assessment & Reporting', 'Medication Chart & Prescription Review', 'Drug Information Queries', 'Patient Counselling', 'Case Documentation & Presentation']
    },
    {
      icon: FlaskConical,
      title: 'Laboratory (Assessed Practicals)',
      skills: ['Aseptic Technique', 'Media Preparation & Sterilisation', 'Pure-Culture Isolation & Enumeration', 'Biochemical Identification', 'Sterility Testing', 'Minimum Inhibitory Concentration Determination', 'Microbiological Assay of Antibiotics', 'Formulation of Dosage Forms']
    },
    {
      icon: Microscope,
      title: 'Analytical',
      skills: ['UV-Visible & IR Spectroscopy', 'Fluorimetry', 'Colourimetry', 'Chromatography (TLC, Paper, HPLC)', 'Flame Photometry', 'Potentiometric & Conductometric Titration']
    },
    {
      icon: Monitor,
      title: 'Data & Computing',
      skills: ['Bash / Linux Command Line', 'High-Performance Computing', 'R', 'Applied Biostatistics (Chi-square, Paired t-tests)', 'Descriptive & Inferential Analysis', 'Large-Dataset Handling', 'Microsoft Excel, Word & PowerPoint']
    },
    {
      icon: MessageSquare,
      title: 'Communication',
      skills: ['Scientific Writing & Reporting', 'Technical Presentation', 'Multidisciplinary Teamwork', 'English (Fluent)', 'Telugu (Native)', 'Hindi (Fluent)']
    }
  ];

  const education = [
    {
      school: "Dublin City University, School of Biotechnology",
      degree: "Master of Science (MSc) in Diagnostics and Precision Medicine",
      location: "Dublin, Ireland",
      dates: "2026",
      details: "Relevant Coursework: Molecular Diagnostics, Translational Bioinformatics, Precision Medicine, Recombinant DNA Technology, Applied Immunology, Biomedical Diagnostics, Applied Biostatistics"
    },
    {
      school: "CMR College of Pharmacy",
      degree: "Doctor of Pharmacy (PharmD)",
      location: "Hyderabad, India",
      dates: "2019 – 2025",
      details: "Relevant Coursework: Clinical Research, Pharmacology, Pharmacotherapeutics, Pharmaceutical Microbiology, Pharmaceutical Analysis, Clinical Toxicology, Pharmacoepidemiology, Pharmacokinetics"
    }
  ];

  const team = "Vankodoth S, Boddu S, Gadila S, Mekala SC, Rama Rao T";
  const papers: { title: string; authors: string; publication: string; link: string }[] = [
    { title: "Assessing the electrolyte imbalances, predisposing factors and their impact on sleep quality in chronic kidney disease patients: a hospital-based study", authors: "Vankodoth S, Dhomakonda B, Mekala SC, Gadila S, Boddu S, Rama Rao T", publication: "Int J Basic Clin Pharmacol. 2025;14(4):537-543", link: "https://doi.org/10.18203/2319-2003.ijbcp20251839" },
    { title: "Advances in therapeutic strategies for cervical cancer", authors: "", publication: "Accepted for publication in a Scopus-indexed journal (in press), 2026", link: "" },
    { title: "Understanding and managing the complications of chronic kidney disease: a comprehensive review", authors: "Vankodoth S, Dhomakonda B, Mekala SC, Gadila S, Boddu S, Rama Rao T", publication: "Int J Sci Res Arch. 2025;15(3):688-699", link: "https://doi.org/10.30574/ijsra.2025.15.3.1451" },
    { title: "A review on types and treatment strategies of severe combined immunodeficiency", authors: "Dhomakonda B, Vankodoth S, Boddu S, Gadila S, Mekala SC, Rama Rao T", publication: "J Drug Deliv Ther. 2025;15(3):161-167", link: "" },
    { title: "A case report on acute disseminated encephalomyelitis in adult", authors: "Dhomakonda B, Boddu S, Gadila S, Mekala SC", publication: "Indian J Case Rep. 2025;11(3):133-135", link: "" },
    { title: "Blue baby syndrome", authors: team, publication: "Int J Pharm Pharm Res. 2025;31(3):418-424", link: "" },
    { title: "Anti-synthetase syndrome (PL-7 positive) presenting with necrotizing inflammatory myositis and right-sided pneumonia: a diagnostic challenge", authors: "Vankodoth S, Gadila S, Mekala SC, Boddu S, Rama Rao T", publication: "Int J Innov Sci Res Technol. 2025;10(5):2813-2816", link: "https://doi.org/10.38124/ijisrt/25may865" },
    { title: "Overlapping autoimmune diseases: systemic lupus erythematosus with secondary Sjögren’s syndrome", authors: team, publication: "World J Biol Pharm Health Sci. 2025", link: "" },
    { title: "Quadriparesis secondary to hypokalemia in tenofovir-induced Fanconi syndrome: a case report", authors: team, publication: "In: Issues on Health Science. ZenToks Books; ISBN 978-81-958975-1-3. Ch. 6", link: "" },
    { title: "Fournier’s gangrene in a patient with poorly controlled diabetes: a clinical challenge", authors: "Vankodoth S, Boddu S, Mekala SC, Gadila S, Rama Rao T", publication: "Asian J Case Rep Med Health. 2025;8(1):204-210", link: "https://doi.org/10.9734/ajcrmh/2025/v8i1243" }
  ];

  const certifications = [
    { title: "Certificate Course in Clinical Oncology", platform: "Medvarsity (Apollo Hospitals) · Four-month programme" },
    { title: "National Conference on Pharmacy and Pharmaceutical Sciences (NCPPS)", platform: "2022" },
    { title: "National Conference on Digital Transformation in Healthcare (NCDT)", platform: "2024" }
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="relative flex items-center justify-center">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 flex-shrink-0">
              {navItems.map((item) => (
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

              {navItems.map((item) => (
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
                alt="Sai Charitha Mekala"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-black mb-6 tracking-wide leading-tight break-words">
              SAI CHARITHA MEKALA
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Clinical Research & Pharmaceutical Sciences Professional · Precision Medicine
            </div>
            <div className="text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-brown/80 mb-4">
              DUBLIN, IRELAND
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
              { label: 'PEER-REVIEWED PUBLICATIONS', value: '10', detail: 'Research, Reviews & Case Reports' },
              { label: 'BACTERIAL GENOMES ANALYSED', value: '1,040', detail: 'MSc Research at DCU' },
              { label: 'HOSPITAL INTERNSHIP', value: '12', detail: 'Months Across 4 Departments' }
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
              A Doctor of Pharmacy with an MSc in Diagnostics and Precision Medicine, combining clinical, laboratory and computational training.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: ClipboardList,
                title: 'Clinical Research',
                detail: 'Trained in ICH-GCP, trial design and biostatistics, with a six-month prospective observational study of 120 inpatients.'
              },
              {
                icon: ShieldCheck,
                title: 'Pharmacovigilance',
                detail: 'Identified, assessed and reported adverse drug reactions, reviewed medication charts and counselled patients in hospital practice.'
              },
              {
                icon: FlaskConical,
                title: 'Laboratory & Data Science',
                detail: 'Microbiology and analytical practicals, plus independently built genomics pipelines on Linux, high-performance computing and R.'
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
              Research, clinical pharmacy and patient care experience across Ireland and India.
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

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Clinical research, pharmacovigilance, laboratory, analytical and data expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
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

      {/* Publications Section */}
      <section id="papers" className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">PUBLICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Peer-reviewed research, reviews and case reports.
            </p>
          </div>
          <div className="space-y-8">
            {papers.map((paper, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                {paper.authors && <p className="text-sm text-brown font-light mb-1">{paper.authors}</p>}
                <p className="text-brown font-medium mb-2">{paper.publication}</p>
                {paper.link && (
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">CERTIFICATIONS & CONFERENCES</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 tracking-wide leading-tight break-words">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Open to roles in clinical research, pharmacovigilance, laboratory and quality science, and medical information across Ireland. Eligible to work in Ireland (Stamp 1G Graduate Permission).
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <MapPin className="w-6 h-6 text-brown mr-6" />
              <span className="text-white/80 font-light">Dublin, Ireland</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+353899545447"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +353 89 954 5447
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/sai-charitha-mekala-b92207387/"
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
                href="mailto:saicharithamekala1713@outlook.com"
                className="text-white/80 font-light hover:text-white transition-colors break-all"
              >
                saicharithamekala1713@outlook.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2026 Sai Charitha Mekala.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
