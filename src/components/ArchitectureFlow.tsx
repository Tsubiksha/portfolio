import {
  Bot,
  BrainCircuit,
  Bug,
  Building2,
  Camera,
  ChartNoAxesCombined,
  Clock3,
  Database,
  Eye,
  FileText,
  Globe2,
  Bell,
  LucideIcon,
  Mic2,
  MessageCircle,
  Network,
  ScanFace,
  Scissors,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
  UserRound,
  UsersRound,
  Video
} from "lucide-react";
import { motion } from "framer-motion";

export type ArchitectureStep = {
  title: string;
  icon: string;
  description: string;
};

const icons: Record<string, LucideIcon> = {
  globe: Globe2,
  spider: Bug,
  brain: BrainCircuit,
  network: Network,
  search: Search,
  bot: Bot,
  user: UserRound,
  file: FileText,
  target: Target,
  chart: ChartNoAxesCombined,
  building: Building2,
  upload: Upload,
  scissors: Scissors,
  users: UsersRound,
  shield: ShieldCheck,
  settings: Settings2,
  database: Database,
  camera: Camera,
  eye: Eye,
  scan: ScanFace,
  video: Video,
  mic: Mic2,
  clock: Clock3,
  message: MessageCircle,
  bell: Bell
};

export function ArchitectureFlow({ steps }: { steps: ArchitectureStep[] }) {
  return (
    <div className="architecture-flow" aria-label="System architecture workflow">
      <div className="architecture-heading">
        <span><Sparkles size={15} /> System Workflow</span>
        <small>{steps.length} connected stages</small>
      </div>

      <div className="architecture-pipeline">
        <motion.div
          className="pipeline-line"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <span className="pipeline-pulse" />
        </motion.div>

        {steps.map((step, index) => {
          const Icon = icons[step.icon] ?? Sparkles;

          return (
            <motion.div
              className="architecture-step"
              key={`${step.title}-${index}`}
              initial={{ opacity: 0, x: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ delay: index * 0.09, duration: 0.42, ease: "easeOut" }}
              whileHover={{ x: 5, scale: 1.015 }}
              tabIndex={0}
            >
              <span className="architecture-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="architecture-icon"><Icon size={19} /></span>
              <div className="architecture-step-copy">
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
