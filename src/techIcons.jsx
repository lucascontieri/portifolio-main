import { FaJava, FaAws } from 'react-icons/fa'
import {
  SiSpringboot, SiSpringsecurity, SiTypescript, SiJavascript, SiReact, SiNextdotjs,
  SiFlutter, SiDart, SiHtml5, SiCss, SiPostgresql, SiMysql, SiDocker, SiFlyway,
  SiGooglegemini, SiPython, SiGit, SiGithub, SiVercel, SiTailwindcss,
  SiNodedotjs, SiJsonwebtokens,
} from 'react-icons/si'
import { LuWandSparkles } from 'react-icons/lu'

// Ícone, logo colorido, cor de marca, nome acessível e apelidos de cada tecnologia
export const TECH = {
  'Java 21': { Icon: FaJava, img: '/tech/java.svg', color: '#f89820', aliases: ['java', 'java 17'] },
  'Spring Boot': { Icon: SiSpringboot, img: '/tech/spring.svg', color: '#6db33f', aliases: ['spring', 'springboot'] },
  'Spring Security': { Icon: SiSpringsecurity, color: '#6db33f', aliases: ['springsecurity'] },
  TypeScript: { Icon: SiTypescript, img: '/tech/typescript.svg', color: '#3178c6', aliases: ['ts'] },
  JavaScript: { Icon: SiJavascript, color: '#f7df1e', aliases: ['js'] },
  React: { Icon: SiReact, img: '/tech/react.svg', color: '#61dafb', aliases: ['reactjs'] },
  'Next.js': { Icon: SiNextdotjs, img: '/tech/nextjs.svg', color: '#f2f0ea', aliases: ['next', 'nextjs'] },
  Flutter: { Icon: SiFlutter, img: '/tech/flutter.svg', color: '#54c5f8' },
  Dart: { Icon: SiDart, color: '#0175c2' },
  HTML5: { Icon: SiHtml5, color: '#e34f26', aliases: ['html'] },
  CSS: { Icon: SiCss, color: '#a06ee1', aliases: ['css3'] },
  PostgreSQL: { Icon: SiPostgresql, img: '/tech/postgresql.svg', color: '#4169e1', aliases: ['postgres', 'postgresql 16'] },
  MySQL: { Icon: SiMysql, img: '/tech/mysql.svg', color: '#4479a1' },
  Docker: { Icon: SiDocker, img: '/tech/docker.svg', color: '#2496ed' },
  AWS: { Icon: FaAws, img: '/tech/aws.svg', color: '#ff9900', aliases: ['amazon web services', 'amazon'] },
  Flyway: { Icon: SiFlyway, img: '/tech/flyway.svg', color: '#cc0200' },
  Gemini: { Icon: SiGooglegemini, img: '/tech/gemini.svg', color: '#8e75ff', aliases: ['google gemini', 'gemini 2.5 flash', 'ai'] },
  'Applied AI': { Icon: LuWandSparkles, img: '/tech/applied-ai.svg', color: '#d4ff3f', aliases: ['ia', 'inteligência artificial'] },
  Python: { Icon: SiPython, color: '#3776ab' },
  Git: { Icon: SiGit, color: '#f05032' },
  GitHub: { Icon: SiGithub, color: '#f2f0ea' },
  Vercel: { Icon: SiVercel, color: '#f2f0ea' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38bdf8', aliases: ['tailwind', 'tailwindcss'] },
  'Node.js': { Icon: SiNodedotjs, color: '#5fa04e', aliases: ['node', 'nodejs'] },
  JWT: { Icon: SiJsonwebtokens, color: '#d63aff', aliases: ['json web token'] },
}

const norm = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '')

const LOOKUP = new Map()
Object.entries(TECH).forEach(([name, tech]) => {
  LOOKUP.set(norm(name), name)
  ;(tech.aliases || []).forEach((alias) => LOOKUP.set(norm(alias), name))
})

// Encontra a tecnologia a partir de nomes de linguagens, tópicos e tags
export function resolveTech(name) {
  if (!name) return null
  const key = LOOKUP.get(norm(name))
  return key ? { name: key, ...TECH[key] } : null
}
