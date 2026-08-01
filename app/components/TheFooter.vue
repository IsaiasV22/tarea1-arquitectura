<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <p>&copy; {{ year }} Isaías Víquez Soto</p>
      <ul class="site-footer__links">
        <li><a href="mailto:viquez.isaias@gmail.com">viquez.isaias@gmail.com</a></li>
        <li><a href="https://www.linkedin.com/in/isaiasviquezsoto/" target="_blank" rel="noopener">LinkedIn</a></li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>
