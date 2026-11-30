import { Helmet } from 'react-helmet-async'

const SITE_NAME = 'Essencial Estética'
const BASE_URL  = 'https://essencialestetica.cl'
const OG_IMAGE  = `${BASE_URL}/og-image.jpg`

export default function SEO({ title, description, canonical, noindex = false }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} – Belleza y Bienestar`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {canonical  && <link rel="canonical" href={`${BASE_URL}${canonical}`} />}
      {noindex    && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:title"       content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image"       content={OG_IMAGE} />
      {canonical  && <meta property="og:url" content={`${BASE_URL}${canonical}`} />}

      <meta name="twitter:title"       content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
    </Helmet>
  )
}
