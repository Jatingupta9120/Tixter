import { forwardRef } from 'react';

const Input = forwardRef((props, ref) => {
  return (
    <>
      <input
        ref={ref}
        title={props.title}
        placeholder={props.placeholder}
        {...props}
      />
    </>
  );
});

export default Input;
