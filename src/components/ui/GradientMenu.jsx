import React from 'react';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

const menuItems = [
  { title: 'Email', icon: <FiMail size={24} />, gradientFrom: '#1e9df1', gradientTo: '#1da1f2', href: 'mailto:abhayvsalimath880055@gmail.com' },
  { title: 'GitHub', icon: <FiGithub size={24} />, gradientFrom: '#56CCF2', gradientTo: '#2F80ED', href: 'https://github.com/abhay8844' },
  { title: 'LinkedIn', icon: <FiLinkedin size={24} />, gradientFrom: '#a955ff', gradientTo: '#ea51ff', href: 'https://www.linkedin.com/in/abhay-salimath-393b66378/' }
];

export default function GradientMenu() {
  return (
    <>
      <style>{`
        .gradient-menu-container {
          position: relative;
          z-index: 10;
          margin-top: 1rem;
          display: flex;
          justify-content: center;
        }
        .gradient-menu-list {
          display: flex;
          gap: 1.5rem;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .gradient-menu-item {
          position: relative;
          width: 60px;
          height: 60px;
          background-color: var(--card);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          border-radius: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          text-decoration: none;
          border: 1px solid var(--border);
        }
        .gradient-menu-item:hover {
          width: 160px;
          box-shadow: none;
        }
        .gradient-menu-bg {
          position: absolute;
          inset: 0;
          border-radius: 30px;
          background: linear-gradient(45deg, var(--gradient-from), var(--gradient-to));
          opacity: 0;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .gradient-menu-item:hover .gradient-menu-bg {
          opacity: 1;
        }
        .gradient-menu-blur {
          position: absolute;
          top: 10px;
          left: 0;
          right: 0;
          height: 100%;
          border-radius: 30px;
          background: linear-gradient(45deg, var(--gradient-from), var(--gradient-to));
          filter: blur(15px);
          opacity: 0;
          z-index: -1;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .gradient-menu-item:hover .gradient-menu-blur {
          opacity: 0.5;
        }
        .gradient-menu-icon {
          position: relative;
          z-index: 10;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          color: var(--muted-foreground);
          display: flex;
        }
        .gradient-menu-item:hover .gradient-menu-icon {
          transform: scale(0);
        }
        .gradient-menu-title {
          position: absolute;
          color: white;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.875rem;
          font-weight: 600;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          transform: scale(0);
          transition-delay: 0s;
        }
        .gradient-menu-item:hover .gradient-menu-title {
          transform: scale(1);
          transition-delay: 0.15s;
        }
      `}</style>

      <div className="gradient-menu-container">
        <ul className="gradient-menu-list">
          {menuItems.map(({ title, icon, gradientFrom, gradientTo, href }, idx) => (
            <li key={idx}>
              <a 
                href={href}
                target="_blank" 
                rel="noopener noreferrer"
                style={{ '--gradient-from': gradientFrom, '--gradient-to': gradientTo }}
                className="gradient-menu-item"
              >
                <span className="gradient-menu-bg"></span>
                <span className="gradient-menu-blur"></span>
                <span className="gradient-menu-icon">{icon}</span>
                <span className="gradient-menu-title">{title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
