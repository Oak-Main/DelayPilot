// Run on pages with the transfer calculator. All values stay in the browser.
const box = document.querySelector('[data-buffer]')
if (box) {
  const [minutes, walk] = box.querySelectorAll('input')
  const output = box.querySelector('output')
  if (minutes && walk && output)
    box.addEventListener('input', () => {
      const gap = minutes.valueAsNumber - walk.valueAsNumber
      output.value =
        !minutes.validity.valid || !walk.validity.valid
          ? 'Use whole minutes from 0 to 1440.'
          : Number.isNaN(gap)
            ? 'Enter both times in minutes.'
            : gap === 0
              ? 'No time to spare.'
              : String(Math.abs(gap)) +
                (Math.abs(gap) === 1 ? ' minute' : ' minutes') +
                (gap > 0 ? ' to spare.' : ' short. Check with your airline.')
    })
}
