import {
  Banknote,
  BellRing,
  BookText,
  Brain,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  CreditCard,
  FlaskConical,
  Layers,
  Library,
  RefreshCw,
  Search,
  Sigma,
  Sparkles,
  Tablet,
} from 'lucide-react'

// Data files store icon NAMES as text ('Search'). getIcon('Search') returns the component:
//   const Icon = getIcon(item.icon)   then   <Icon className="size-5" />
// Add a new icon to a data file? Import it above and add it to ICONS.
const ICONS = {
  Banknote,
  BellRing,
  BookText,
  Brain,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  CreditCard,
  FlaskConical,
  Layers,
  Library,
  RefreshCw,
  Search,
  Sigma,
  Sparkles,
  Tablet,
}

export const getIcon = (name) => ICONS[name] ?? Library
