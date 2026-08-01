export interface Post {
  id: string
  title: string
  date: string
  summary: string
  content: string[]
}

export const posts: Post[] = [
  {
    id: 'flutter-multiplataforma',
    title: 'Desarrollo móvil multiplataforma con Flutter',
    date: '2026-06-10',
    summary:
      'Algunas lecciones sobre trabajar con Flutter y Dart en aplicaciones móviles en producción, desde la integración con APIs REST hasta la gestión de datos en la nube con Supabase.',
    content: [
      'Uno de los mayores beneficios de Flutter es poder mantener una sola base de código para Android e iOS sin sacrificar rendimiento ni una experiencia nativa. Esto se nota especialmente en proyectos donde el equipo es pequeño y los tiempos de entrega son ajustados.',
      'En mi experiencia integrando Flutter con Supabase, la combinación resulta muy productiva: autenticación, base de datos y almacenamiento en la nube quedan resueltos con relativamente poco código, dejando más tiempo para la lógica de negocio y la experiencia de usuario.',
      'La gestión del estado y la comunicación con APIs REST externas es donde más vale la pena invertir en una arquitectura clara desde el inicio, sobre todo cuando varias personas colaboran sobre el mismo código bajo metodologías ágiles.'
    ]
  },
  {
    id: 'bootstrap-a-tailwind',
    title: 'De Bootstrap a Tailwind: repensando el frontend',
    date: '2026-04-22',
    summary:
      'Reflexiones sobre la transición de un framework de componentes como Bootstrap a un enfoque utility-first como Tailwind CSS.',
    content: [
      'Bootstrap fue durante años la forma más rápida de armar interfaces consistentes sin pensar demasiado en CSS. Sin embargo, a medida que los proyectos crecen, personalizar sus componentes puede volverse repetitivo.',
      'Tailwind CSS propone un enfoque distinto: en vez de sobrescribir estilos de componentes predefinidos, se construyen las interfaces combinando clases utilitarias directamente en el markup. Esto reduce el CSS personalizado, pero exige mantener cierta disciplina para no perder legibilidad en el HTML.',
      'La elección entre uno u otro depende del contexto del proyecto: para prototipos rápidos o equipos que priorizan consistencia visual "de fábrica", Bootstrap sigue siendo una opción sólida; para productos con una identidad visual propia y mantenimiento a largo plazo, Tailwind suele escalar mejor.'
    ]
  },
  {
    id: 'metodologias-agiles-equipos',
    title: 'Metodologías ágiles en equipos multidisciplinarios',
    date: '2026-02-05',
    summary:
      'Qué he aprendido trabajando con Scrum en equipos que combinan desarrollo móvil, backend y diseño.',
    content: [
      'Trabajar bajo Scrum en equipos multidisciplinarios exige más comunicación de la que parece a simple vista: no basta con dividir tareas, sino con asegurarse de que todos entienden cómo su parte encaja en el producto final.',
      'Las ceremonias ágiles (planning, daily, review, retrospectiva) funcionan mejor cuando se adaptan al tamaño real del equipo y al tipo de proyecto, en lugar de aplicarse de forma rígida solo porque "así lo dice el framework".',
      'Certificarme en Scrum Fundamentals me ayudó a entender la teoría, pero la práctica en proyectos reales —con entregas cortas y retroalimentación constante— es lo que realmente termina de formar el criterio para saber cuándo seguir el proceso al pie de la letra y cuándo simplificarlo.'
    ]
  }
]
