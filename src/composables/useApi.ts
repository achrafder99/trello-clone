export async function getJSON(slug: string) {
  const url = `${import.meta.env.VITE_API_BASE_URL}/${slug}`

  try {
    const res = await fetch(url)
    if (!res.ok) {
      const err = await res.json()
      throw err
    }
    return await res.json()
  } catch (err) {
    console.error('Network or server error:', err)
    return null
  }
}

export async function postJSON(slug: string, data: object) {
  const url = `${import.meta.env.VITE_API_BASE_URL}/${slug}`

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!res.ok) {
      const err = await res.json()
      throw err
    }
    return await res.json()
  } catch (err) {
    console.error('Network or server error:', err)
    return null
  }
}
