type Props = { light?: boolean }

/** Shield mark with a brass bolt, and a restrained two-line wordmark. */
export default function Logo({ light = false }: Props) {
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <svg className="logo__mark" viewBox="0 0 40 44" aria-hidden="true">
        <path
          d="M20 3l15 5.6v11.2c0 9.8-6.3 17.5-15 20.7C11.3 37.3 5 29.6 5 19.8V8.6z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M22 10.5L14 23h5.5l-1.6 9L26 19.5h-5.6z" fill="var(--brass)" />
      </svg>
      <span className="logo__type">
        <strong>Storm Security</strong>
        <span>300 · Executive Protection</span>
      </span>
    </span>
  )
}
