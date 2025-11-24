import type React from "react";

export interface CommentFormProps {
  value: string;
  disabled: boolean;
  placeholder?: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

function CommentForm({
  value,
  disabled,
  placeholder,
  onChange,
  onSubmit,
}: CommentFormProps) {
  return (
    <form onSubmit={onSubmit} style={{ marginTop: 4 }}>
      <input
        disabled={disabled}
        value={value}
        placeholder={placeholder ?? "Add a comment..."}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="submit" disabled={disabled}>
        Reply
      </button>
    </form>
  );
}

export default CommentForm;
