import React from 'react';
// 1. Define the props (inputs) that this button can receive
interface MyButtonProps {
title: string; // required string (button label)
disabled?: boolean; // optional boolean (true = disabled)
}

// 2. Create the functional component
const MyButton: React.FC<MyButtonProps> = ({ title, disabled = false }) => {
// 3. Return the JSX (UI for this button)
return <button disabled={disabled}>{title}</button>;
};
// 4. Export it so other files (like App.tsx) can use it
export default MyButton;