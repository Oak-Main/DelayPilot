// Shared by the header and drawer. Loaded once by SiteHeader.
const STORAGE_KEY = 'dp-theme'

/*
 * Two groups exist in the document — one in the header, one in the mobile drawer — and exactly
 * one is rendered at any width, because the other is inside `display: none` or inside a closed
 * `<dialog>`.
 *
 * THEY MUST NOT SHARE A `name`. Two radio inputs with the same name in one document are ONE
 * group, so checking the drawer's "System" silently unchecked the header's, and after this loop
 * ran neither control showed a selection at all — measured in Chromium, every option `checked`
 * false. Each group therefore gets its own name (`dp-theme-header`, `dp-theme-drawer`) and the
 * two are kept in step here, by value, instead.
 */
const groups = Array.from(document.querySelectorAll<HTMLFieldSetElement>('[data-dp-theme]'))
const inputs = groups.flatMap((group) =>
  Array.from(group.querySelectorAll<HTMLInputElement>('input[type="radio"]')),
)

const read = (): string => {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? 'system'
  } catch {
    return 'system'
  }
}

const apply = (choice: string): void => {
  if (choice === 'light' || choice === 'dark') {
    document.documentElement.setAttribute('data-theme', choice)
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
}

// Sync the controls to the stored choice. `/theme-init.js` has already applied it to the page.
const stored = read()
for (const input of inputs) {
  input.checked = input.value === stored
}

for (const group of groups) {
  group.addEventListener('change', (event) => {
    const target = event.target
    if (!(target instanceof HTMLInputElement) || !target.checked) return
    apply(target.value)
    for (const input of inputs) {
      input.checked = input.value === target.value
    }
    try {
      localStorage.setItem(STORAGE_KEY, target.value)
    } catch {
      // Storage unavailable. The attribute is still applied for this document.
    }
  })
}
