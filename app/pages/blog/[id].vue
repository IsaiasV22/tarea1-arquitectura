<template>
  <article v-if="post">
    <p><NuxtLink to="/blog">← Volver al blog</NuxtLink></p>
    <h1>{{ post.title }}</h1>
    <p class="card__meta">{{ post.date }}</p>
    <p v-for="(paragraph, index) in post.content" :key="index">{{ paragraph }}</p>
  </article>
</template>

<script setup lang="ts">
import { posts } from '~/data/posts'

const route = useRoute()
const post = posts.find((p) => p.id === route.params.id)

if (!post) {
  throw createError({ statusCode: 404, statusMessage: 'Artículo no encontrado' })
}

useHead({
  title: post.title,
  meta: [{ name: 'description', content: post.summary }]
})
</script>
