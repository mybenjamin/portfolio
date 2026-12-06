<script setup lang="ts">
import { profile } from '~/data/site'

const toast = useToast()
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    toast.add({ title: 'Email copied', description: profile.email })
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <section
    id="contact"
    class="bp-section bp-band"
    aria-labelledby="contact-title"
  >
    <div class="bp-shell bp-contact">
      <div>
        <h2 id="contact-title">
          What are you working on?
        </h2>
        <p class="bp-lead bp-contact-lead">
          I’m {{ profile.availability.toLowerCase() }}, and happy to talk about contract work too. Email is the quickest way to reach me.
        </p>
      </div>

      <div class="bp-block bp-contact-block">
        <div class="bp-contact-email">
          <span class="bp-cell-label">Email</span>
          <a
            :href="`mailto:${profile.email}`"
            class="bp-link bp-contact-address"
          >{{ profile.email }}</a>
          <div class="bp-actions bp-contact-actions">
            <a
              :href="`mailto:${profile.email}`"
              class="bp-btn bp-btn--primary"
            >Send an email</a>
            <button
              type="button"
              class="bp-btn"
              @click="copyEmail"
            >
              Copy email
            </button>
          </div>
        </div>
        <div>
          <span class="bp-cell-label">Elsewhere</span>
          <ul class="bp-footer-list">
            <li
              v-for="s in profile.socials"
              :key="s.to"
            >
              <a
                :href="s.to"
                target="_blank"
                rel="noopener"
                class="bp-link"
              >{{ s.label }}</a>
            </li>
          </ul>
        </div>
        <div>
          <span class="bp-cell-label">Résumé</span>
          <a
            :href="profile.resume"
            target="_blank"
            class="bp-link bp-footer-value"
          >Download the PDF</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.bp-contact { display: grid; gap: var(--space-xl) var(--gap-columns); }
@media (min-width: 64rem) { .bp-contact { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); align-items: start; } }
.bp-contact h2 { font-size: var(--text-section); max-width: 14ch; }
.bp-contact-lead { margin-top: var(--space-md); }
.bp-contact-block { grid-template-columns: repeat(2, minmax(0, 1fr)); box-shadow: 6px 6px 0 var(--color-face-edge); }
.bp-contact-email { grid-column: 1 / -1; }
.bp-contact-address { display: inline-block; margin-top: var(--space-xs); font: 600 clamp(1.125rem, 2.2vw, 1.75rem)/1.25 var(--font-display); overflow-wrap: anywhere; }
.bp-contact-actions { margin-top: var(--space-lg); }
</style>
