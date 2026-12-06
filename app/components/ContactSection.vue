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
    data-narrate="contact"
    class="bp-section as-shape as-shape--notch as-contact"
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
/* contact: a notched slab, the question set large across the top and the ways in below */
.as-contact { --shape-bg: var(--color-face-top); padding-top: calc(var(--section-gap-s) + 24px); }
.bp-contact { display: grid; gap: var(--space-2xl); }
.bp-contact h2 { font-size: clamp(2.5rem, 6vw, 5.5rem); line-height: 0.95; max-width: 14ch; }
.bp-contact-lead { margin-top: var(--space-md); color: var(--color-ink); }
.bp-contact-block { grid-template-columns: minmax(0, 1fr); box-shadow: 8px 8px 0 var(--color-face-edge); }
@media (min-width: 52rem) { .bp-contact-block { grid-template-columns: minmax(0, 6fr) minmax(0, 3fr) minmax(0, 3fr); } }
.bp-contact-address { display: inline-block; margin-top: var(--space-xs); font: 600 clamp(1.125rem, 2.2vw, 1.75rem)/1.25 var(--font-display); overflow-wrap: anywhere; }
.bp-contact-actions { margin-top: var(--space-lg); }
</style>
