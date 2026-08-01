export interface Project {
  id: string
  title: string
  organization: string
  period: string
  description: string
  tools: string[]
}

export const projects: Project[] = [
  {
    id: 'element-system',
    title: 'Aplicaciones móviles multiplataforma',
    organization: 'Element System',
    period: 'Enero 2026 – Actualidad',
    description:
      'Desarrollo y mantenimiento de aplicaciones móviles multiplataforma, implementando nuevas funcionalidades, integrando servicios externos mediante APIs REST y gestionando datos en la nube, bajo metodologías ágiles.',
    tools: ['Flutter', 'Dart', 'GitHub', 'Supabase', 'REST APIs', 'Visual Studio Code']
  },
  {
    id: 'grupo-magno',
    title: 'App de seguimiento de importaciones y exportaciones agrícolas',
    organization: 'Grupo Magno',
    period: 'Julio 2024 – Junio 2025',
    description:
      'Aplicación móvil nativa para Android y iOS para el seguimiento y gestión de importaciones y exportaciones de productos agrícolas, incluyendo autenticación de usuarios y control del estado de pedidos y productos.',
    tools: ['Flutter', 'Dart', 'Supabase', 'Visual Studio Code', 'Git', 'BitBucket']
  },
  {
    id: 'ucr-pwa',
    title: 'PWA para gestión de simposios y eventos',
    organization: 'Universidad de Costa Rica',
    period: 'Febrero 2023 – Junio 2024',
    description:
      'Aplicación web progresiva para la gestión de simposios y eventos, con módulos de administración y personalización de usuarios. Frontend en React y backend con NodeJS y ExpressJS, usando MySQL como base de datos.',
    tools: ['React', 'ExpressJS', 'NodeJS', 'JavaScript', 'MySQL', 'Bootstrap', 'Git', 'GitHub']
  }
]
