<template>
  <section>
    <h1>Contacto</h1>
    <p>¿Quieres conversar sobre un proyecto o una oportunidad laboral? Puedes escribirme por cualquiera de estos medios:</p>

    <ul class="contact-list">
      <li>
        <strong>Correo:</strong>
        <a href="mailto:viquez.isaias@gmail.com">viquez.isaias@gmail.com</a>
      </li>
      <li>
        <strong>Teléfono:</strong>
        <a href="tel:+50683939418">+506 8393-9418</a>
      </li>
      <li>
        <strong>LinkedIn:</strong>
        <a href="https://www.linkedin.com/in/isaiasviquezsoto/" target="_blank" rel="noopener">
          linkedin.com/in/isaiasviquezsoto
        </a>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
useHead({
  title: 'Contacto',
  meta: [
    {
      name: 'description',
      content: 'Medios de contacto de Isaías Víquez Soto: correo, teléfono y LinkedIn.'
    }
  ]
})
</script>
