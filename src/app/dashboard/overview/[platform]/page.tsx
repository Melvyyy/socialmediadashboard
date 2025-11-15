import {
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react"
import { TikTokIcon, XIcon } from "@/components/icons"

const platformConfig: { [key: string]: { name: string; icon: React.ComponentType<any> } } = {
  facebook: { name: 'Facebook', icon: Facebook },
  instagram: { name: 'Instagram', icon: Instagram },
  x: { name: 'X / Twitter', icon: XIcon },
  linkedin: { name: 'LinkedIn', icon: Linkedin },
  tiktok: { name: 'TikTok', icon: TikTokIcon },
}


export default function PlatformOverviewPage({ params }: { params: { platform: string } }) {
  const config = platformConfig[params.platform] || { name: params.platform, icon: null };
  const platformName = config.name.charAt(0).toUpperCase() + config.name.slice(1);
  const Icon = config.icon

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        {Icon && <Icon className="h-8 w-8 text-primary" />}
        <h1 className="text-3xl font-bold tracking-tight">{platformName} Overview</h1>
      </div>
      <p className="text-muted-foreground">Detailed analytics for your {platformName} account.</p>
    </div>
  );
}
