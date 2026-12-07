<script setup>
const props = defineProps({ name: String, role: String, phone: String, email: String, city: String })

// Genera e scarica un file .vcf per salvare il contatto in rubrica
function saveContact() {
  const vcf = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `FN:${props.name}`, `TITLE:${props.role}`,
    `TEL;TYPE=CELL:${props.phone}`, `EMAIL:${props.email}`,
    `ADR;TYPE=WORK:;;${props.city};;;;`, 'END:VCARD',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${props.name}.vcf` })
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <section class="section" id="contatti">
    <h2>Contatti</h2>
    <ul>
      <li><a :href="`tel:${phone.replace(/\s/g, '')}`">{{ phone }}</a></li>
      <li><a :href="`mailto:${email}`">{{ email }}</a></li>
      <li>{{ city }}</li>
    </ul>
    <button type="button" @click="saveContact">Contattami</button>
  </section>
</template>

<style scoped>
.section { margin-top: -6rem; }
a { display: block; padding: 0.5rem 0; font: 500 1.3rem var(--font-head); text-decoration: none; }
ul { list-style: none; padding: 0; margin: 0 0 1.5rem; font-size: 1.25rem;}
li { padding: .35rem 0; border-bottom: 1px solid var(--bg-soft);}
a:hover { color: var(--accent); }
button {
  font: 700 1rem var(--font-head); background: var(--accent); color: #12313a;
  border: 0; border-radius: 999px; padding: .85rem 1.6rem; cursor: pointer;
}
button:active { transform: scale(.97); }
</style>
