import type { SandboxId } from '../types'
import { ThreeStatementSandbox } from './ThreeStatement'
import { EVBridgeSandbox } from './EVBridge'
import { FootballFieldSandbox } from './FootballField'
import { DCFSandbox } from './DCF'
import { AccretionDilutionSandbox } from './AccretionDilution'
import { PaperLBOSandbox } from './PaperLBO'

export function Sandbox({ id }: { id: SandboxId }) {
  switch (id) {
    case 'three-statement':
      return <ThreeStatementSandbox />
    case 'ev-bridge':
      return <EVBridgeSandbox />
    case 'football-field':
      return <FootballFieldSandbox />
    case 'dcf':
      return <DCFSandbox />
    case 'accretion-dilution':
      return <AccretionDilutionSandbox />
    case 'paper-lbo':
      return <PaperLBOSandbox />
  }
}
