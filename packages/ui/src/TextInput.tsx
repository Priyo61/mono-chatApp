"use client";
interface Placeholder {
  placeholder: string;
}

export function TextInput({ placeholder }: Placeholder) {
  return (
    <input
      style={{
        padding: 10,
        margin: 10,
        borderColor: "green",
        borderWidth: 1,
      }}
      placeholder={placeholder}
    ></input>
  );
}
