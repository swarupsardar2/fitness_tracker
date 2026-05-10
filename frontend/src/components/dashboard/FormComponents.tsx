import React from "react";

interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export const FilterButton: React.FC<FilterButtonProps> = ({
  label,
  isActive,
  onClick,
}) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
      isActive
        ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(255,107,0,0.3)]"
        : "bg-card border border-border text-foreground hover:border-primary/50"
    }`}
  >
    {label}
  </button>
);

interface RatingProps {
  value: number;
  maxValue?: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export const Rating: React.FC<RatingProps> = ({
  value,
  maxValue = 5,
  size = "md",
  showLabel = false,
}) => {
  const sizeClass = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
  }[size];

  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {Array.from({ length: maxValue }).map((_, i) => (
          <span
            key={i}
            className={`${sizeClass} ${
              i < Math.floor(value) ? "text-primary" : "text-muted-foreground"
            }`}
          >
            ★
          </span>
        ))}
      </div>
      {showLabel && <span className="text-sm text-muted-foreground">{value}</span>}
    </div>
  );
};

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  error,
  className,
  ...props
}) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-semibold text-foreground mb-2">
        {label}
      </label>
    )}
    <input
      className={`w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${className}`}
      {...props}
    />
    {error && <p className="text-destructive text-sm mt-1">{error}</p>}
  </div>
);

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  error,
  options,
  className,
  ...props
}) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-semibold text-foreground mb-2">
        {label}
      </label>
    )}
    <select
      className={`w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${className}`}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    {error && <p className="text-destructive text-sm mt-1">{error}</p>}
  </div>
);

interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  error,
  className,
  ...props
}) => (
  <div className="mb-4">
    {label && (
      <label className="block text-sm font-semibold text-foreground mb-2">
        {label}
      </label>
    )}
    <textarea
      className={`w-full bg-input border border-border rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none ${className}`}
      {...props}
    />
    {error && <p className="text-destructive text-sm mt-1">{error}</p>}
  </div>
);

interface ChatMessageProps {
  message: string;
  sender: "user" | "ai";
  timestamp?: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  sender,
  timestamp,
}) => (
  <div
    className={`flex ${sender === "user" ? "justify-end" : "justify-start"} mb-3`}
  >
    <div
      className={`max-w-xs px-4 py-3 rounded-lg ${
        sender === "user"
          ? "bg-primary text-primary-foreground rounded-br-none"
          : "bg-card border border-border text-foreground rounded-bl-none"
      }`}
    >
      <p className="text-sm">{message}</p>
      {timestamp && (
        <p
          className={`text-xs mt-1 ${
            sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
          }`}
        >
          {timestamp}
        </p>
      )}
    </div>
  </div>
);

interface BadgeProps {
  label: string;
  variant?: "primary" | "secondary" | "success" | "destructive";
  size?: "sm" | "md" | "lg";
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "primary",
  size = "sm",
}) => {
  const sizeClass = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  }[size];

  const variantClass = {
    primary: "bg-primary/10 text-primary border border-primary/30",
    secondary: "bg-secondary text-secondary-foreground border border-border",
    success: "bg-green-500/10 text-green-500 border border-green-500/30",
    destructive: "bg-destructive/10 text-destructive border border-destructive/30",
  }[variant];

  return <span className={`rounded-full font-semibold ${sizeClass} ${variantClass}`}>{label}</span>;
};

interface ProgressBarProps {
  value: number;
  maxValue?: number;
  label?: string;
  showPercentage?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  maxValue = 100,
  label,
  showPercentage = true,
}) => {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="mb-4">
      {(label || showPercentage) && (
        <div className="flex justify-between mb-2">
          {label && <span className="text-sm font-semibold text-foreground">{label}</span>}
          {showPercentage && (
            <span className="text-sm text-muted-foreground">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
        <div
          className="bg-primary h-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
