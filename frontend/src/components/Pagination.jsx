function Pagination({ meta, onPageChange }) {
  if (meta.pages <= 1) return null;

  const pages = Array.from({ length: meta.pages }, (_, index) => index + 1);

  return (
    <div className="pagination">
      {pages.map((page) => (
        <button
          key={page}
          className={`button button-small ${meta.page === page ? 'button-primary' : 'button-secondary'}`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
