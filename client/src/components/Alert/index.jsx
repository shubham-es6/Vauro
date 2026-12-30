import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

const Alert = ({ type = "info", children: message }) => {
  const styles = {
    success: {
      icon: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
      className: "bg-green-50 border-green-200 text-green-800",
    },
    error: {
      icon: <XCircleIcon className="h-5 w-5 text-red-500" />,
      className: "bg-red-50 border-red-200 text-red-800",
    },
    info: {
      icon: <InformationCircleIcon className="h-5 w-5 text-indigo-500" />,
      className: "bg-indigo-50 border-indigo-200 text-indigo-800",
    },
    warning: {
      icon: <ExclamationCircleIcon className="h-5 w-5 text-yellow-500" />,
      className: "bg-yellow-50 border-yellow-200 text-yellow-800",
    },
  };

  const alert = styles[type] || styles.info;

  return (
    <div className={`rounded-lg border p-4 ${alert.className}`} role="alert">
      <div className="flex items-center gap-3">
        {alert.icon}
        <div className="text-sm font-medium">{message}</div>
      </div>
    </div>
  );
};

export default Alert;
