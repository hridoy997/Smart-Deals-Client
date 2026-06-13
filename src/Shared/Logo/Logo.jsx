import { NavLink } from 'react-router';

const Logo = ({
    as: Component = 'span',
    to,
    className = '',
    brand = 'Smart',
    accent = 'Deals',
    brandClassName = '',
    accentClassName = '',
    accentStyle = {
        background: 'var(--Linear, linear-gradient(125deg, #632EE3 5.68%, #9F62F2 88.38%))',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
    },
}) => {
    const logoContent = (
        <Component className={className}>
            <span className={brandClassName}>{brand}</span>
            <span className={accentClassName} style={accentStyle}>{accent}</span>
        </Component>
    );

    if (to) {
        return (
            <NavLink to={to} className="inline-flex items-center">
                {logoContent}
            </NavLink>
        );
    }

    return logoContent;
};

export default Logo;