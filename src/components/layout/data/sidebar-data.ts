import {
  LayoutDashboard,
  Building2,
  FileText,
  Users,
  Briefcase,
  Settings,
  UserCog,
  Bell,
  Shield,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'Usuário',
    email: 'usuario@trynova.com.br',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Trynova',
      logo: Shield,
      plan: 'Gestão de Documentos',
    },
  ],
  navGroups: [
    {
      title: 'Geral',
      items: [
        {
          title: 'Dashboard',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'Documentos',
          url: '/documentos',
          icon: FileText,
        },
        {
          title: 'Unidades',
          url: '/unidades',
          icon: Building2,
        },
        {
          title: 'Clientes',
          url: '/clientes',
          icon: Briefcase,
        },
        {
          title: 'Usuários',
          url: '/usuarios',
          icon: Users,
        },
      ],
    },
    {
      title: 'Sistema',
      items: [
        {
          title: 'Configurações',
          icon: Settings,
          items: [
            {
              title: 'Perfil',
              url: '/settings',
              icon: UserCog,
            },
            {
              title: 'Notificações',
              url: '/settings/notifications',
              icon: Bell,
            },
          ],
        },
      ],
    },
  ],
}