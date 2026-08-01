<template>
  <section class="hero">
    <p class="hero__eyebrow">Ingeniero en Sistemas</p>
    <h1>Isaías Víquez Soto</h1>
    <p class="hero__lead">
      Desarrollador enfocado en aplicaciones multiplataforma con Flutter, React, JavaScript, C++ y
      Java, con habilidades para colaborar en equipos multidisciplinarios bajo metodologías ágiles.
      Proactivo y siempre en constante aprendizaje.
    </p>
    <div class="hero__actions">
      <NuxtLink to="/proyectos" class="button">Ver proyectos</NuxtLink>
      <NuxtLink to="/contacto" class="button button--secondary">Contactarme</NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
useHead({
  title: 'Inicio',
  meta: [
    {
      name: 'description',
      content:
        'Portafolio personal de Isaías Víquez Soto, Ingeniero en Sistemas especializado en desarrollo de aplicaciones multiplataforma.'
    }
  ]
})
</script>
