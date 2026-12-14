import React from 'react';
import {
  Award,
  Building2,
  Car,
  ClipboardList,
  Copy,
  CreditCard,
  FileCheck2,
  FileText,
  Globe,
  HeartHandshake,
  IdCard,
  Landmark,
  Monitor,
  Printer,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Truck,
  type LucideProps,
} from 'lucide-react';
import type { ServiceItem } from '../data/services';

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<LucideProps>> = {
  CreditCard,
  FileCheck2,
  ClipboardList,
  Building2,
  Landmark,
  Award,
  ShieldCheck,
  HeartHandshake,
  FileText,
  Car,
  IdCard,
  Truck,
  Monitor,
  Printer,
  ScanLine,
  Copy,
  Globe,
  Sparkles,
};

interface ServiceIconProps extends LucideProps {
  name: ServiceItem['iconName'];
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, ...props }) => {
  const Icon = ICON_MAP[name] ?? FileText;
  return <Icon {...props} />;
};
