<template>
  <section>
    <h1>Blog</h1>
    <p>Artículos sobre desarrollo móvil, frontend y trabajo en equipo.</p>

    <article v-for="post in posts" :key="post.id" class="card">
      <h2>
        <NuxtLink :to="`/blog/${post.id}`">{{ post.title }}</NuxtLink>
      </h2>
      <p class="card__meta">{{ post.date }}</p>
      <p>{{ post.summary }}</p>
      <NuxtLink :to="`/blog/${post.id}`">Leer más →</NuxtLink>
    </article>
  </section>
</template>

<script setup lang="ts">
import { posts } from '~/data/posts'

useHead({
  title: 'Blog',
  meta: [
    {
      name: 'description',
      content: 'Artículos de Isaías Víquez Soto sobre desarrollo móvil, frontend y metodologías ágiles.'
    }
  ]
})
</script>
