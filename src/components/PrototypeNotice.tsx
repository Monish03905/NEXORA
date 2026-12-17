import { Info } from "lucide-react";

export function PrototypeNotice() {
  return (
    <aside className="border-b border-light-outline-variant bg-light-surface-container-low px-4 py-2 text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface">
      <div className="mx-auto flex max-w-spatial items-start gap-2 text-xs leading-5 sm:items-center">
        <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary sm:mt-0" />
        <p>
          <strong className="font-label">Preview only:</strong> product details,
          prices, availability, and match data are local demo fixtures. Cart
          checkout does not place an order or process payment.
        </p>
      </div>
    </aside>
  );
}
