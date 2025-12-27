import { 
  Brain, 
  Gamepad2, 
  Code2, 
  Cloud, 
  Smartphone,
  Cpu,
  User,
  Target,
  Heart,
  Globe,
  Briefcase,
  GraduationCap,
  Award,
  Rocket,
  Users,
  ExternalLink,
  Github,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Send,
  Star
} from 'lucide-react';

export const iconComponents = {
  Brain,
  Gamepad2,
  Code2,
  Cloud,
  Smartphone,
  Cpu,
  User,
  Target,
  Heart,
  Globe,
  Briefcase,
  GraduationCap,
  Award,
  Rocket,
  Users,
  ExternalLink,
  Github,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Send,
  Star
};

export function getIcon(name) {
  return iconComponents[name] || iconComponents.Star;
}