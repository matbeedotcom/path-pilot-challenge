interface JobCellProps {
  title: string
  company: string
  location: string
  companyLogo?: string
  fitScore?: string
  url?: string
  skills?: string[]
}

interface CourseCellProps {
  title: string
  provider: string
  level: string
  image?: string
  rating?: string
  price?: string
  url?: string
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="cell-field">
      <span className="cell-label">{label}</span>
      <span className="cell-value">{value}</span>
    </div>
  )
}

function Logo({
  src,
  alt,
}: {
  src?: string
  alt: string
}) {
  if (!src) {
    return <div className="cell-logo-placeholder">{alt.slice(0, 1).toUpperCase()}</div>
  }

  return <img className="cell-logo" src={src} alt={alt} loading="lazy" />
}

export function JobCell({
  title,
  company,
  location,
  companyLogo,
  fitScore,
  url,
  skills,
}: JobCellProps) {
  return (
    <div className="desktop-cell">
      <div className="cell-media">
        <Logo src={companyLogo} alt={company} />
      </div>
      <Field label="Title" value={title} />
      <Field label="Company" value={company} />
      <Field label="Location" value={location} />
      <Field label="Fit Score" value={fitScore || 'n/a'} />
      {url ? (
        <a className="cell-link" href={url} target="_blank" rel="noreferrer">
          Open job
        </a>
      ) : null}
      {skills && skills.length > 0 ? (
        <div className="cell-skills">
          {skills.map((skill, i) => (
            <span key={i} className="skill-tag">{skill}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function CourseCell({
  title,
  provider,
  level,
  image,
  rating,
  price,
  url,
}: CourseCellProps) {
  return (
    <div className="desktop-cell">
      <div className="cell-media">
        <Logo src={image} alt={title} />
      </div>
      <Field label="Title" value={title} />
      <Field label="Provider" value={provider} />
      <Field label="Level" value={level} />
      <Field label="Rating / Price" value={`${rating || 'n/a'} / ${price || 'n/a'}`} />
      {url ? (
        <a className="cell-link" href={url} target="_blank" rel="noreferrer">
          Open course
        </a>
      ) : null}
    </div>
  )
}

interface SalaryCellProps {
  jobTitle: string
  location: string
  minSalary: string
  avgSalary: string
  maxSalary: string
  currency: string
}

export function SalaryCell({
  jobTitle,
  location,
  minSalary,
  avgSalary,
  maxSalary,
  currency,
}: SalaryCellProps) {
  const fmt = (v: string) => (v === 'n/a' ? v : `${currency} ${Number(v).toLocaleString()}`)
  return (
    <div className="desktop-cell desktop-cell--salary">
      <Field label="Role" value={jobTitle} />
      <Field label="Location" value={location || 'n/a'} />
      <Field label="Min" value={fmt(minSalary)} />
      <Field label="Average" value={fmt(avgSalary)} />
      <Field label="Max" value={fmt(maxSalary)} />
    </div>
  )
}

interface WebSearchCellProps {
  title: string
  url?: string
  snippet?: string
}

export function WebSearchCell({ title, url, snippet }: WebSearchCellProps) {
  return (
    <div className="desktop-cell desktop-cell--search">
      <Field label="Title" value={title} />
      {snippet ? <Field label="Snippet" value={snippet} /> : null}
      {url ? (
        <a className="cell-link" href={url} target="_blank" rel="noreferrer">
          Open link
        </a>
      ) : null}
    </div>
  )
}
