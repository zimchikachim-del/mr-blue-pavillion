import { useCart } from '../context/CartContext.jsx';

export default function Toast() {
  const { toast } = useCart();

  return (
    <div className={`toast ${toast ? 'is-visible' : ''}`.trim()} role="status" aria-live="polite">
      {toast ? (
        <>
          <span className="toast__dot" aria-hidden="true" />
          {toast}
        </>
      ) : null}
    </div>
  );
}
