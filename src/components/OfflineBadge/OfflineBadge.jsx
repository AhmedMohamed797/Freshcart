import { faSignal } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useOnline } from "../../hooks/onlineStatus";

export default function OfflineBadge({ children }) {
  const isOnline = useOnline();

  if (!isOnline) {
    return (
      <>
        {children}
        <div className="fixed right-8 bottom-8 flex items-center gap-2 rounded-md bg-red-200 p-2 text-red-500">
          <FontAwesomeIcon icon={faSignal} />
          <span>Check your internet connection</span>
        </div>
      </>
    );
  }

  return children;
}
