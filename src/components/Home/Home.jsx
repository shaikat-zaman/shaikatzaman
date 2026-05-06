import React, { useEffect, useRef } from 'react';
import './Home.css';
import Tilt from 'react-parallax-tilt';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import MyPic from '../../assets/Mypic/My.jpg';
import QuickNav from '../QuickNav/QuickNav';

const Home = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.6 + 0.1;
        this.color = Math.random() > 0.6 ? '#ff6d3a' : Math.random() > 0.5 ? '#ffd166' : '#ffffff';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    for (let i = 0; i < 130; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section className="home-container" id="home">
      <canvas ref={canvasRef} className="particle-canvas" />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Diagonal accent line */}
      <div className="diagonal-accent" />

      {/* Glow blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="home-content">

        {/* ===== LEFT: TEXT ===== */}
        <motion.div
          className="text-box"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="eyebrow-row">
            <span className="dot-pulse" />
            <span className="eyebrow-text">Available for work</span>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-name-block">
            <span className="name-line line-1">Shaikat</span>
            <span className="name-line line-2">
              Zaman <span className="name-accent">Shipon</span>
            </span>
          </motion.div>

          <motion.div variants={itemVariants} className="role-row">
            <span className="role-slash">/</span>
            <span className="role-text">
              <Typewriter
              words={[
  'React Developer', 
  'Prompt Engineer', 
  'UI/UX Designer', 
  'Frontend Engineer', 
  'Problem Solver'
]}
                loop={0}
                cursor
                cursorStyle='▌'
                typeSpeed={75}
                deleteSpeed={40}
                delaySpeed={1800}
              />
            </span>
          </motion.div>

          <motion.p variants={itemVariants} className="hero-desc">
            Crafting pixel-perfect experiences at the intersection of
            <span className="desc-highlight"> design</span> &amp;
            <span className="desc-highlight"> technology</span>.
          </motion.p>

          <motion.div variants={itemVariants} className="stat-row">
            {[
              { num: '2+', label: 'Years Exp.' },
              { num: '20+', label: 'Projects' },
              { num: '100%', label: 'Passion' },
            ].map((s, i) => (
              <div className="stat-item" key={i}>
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="nav-wrapper">
            <QuickNav />
          </motion.div>
        </motion.div>

        {/* ===== RIGHT: CARD ===== */}
        <motion.div
          className="image-box"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Tilt tiltMaxAngleX={12} tiltMaxAngleY={12} perspective={900} scale={1.03} glareEnable={true} glareMaxOpacity={0.08} glareColor="#ff6d3a">
            <div className="profile-card">
              <div className="card-top-bar">
                <span className="bar-dot red" /><span className="bar-dot yellow" /><span className="bar-dot green" />
                <span className="bar-label">portfolio.exe</span>
              </div>

              <div className="card-body">
                <div className="img-ring">
                  <div className="img-ring-inner">
                    <img src={MyPic} alt="Shaikat Zaman Shipon" className="card-img" />
                  </div>
                  <div className="ring-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#ffd166" /></svg>
                  </div>
                </div>

                <h3 className="card-name">Creative Technologist</h3>
                <p className="card-sub">Building user-centered experiences</p>

                <div className="card-divider" />

                <div className="skill-chips">
                  {['React', 'Framer', 'Figma', 'Node.js'].map(s => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>

                <div className="card-footer">
                  <div className="status-dot" />
                  <span>Open to opportunities</span>
                </div>
              </div>
            </div>
          </Tilt>

          {/* Floating tags */}
          <motion.div
            className="floating-tag tag-1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>🚀</span> React 19
          </motion.div>
          <motion.div
            className="floating-tag tag-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span>🎨</span> UI/UX
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Home;
