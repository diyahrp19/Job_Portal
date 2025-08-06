/* eslint-disable react/prop-types */
const Toast = ({ message, type = "info", onClose }) => {
  const typeClasses = {
    success: "bg-green-500 text-white",
    error: "bg-red-500 text-white",
    warning: "bg-yellow-500 text-black",
    info: "bg-blue-500 text-white",
  };

  return (
    <div
      className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 flex items-center gap-2 ${typeClasses[type]}`}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-2 text-xl font-bold hover:opacity-75"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Toast;
