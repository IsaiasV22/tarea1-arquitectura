<template>
  <section>
    <h1>Proyectos</h1>
    <p>Algunos de los proyectos en los que he trabajado como desarrollador.</p>

    <article v-for="project in projects" :key="project.id" class="card">
      <h2>{{ project.title }}</h2>
      <p class="card__meta">{{ project.organization }} · {{ project.period }}</p>
      <p>{{ project.description }}</p>
      <ul class="tag-list">
        <li v-for="tool in project.tools" :key="tool" class="tag">{{ tool }}</li>
      </ul>
    </article>
  </section>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

useHead({
  title: 'Proyectos',
  meta: [
    {
      name: 'description',
      content: 'Proyectos de desarrollo móvil y web en los que ha participado Isaías Víquez Soto.'
    }
  ]
})
</script>
