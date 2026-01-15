
import React, { useEffect } from 'react';

const withLogging = (WrappedComponent, componentName) => {
    return (props) => {
        useEffect(() => {
            console.log(`[HOC] ${componentName} mounted`);
            return () => console.log(`[HOC] ${componentName} unmounted`);
        }, []);

        return <WrappedComponent {...props} />;
    };
};

export default withLogging;
