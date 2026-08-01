<template>
  <section>
    <h1>Sobre Mí</h1>
    <p>
      Ingeniero en sistemas enfocado en tecnologías para el desarrollo de aplicaciones
      multiplataforma (Flutter, React, JavaScript, C++, Java), con habilidades para colaborar en
      equipos multidisciplinarios. Proactivo y siempre anuente a aprender y mejorar.
    </p>

    <h2>Experiencia</h2>
    <article v-for="job in experience" :key="job.role" class="timeline-item">
      <h3>{{ job.role }} · {{ job.organization }}</h3>
      <p class="timeline-item__period">{{ job.period }}</p>
      <p>{{ job.description }}</p>
      <p class="timeline-item__tools"><strong>Herramientas:</strong> {{ job.tools }}</p>
    </article>

    <h2>Educación</h2>
    <ul>
      <li>Licenciatura, Informática – Universidad Nacional | Febrero 2026 – Actualidad</li>
      <li>Bachillerato, Ingeniería en Sistemas – Universidad Nacional | Febrero 2020 – Junio 2025</li>
    </ul>

    <h2>Certificaciones</h2>
    <ul>
      <li>Scrum Fundamentals Certified, SCRUM study | Mayo 2023</li>
    </ul>

    <h2>Idiomas</h2>
    <ul>
      <li>Inglés, B2</li>
    </ul>

    <h2>Conocimientos</h2>
    <p>
      <strong>Tecnologías:</strong> Visual Studio Code, Visual Studio, IntelliJ, Apache NetBeans,
      Postman, Git, GitHub, BitBucket, Android Studio, Azure DevOps, Anaconda, Flutter, React,
      Tailwind, Bootstrap, Dart, JavaScript, TypeScript, Java, C++, Kotlin, Python, MySQL, SQLite,
      Oracle, PostgreSQL, Supabase.
    </p>
    <p><strong>Metodologías:</strong> Scrum.</p>
    <p>
      <strong>Habilidades blandas:</strong> Autodidacta, resolución de problemas, comunicación,
      adaptabilidad, colaboración, gestión del tiempo, atención al detalle, pensamiento crítico,
      creatividad.
    </p>
  </section>
</template>

<script setup lang="ts">
useHead({
  title: 'Sobre Mí',
  meta: [
    {
      name: 'description',
      content:
        'Experiencia, educación y habilidades de Isaías Víquez Soto, Ingeniero en Sistemas.'
    }
  ]
})

const experience = [
  {
    role: 'Desarrollador Móvil',
    organization: 'Element System',
    period: 'Enero 2026 – Actualidad',
    description:
      'Participa en el desarrollo de aplicaciones móviles multiplataforma, implementando nuevas funcionalidades, integrando servicios externos mediante APIs REST y gestionando datos en la nube, en coordinación con equipos multidisciplinarios.',
    tools: 'Flutter, Dart, GitHub, Supabase, REST APIs, Visual Studio Code.'
  },
  {
    role: 'Desarrollador Full Stack',
    organization: 'Grupo Magno',
    period: 'Julio 2024 – Junio 2025',
    description:
      'Participó en el desarrollo de una aplicación móvil nativa para Android y iOS para el seguimiento y gestión de importaciones y exportaciones de productos agrícolas, incluyendo autenticación de usuarios y control del estado de pedidos y productos.',
    tools: 'Flutter, Dart, Supabase, Visual Studio Code, Git, BitBucket.'
  },
  {
    role: 'Desarrollador Full Stack',
    organization: 'Universidad de Costa Rica',
    period: 'Febrero 2023 – Junio 2024',
    description:
      'Desarrollo de una aplicación web progresiva (PWA) para la gestión de simposios y eventos, con módulos de administración y personalización de usuarios. Frontend con React y backend con NodeJS y ExpressJS, usando MySQL.',
    tools: 'React, ExpressJS, NodeJS, JavaScript, MySQL, Visual Studio Code, Bootstrap, Postman, Git, GitHub.'
  }
]
</script>
