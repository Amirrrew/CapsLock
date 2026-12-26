import { FaPython, FaReact, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub ,FaCss3 } from 'react-icons/fa'
import { SiDjango, SiTailwindcss, SiPostgresql } from 'react-icons/si'
import { TbApi ,TbBrandCSharp } from 'react-icons/tb'
import { RiTailwindCssFill } from 'react-icons/ri'

const ICONS = {
  FaPython, FaReact, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub,
  SiDjango, SiTailwindcss, SiPostgresql, TbApi, TbBrandCSharp ,RiTailwindCssFill  ,FaCss3
}

export default function TechIcon({ iconname ,size }) {
  const Icon = ICONS[iconname]
  console.log(iconname ,Icon)
  if (!Icon) return null
  return <Icon size={size} />
}