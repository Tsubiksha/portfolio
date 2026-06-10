import { ArrowRight, ArrowUpRight, AudioWaveform, BadgeCheck, BarChart3, BookOpen, BrainCircuit, BriefcaseBusiness, CalendarDays, Camera, Check, ChevronDown, Cloud, Code2, Copy, Crown, Database, ExternalLink, FileText, Github, Globe2, GraduationCap, Hand, Handshake, Lightbulb, Linkedin, Mail, Medal, MessageCircle, Network, PhoneCall, Play, Puzzle, Rocket, ScanEye, School, Search, Sparkles, Trophy, UsersRound, Video, Workflow, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CSSProperties, FormEvent, useEffect, useState } from "react";
import { IconType } from "react-icons";
import { FaBrain, FaChartBar, FaChartLine, FaCode, FaDatabase, FaJava, FaKey, FaRobot, FaSearch } from "react-icons/fa";
import {
  SiCss,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPandas,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss
} from "react-icons/si";
import { ArchitectureFlow } from "../components/ArchitectureFlow";
import { GlassCard } from "../components/GlassCard";
import { Section } from "../components/Section";
import { achievements, certifications, experiences, projects, skillGroups, timeline } from "../data/portfolio";
import { fadeUp, stagger } from "../animations/motion";
import { contact } from "../utils/contact";
import { resumePath } from "../utils/assets";

