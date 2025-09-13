import React, { useState } from 'react';
import { Fade } from 'react-reveal'; // Import Fade from react-reveal

const SlideButton = ({
  icon,
  children,
  color = 'primary',
  size = 'md',
  outline = false,
  delay = 0,
  onClick,
  target,
  title,
  slideDirection = 'left', // Add slideDirection prop with default value 'left'
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleOnClick = () => {
    setIsVisible(!isVisible);
    onClick();
  };

  const Icon = icon;
  return (
    <Fade
      appear
      left={slideDirection === 'left'}
      right={slideDirection === 'right'}
      up={slideDirection === 'up'}
      down={slideDirection === 'down'}
      delay={delay}
      timeout={{ enter: 300, exit: 800 }}
      fraction={0.5}
      initiallyVisible={isVisible}
      partialVisibility
      when={true}
    >
      <button
        className={`btn slide-button ${color} ${outline ? 'btn-outline' : ''} btn-${size}`}
        onClick={handleOnClick}
        title={title || ''}
        type={target === 'tooltip' ? 'button' : 'submit'}
      >
        <Icon className="mr-2" />
        <span>{children}</span>
      </button>
    </Fade>
  );
};

export default SlideButton;
