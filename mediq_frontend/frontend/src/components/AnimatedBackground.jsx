import React from 'react';

const AnimatedBackground = () => {
    return (
        <div style={styles.container}>
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    style={{
                        ...styles.bubble,
                        width: Math.random() * 80 + 20,
                        height: Math.random() * 80 + 20,
                        top: Math.random() * 100,
                        left: Math.random() * 100,
                        animationDelay: Math.random() * 5,
                        animationDuration: 5 + Math.random() * 5,
                    }}
                />
            ))}
        </div>
    );
};

const styles = {
    container: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
    },
    bubble: {
        position: 'absolute',
        background: 'rgba(255, 255, 255, 0.15)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite',
        pointerEvents: 'none',
    },
};

export default AnimatedBackground;