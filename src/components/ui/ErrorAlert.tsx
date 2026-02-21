interface ErrorAlertProps {
  message: string;
}

export function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center gap-3">
        <span className="text-red-600 text-xl">⚠️</span>
        <p className="text-red-800 font-medium">{message}</p>
      </div>
    </div>
  );
}
