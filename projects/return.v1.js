// Only a matching, same-site shelf can supply a return context.
// Direct visits keep the static All Projects link.
;(() => {
  if (!document.referrer) return
  const back = document.querySelector('header a')
  const fallback = new URL(back.href)
  const source = new URL(document.referrer)
  const params = source.searchParams
  if (source.origin !== fallback.origin || source.pathname !== fallback.pathname ||
      params.get('tape') !== fallback.searchParams.get('tape')) return
  const group = params.get('filter')
  const lang = params.get('lang')
  if (!['0','1','2'].includes(group) || !['az','en'].includes(lang)) return
  document.documentElement.lang = lang
  fallback.searchParams.set('filter', group)
  fallback.searchParams.set('lang', lang)
  back.href = fallback.href
  if (group !== '0') {
    back.querySelector('[lang=en]').textContent = group === '1' ? 'Data Engineering' : 'Analytics & BI'
    back.querySelector('[lang=az]').textContent = group === '1' ? 'Məlumat mühəndisliyi' : 'Analitika və BI'
  }
})()
