import type { Metadata } from 'next'
import { HomePage } from '@/components/home/HomePage'
import './home-page.css'

export const metadata: Metadata = {
  // Mahfuz's exact text, 2026-12-24 (.project/solicitor-search-2026-12-24/findings.md): frames a choice, not a claim
  title: { absolute: 'Criminal Defence Solicitor or Barrister, London | Astons Law Chambers' },
  description:
    '24/7 police station representation and emergency defence. Astons Law Chambers leverages nearly 20 years of case experience to support you. Call 07922 247 999.',
}

export default function Page() {
  return <HomePage />
}
