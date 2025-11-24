import type React from "react";

export interface NewPostFormProps {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

function NewPostForm({
  value,
  disabled,
  onChange,
  onSubmit,
}: NewPostFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <textarea
        disabled={disabled}
        placeholder={disabled ? "Login to create a post" : "Write your post..."}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="submit" disabled={disabled}>
        Post
      </button>
    </form>
  );
}

export default NewPostForm;
