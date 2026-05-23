export default function Button({ children, loading, fullWidth, type = 'button', onClick }) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={loading}
            className={`btn-primary${fullWidth ? ' btn-full' : ''}`}
            aria-busy={loading}
        >
            {loading ? (
                <span className="btn-spinner" aria-hidden="true" />
            ) : (
                children
            )}
        </button>
    )
}