const skillIcons: Record<string, { icon: IconType; color: string }> = {
  RAG: { icon: FaRobot, color: "#a78bfa" },
  GraphRAG: { icon: FaBrain, color: "#22d3ee" },
  "LLM Applications": { icon: FaRobot, color: "#f472b6" },
  "Semantic Search": { icon: FaSearch, color: "#38bdf8" },
  "Prompt Engineering": { icon: FaCode, color: "#fbbf24" },
  Ollama: { icon: FaRobot, color: "#f8fafc" },
  ChromaDB: { icon: FaDatabase, color: "#fb7185" },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  Django: { icon: SiDjango, color: "#44b78b" },
  "Spring Boot": { icon: SiSpringboot, color: "#6db33f" },
  Flask: { icon: SiFlask, color: "#f8fafc" },
  "REST APIs": { icon: FaCode, color: "#60a5fa" },
  "JWT Authentication": { icon: FaKey, color: "#d946ef" },
  React: { icon: SiReact, color: "#61dafb" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38bdf8" },
  HTML5: { icon: SiHtml5, color: "#e34f26" },
  CSS3: { icon: SiCss, color: "#1572b6" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  MySQL: { icon: SiMysql, color: "#4479a1" },
  SQL: { icon: FaDatabase, color: "#f59e0b" },
  Pandas: { icon: SiPandas, color: "#e70488" },
  "Power BI": { icon: FaChartBar, color: "#f2c811" },
  "Data Visualization": { icon: FaChartLine, color: "#34d399" },
  Python: { icon: SiPython, color: "#ffd43b" },
  Java: { icon: FaJava, color: "#f89820" },
  Git: { icon: SiGit, color: "#f05032" },
  GitHub: { icon: SiGithub, color: "#f8fafc" }
};

const projectWatermarkIcons = {
  network: Network,
  brain: BrainCircuit,
  file: FileText,
  users: UsersRound,
  search: Search,
  school: School,
  message: MessageCircle,
  camera: Camera,
  scan: ScanEye,
  video: Video,
  waveform: AudioWaveform,
  workflow: Workflow
};

function SkillBadge({ skill }: { skill: string }) {
  const config = skillIcons[skill] ?? { icon: FaCode, color: "#22d3ee" };
  const Icon = config.icon;

  return (
    <b className="skill-chip" style={{ "--skill-color": config.color } as CSSProperties}>
      <Icon aria-hidden="true" />
      <span>{skill}</span>
    </b>
  );
}

export function About() {
  const strengths = [
    { title: "Problem Solving", description: "Breaking complex challenges into practical, logical solutions.", tags: ["Debugging", "Logic", "Solution Design"], icon: Puzzle, accent: "cyan" },
    { title: "Analytical Thinking", description: "Making decisions using structured analysis and data-driven reasoning.", tags: ["Data Thinking", "Patterns", "Insights"], icon: BarChart3, accent: "blue" },
    { title: "Team Collaboration", description: "Working effectively with teams to deliver shared goals and quality outcomes.", tags: ["Teamwork", "Ownership", "Support"], icon: Handshake, accent: "emerald" },
    { title: "Communication", description: "Explaining ideas clearly and collaborating professionally with others.", tags: ["Clarity", "Presentation", "Discussion"], icon: MessageCircle, accent: "violet" },
    { title: "Leadership", description: "Taking responsibility, guiding tasks, and driving initiatives forward.", tags: ["Ownership", "Initiative", "Decision Making"], icon: Crown, accent: "gold" },
    { title: "Continuous Learning", description: "Exploring new tools, technologies, and modern development practices.", tags: ["Curiosity", "Growth", "Adaptability"], icon: BookOpen, accent: "pink" }
  ];

  const aboutFocus = [
    { title: "AI Engineering", icon: BrainCircuit },
    { title: "GraphRAG Systems", icon: Network },
    { title: "Full-Stack Development", icon: Code2 },
    { title: "Data Analytics", icon: BarChart3 },
    { title: "Data Engineering", icon: Database }
  ];

  const interests = [
    {
      title: "Artificial Intelligence",
      category: "AI",
      description: "Building intelligent applications using AI, RAG, LLMs, and advanced machine learning technologies.",
      icon: BrainCircuit,
      accent: "cyan"
    },
    {
      title: "Full-Stack Development",
      category: "Web",
      description: "Creating modern frontend and backend applications with scalable architectures and seamless user experiences.",
      icon: Code2,
      accent: "purple"
    },
    {
      title: "Data Analytics",
      category: "Data",
      description: "Transforming raw data into actionable insights through analytics, visualization, and reporting solutions.",
      icon: BarChart3,
      accent: "emerald"
    },
    {
      title: "Data Engineering",
      category: "Engineering",
      description: "Designing efficient data pipelines, databases, ETL workflows, and data processing systems.",
      icon: Database,
      accent: "orange"
    },
    {
      title: "GraphRAG Systems",
      category: "GraphRAG",
      description: "Building graph-powered retrieval systems that enhance context understanding and AI reasoning.",
      icon: Network,
      accent: "pink"
    },
    {
      title: "Technology Exploration",
      category: "Tech",
      description: "Continuously learning modern tools, AI advancements, software technologies, and engineering trends.",
      icon: Cloud,
      accent: "sky"
    }
  ];

  return (
    <Section id="about" eyebrow="Profile" title="Who I Am" className="profile-about-section">
      <motion.div
        className="profile-about-layout"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.article className="about-personal-card" variants={fadeUp}>
          <div className="about-card-heading">
            <span className="about-card-icon"><Hand size={24} /></span>
            <div>
              <span>About Me</span>
              <h3>B.Tech Artificial Intelligence & Data Science Student</h3>
            </div>
          </div>

          <div className="about-personal-copy">
            <p>I am a B.Tech Artificial Intelligence &amp; Data Science student passionate about building intelligent applications and solving real-world problems through technology.</p>
            <p>My interests span Artificial Intelligence, Full-Stack Development, Data Engineering, Data Analytics, and GraphRAG systems.</p>
            <p>I enjoy transforming ideas into scalable software solutions while continuously learning modern technologies and engineering practices.</p>
          </div>

          <div className="about-current-focus">
            <div className="about-focus-heading"><Sparkles size={16} /><span>Current Focus</span></div>
            <div className="about-focus-badges">
              {aboutFocus.map(({ title, icon: Icon }) => (
                <motion.span key={title} whileHover={{ y: -2, scale: 1.02 }}>
                  <Icon size={14} /> {title}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.article>

        <div className="interest-panel">
          <motion.div className="interest-heading" variants={fadeUp}>
            <div><Lightbulb size={20} /><h3>Areas of Interest</h3></div>
            <p>Technologies and disciplines I actively explore and build with.</p>
          </motion.div>

          <motion.div className="interest-grid" variants={stagger}>
            {interests.map(({ title, category, description, icon: Icon, accent }, index) => (
              <motion.article
                className={`interest-card interest-${accent}`}
                key={title}
                variants={fadeUp}
                whileHover={{ y: -7, scale: 1.025 }}
                transition={{ duration: 0.22 }}
              >
                <Icon className="interest-watermark" aria-hidden="true" />
                <div className="interest-card-top">
                  <span className="interest-icon"><Icon size={24} /></span>
                  <span className="interest-category">{category}</span>
                </div>
                <h4>{title}</h4>
                <p>{description}</p>
                <span className="interest-border" aria-hidden="true" />
                <span className="interest-index">{String(index + 1).padStart(2, "0")}</span>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <motion.div className="strengths-block" variants={fadeUp}>
          <div className="strengths-heading">
            <div><Sparkles size={17} /><span>What Drives Me</span></div>
            <p>The mindset and qualities that shape how I learn, build, and collaborate.</p>
          </div>
          <motion.div className="strengths-grid" variants={stagger}>
            {strengths.map(({ title, description, tags, icon: Icon, accent }) => (
              <motion.article className={`strength-card strength-${accent}`} key={title} variants={fadeUp} whileHover={{ y: -5, scale: 1.015 }}>
                <span className="strength-icon"><Icon size={22} /></span>
                <div className="strength-copy">
                  <strong>{title}</strong>
                  <p>{description}</p>
                  <div className="strength-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

export function Timeline() {
  const [activeYear, setActiveYear] = useState("2023");
  const milestoneIcons = {
    education: GraduationCap,
    analytics: BarChart3,
    internship: BriefcaseBusiness,
    ai: BrainCircuit
  };
  const journeyProjectIcons = {
    analytics: BarChart3,
    school: School,
    smarthire: UsersRound,
    graphrag: Network,
    document: FileText,
    vision: ScanEye,
    media: Video,
    workflow: Workflow
  };
  const currentFocus = [
    { label: "AI Engineering", icon: BrainCircuit },
    { label: "GraphRAG Systems", icon: Network },
    { label: "Full-Stack Development", icon: Code2 },
    { label: "Data Analytics", icon: BarChart3 },
    { label: "Data Engineering", icon: Database }
  ];

  return (
    <Section id="journey" eyebrow="Trajectory" title="My Growth Journey" className="journey-section">
      <motion.div className="journey-content" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-90px" }}>
        <motion.p className="journey-subtitle" variants={fadeUp}>
          From an AI &amp; Data Science student to building intelligent applications, enterprise platforms, and AI-powered solutions.
        </motion.p>

        <div className="milestone-timeline">
          <motion.div className="milestone-connector" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }}>
            <span />
          </motion.div>

          {timeline.map((milestone, index) => {
            const Icon = milestoneIcons[milestone.icon as keyof typeof milestoneIcons];
            const expanded = activeYear === milestone.year;
            return (
              <motion.article
                className={`milestone-card milestone-${milestone.accent} ${expanded ? "is-expanded" : ""}`}
                key={milestone.year}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
              >
                <span className="milestone-node"><Icon size={20} /></span>
                <button className="milestone-summary" type="button" onClick={() => setActiveYear(expanded ? "" : milestone.year)} aria-expanded={expanded}>
                  <span className="milestone-year">{milestone.year}</span>
                  <div className="milestone-title">
                    <span>{milestone.marker}</span>
                    <h3>{milestone.title}</h3>
                  </div>
                  <ChevronDown className="milestone-chevron" size={20} />
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      className="milestone-details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div>
                        <p>{milestone.description}</p>
                        {"internship" in milestone && milestone.internship && (
                          <section>
                            <h4>Internship</h4>
                            <div className="journey-feature-card">
                              <Globe2 size={19} />
                              <div>
                                <strong>{milestone.internship.role}</strong>
                                <span>{milestone.internship.company}</span>
                              </div>
                            </div>
                          </section>
                        )}
                        {"projects" in milestone && milestone.projects && (
                          <section>
                            <h4>{milestone.year === "2026" ? "Project Showcase" : milestone.year === "2025" ? "Major Project" : "Project"}</h4>
                            <div className="journey-project-grid">
                              {milestone.projects.map((project) => {
                                const ProjectIcon = journeyProjectIcons[project.icon as keyof typeof journeyProjectIcons];
                                return (
                                  <motion.div className="journey-project-card" key={project.name} whileHover={{ y: -4, scale: 1.015 }}>
                                    <span><ProjectIcon size={18} /></span>
                                    <div>
                                      <strong>{project.name}</strong>
                                      <small>{project.category}</small>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </div>
                          </section>
                        )}
                        {"skills" in milestone && milestone.skills && (
                          <section>
                            <h4>Skills Developed</h4>
                            <div className="milestone-skill-tags">{milestone.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                          </section>
                        )}
                        <section>
                          <h4>Milestone Highlights</h4>
                          <div className="milestone-tags">{milestone.highlights.map((item) => <span key={item}><Check size={13} /> {item}</span>)}</div>
                        </section>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        <motion.div className="current-focus" variants={fadeUp}>
          <div>
            <span>Current Focus</span>
            <p>The technologies and disciplines I am actively advancing.</p>
          </div>
          <div className="current-focus-badges">
            {currentFocus.map(({ label, icon: Icon }) => (
              <motion.span key={label} whileHover={{ y: -3, scale: 1.025 }}>
                <Icon size={16} /> {label}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Selected Work" title="Featured Projects">
      <motion.div className="project-stack" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {projects.map((project) => (
          <GlassCard key={project.name} className={project.featured ? "project-card featured" : "project-card"}>
            <div className="project-watermarks" aria-hidden="true">
              {project.watermarkIcons.map((iconName, index) => {
                const WatermarkIcon = projectWatermarkIcons[iconName as keyof typeof projectWatermarkIcons];
                return <WatermarkIcon key={iconName} className={`project-watermark project-watermark-${index + 1}`} />;
              })}
            </div>
            <div className="project-copy">
              <span className="project-category"><Sparkles size={13} /> {project.category}</span>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-impact" aria-label="Project impact">
                {project.impact.map((item) => <span key={item}>{item}</span>)}
              </div>

              <div className="project-block">
                <small>Technology Stack</small>
                <div className="pill-row project-tech">{project.tech.map((tech) => <b key={tech}>{tech}</b>)}</div>
              </div>

              <div className="project-block">
                <small>Key Capabilities</small>
                <ul className="project-features">
                  {project.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}
                </ul>
              </div>

              <div className="project-links">
                {"docsUrl" in project && project.docsUrl && (
                  <a className="btn project-action" href={project.docsUrl} target="_blank" rel="noopener noreferrer">
                    <BookOpen size={17} /> View Documentation <ArrowUpRight size={15} />
                  </a>
                )}
                {"demoUrl" in project && project.demoUrl && (
                  <a className="btn primary project-action" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <Play size={17} /> Live Demo <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
            <div className="project-architecture">
              <ArchitectureFlow steps={project.architecture} />
            </div>
          </GlassCard>
        ))}
      </motion.div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Capabilities" title="Technical Skills">
      <motion.div className="skills-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {skillGroups.map(([group, skills]) => (
          <GlassCard key={String(group)}>
            <h3>{group}</h3>
            <div className="pill-row skill-list">
              {(skills as string[]).map((skill) => <SkillBadge key={skill} skill={skill} />)}
            </div>
          </GlassCard>
        ))}
      </motion.div>
    </Section>
  );
}

export function Experience() {
  const [selectedExperience, setSelectedExperience] = useState<(typeof experiences)[number] | null>(null);
  const experienceIcons = { web: Globe2, ai: BrainCircuit };

  useEffect(() => {
    if (!selectedExperience) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedExperience(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedExperience]);

  return (
    <Section id="experience" eyebrow="Practice" title="Internship Experience" className="internship-section">
      <motion.div className="internship-progress" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-90px" }}>
        <motion.div className="internship-line" variants={fadeUp}>
          {experiences.map((experience, index) => (
            <div className="internship-milestone" key={experience.year}>
              <span>{experience.year}</span>
              <i />
              <small>{index === 0 ? "Frontend Foundation" : "AI Engineering Growth"}</small>
            </div>
          ))}
        </motion.div>

        <motion.div className="internship-grid" variants={stagger}>
          {experiences.map((experience) => {
            const Icon = experienceIcons[experience.icon as keyof typeof experienceIcons];
            return (
              <motion.button
                className={`internship-card internship-${experience.accent}`}
                key={experience.role}
                type="button"
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.012 }}
                onClick={() => setSelectedExperience(experience)}
              >
                <div className="internship-card-top">
                  <span className="internship-type-icon"><Icon size={25} /></span>
                  <span className="internship-year">{experience.year}</span>
                </div>
                <span className="internship-type">{experience.type}</span>
                <h3>{experience.role}</h3>
                <div className="internship-company-row">
                  <strong>{experience.company}</strong>
                  <span><CalendarDays size={14} /> {experience.duration}</span>
                </div>
                <p>{experience.summary}</p>
                <span className="internship-view">View Details <ArrowRight size={16} /></span>
                <span className="internship-card-line" aria-hidden="true" />
              </motion.button>
            );
          })}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {selectedExperience && (() => {
          const Icon = experienceIcons[selectedExperience.icon as keyof typeof experienceIcons];
          return (
            <motion.div
              className="experience-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setSelectedExperience(null);
                }
              }}
            >
              <motion.article
                className={`experience-modal internship-${selectedExperience.accent}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="experience-modal-title"
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <button className="experience-modal-close" type="button" aria-label="Close internship details" onClick={() => setSelectedExperience(null)}>
                  <X size={20} />
                </button>

                <header className="experience-modal-header">
                  <span className="internship-type-icon"><Icon size={27} /></span>
                  <div>
                    <span>{selectedExperience.type}</span>
                    <h2 id="experience-modal-title">{selectedExperience.role}</h2>
                    <p>{selectedExperience.company}</p>
                  </div>
                  <span className="internship-year">{selectedExperience.year}</span>
                </header>

                <div className="experience-duration"><CalendarDays size={17} /><strong>Duration</strong><span>{selectedExperience.duration} ({selectedExperience.year})</span></div>

                <div className="experience-modal-section">
                  <h3>About</h3>
                  <p>{selectedExperience.about}</p>
                </div>

                <div className="experience-modal-section">
                  <h3>Key Contributions</h3>
                  <ul>{selectedExperience.contributions.map((item) => <li key={item}><Check size={15} /> {item}</li>)}</ul>
                </div>

                <div className="experience-modal-section">
                  <h3>Skills Gained</h3>
                  <div className="experience-skill-grid">{selectedExperience.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>

                {"projects" in selectedExperience && selectedExperience.projects && (
                  <div className="experience-modal-section">
                    <h3>Projects Built</h3>
                    <ul>{selectedExperience.projects.map((project) => <li key={project}><Rocket size={15} /> {project}</li>)}</ul>
                  </div>
                )}

                <div className="experience-modal-section">
                  <h3>Achievements</h3>
                  <ul>{selectedExperience.achievements.map((item) => <li key={item}><BadgeCheck size={15} /> {item}</li>)}</ul>
                </div>
              </motion.article>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </Section>
  );
}

export function Achievements() {
  const achievementIcons = { trophy: Trophy, medal: Medal, data: Database };

  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements" className="recognition-section">
      <motion.div className="recognition-content" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-90px" }}>
        <motion.div className="achievement-grid" variants={stagger}>
          {achievements.map((achievement) => {
            const Icon = achievementIcons[achievement.icon as keyof typeof achievementIcons];
            return (
              <motion.article
                className={`achievement-card achievement-${achievement.accent}`}
                key={achievement.title}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <div className="achievement-top">
                  <span className="achievement-icon"><Icon size={25} /></span>
                  <span className="achievement-badge">{achievement.badge}</span>
                </div>
                <span className="achievement-highlight">{achievement.highlight}</span>
                <h3>{achievement.title}</h3>
                <h4>{achievement.organization}</h4>
                <p>{achievement.description}</p>
                <span className="achievement-glow-line" aria-hidden="true" />
              </motion.article>
            );
          })}
        </motion.div>
      </motion.div>
    </Section>
  );
}

export function Certifications() {
  const certificationIcons = { ai: BrainCircuit, python: SiPython, database: Database, cloud: Cloud };

  return (
    <Section id="certifications" eyebrow="Learning" title="Certifications" className="certification-section">
      <motion.div className="certification-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-90px" }}>
        {certifications.map((certification) => {
          const Icon = certificationIcons[certification.icon as keyof typeof certificationIcons];
          return (
            <motion.article
              className="certification-card"
              key={certification.title}
              variants={fadeUp}
              whileHover={{ y: -7, scale: 1.01 }}
            >
              <div className="certification-header">
                <span className="certification-icon"><Icon size={25} /></span>
                <span className="verified-badge"><BadgeCheck size={14} /> Verified Learning</span>
              </div>
              <span className="certification-category">{certification.category}</span>
              <h3>{certification.title}</h3>
              <div className="certification-meta">
                <span><GraduationCap size={15} /> {certification.issuer}</span>
                <span><CalendarDays size={15} /> {certification.year}</span>
              </div>
              <p>{certification.description}</p>
              <span className="certification-border" aria-hidden="true" />
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}

export function ResumeActions() {
  return (
    <section id="resume" className="resume-actions" aria-label="Resume actions">
      <a className="btn primary" href={resumePath} download="Subiksha_Thangavel_Resume.pdf">Download Resume</a>
      <a className="btn" href={resumePath} target="_blank" rel="noopener noreferrer">View Resume</a>
    </section>
  );
}

export function Contact() {
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const fallback = document.createElement("textarea");
      fallback.value = contact.email;
      fallback.style.position = "fixed";
      fallback.style.opacity = "0";
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand("copy");
      fallback.remove();
    }

    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2200);
  };

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const messageSubject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(messageSubject || `Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const recipient = encodeURIComponent(contact.email);

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <Section id="contact" eyebrow="Contact" title="Let's Connect & Create Impact" className="contact-section">
      <motion.div className="contact-content" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
        <motion.p className="contact-subtitle" variants={fadeUp}>
          Whether you&apos;re looking for an AI Engineer, Full-Stack Developer, or Data Enthusiast, I&apos;d love to discuss opportunities, collaborations, and innovative projects.
        </motion.p>

        <div className="contact-grid">
          <motion.div className="contact-panel contact-connect-panel" variants={fadeUp}>
            <div className="contact-panel-heading">
              <span className="contact-heading-icon"><Handshake size={21} /></span>
              <div>
                <span>Start a Conversation</span>
                <h3>Let&apos;s Connect</h3>
              </div>
            </div>
            <p className="contact-intro">
              I&apos;m always excited to connect with professionals, recruiters, and teams working on innovative technologies. Feel free to reach out regarding opportunities, collaborations, internships, or technical discussions.
            </p>

            <div className="contact-status">
              <span><i /> Open to Opportunities</span>
              <p>Actively exploring opportunities in AI Engineering, Full-Stack Development, Data Analytics, and Data Engineering.</p>
            </div>

            <div className="contact-cards">
              <motion.div
                className={`contact-card contact-email ${emailCopied ? "is-copied" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={`Copy email address ${contact.email}`}
                onClick={copyEmail}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    copyEmail();
                  }
                }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <Mail className="contact-card-watermark" aria-hidden="true" />
                <span className="contact-card-icon"><Mail size={30} /></span>
                <div className="contact-card-copy">
                  <small>Email</small>
                  <strong>Primary Communication</strong>
                  <b className="contact-email-address">{contact.email} {emailCopied ? <Check size={13} /> : <Copy size={13} />}</b>
                  <p>Best way to reach me for opportunities and collaborations.</p>
                  <div className="contact-email-actions">
                    <span className="contact-copy-state">{emailCopied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy Email</>}</span>
                    <a href={`mailto:${contact.email}`} onClick={(event) => event.stopPropagation()}>Email Me <ArrowUpRight size={13} /></a>
                  </div>
                </div>
              </motion.div>
              <motion.a className="contact-card contact-linkedin" href={contact.linkedin} target="_blank" rel="noopener noreferrer" whileHover={{ y: -4, scale: 1.01 }}>
                <Linkedin className="contact-card-watermark" aria-hidden="true" />
                <span className="contact-card-icon"><Linkedin size={30} /></span>
                <div className="contact-card-copy"><small>LinkedIn</small><strong>Professional Network</strong><p>Connect with me and explore my professional journey.</p></div>
                <ArrowUpRight size={16} />
              </motion.a>
              <motion.a className="contact-card contact-github" href={contact.github} target="_blank" rel="noopener noreferrer" whileHover={{ y: -4, scale: 1.01 }}>
                <Github className="contact-card-watermark" aria-hidden="true" />
                <span className="contact-card-icon"><Github size={30} /></span>
                <div className="contact-card-copy"><small>GitHub</small><strong>Projects &amp; Code</strong><p>Explore my repositories, AI projects, and technical work.</p></div>
                <ArrowUpRight size={16} />
              </motion.a>
              <motion.a className="contact-card contact-phone" href={`tel:${contact.phone}`} whileHover={{ y: -4, scale: 1.01 }}>
                <PhoneCall className="contact-card-watermark" aria-hidden="true" />
                <span className="contact-card-icon"><PhoneCall size={30} /></span>
                <div className="contact-card-copy"><small>Phone</small><strong>Direct Contact</strong><b>+91 9500725228</b><p>Available for professional discussions and opportunities.</p></div>
                <ArrowUpRight size={16} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div className="contact-panel contact-message-panel" variants={fadeUp}>
            <div className="contact-panel-heading">
              <span className="contact-heading-icon"><MessageCircle size={21} /></span>
              <div>
                <span>Write to Me</span>
                <h3>Send a Message</h3>
              </div>
            </div>
            <p className="contact-form-intro">Have an opportunity, project, or collaboration in mind? Let&apos;s start a conversation.</p>
            <form className="contact-form" onSubmit={sendMessage}>
              <label>
                <span>Name</span>
                <input aria-label="Name" name="name" placeholder="Your name" autoComplete="name" required />
              </label>
              <label>
                <span>Email</span>
                <input aria-label="Email" name="email" placeholder="you@example.com" type="email" autoComplete="email" required />
              </label>
              <label>
                <span>Subject</span>
                <input aria-label="Subject" name="subject" placeholder="Opportunity or collaboration" required />
              </label>
              <label>
                <span>Message</span>
                <textarea aria-label="Message" name="message" placeholder="Tell me about the opportunity or project..." rows={6} required />
              </label>
              <motion.button className="btn primary contact-submit" type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                Send Message <ArrowRight size={17} />
              </motion.button>
            </form>
          </motion.div>
        </div>

        <AnimatePresence>
          {emailCopied && (
            <motion.div
              className="email-copy-toast"
              role="status"
              initial={{ opacity: 0, y: 18, scale: .96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: .97 }}
            >
              <Check size={17} /> Email copied to clipboard
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
