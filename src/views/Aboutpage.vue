<template>
<div class="about-container">
    <div class="img-container">
        <div class="accent-ring ring-bottom-left"></div>
        
        <div class="img-card">
            <img src="/public/images/pro.jpg" alt="Thalita">
        </div>
    </div>
    
    <div class="about-content">
        <p class="section-tag">ABOUT ME</p>
        
        <div class="intro">
            <h2>I AM AVAILABLE FOR <span class="highlight">WEB DEVELOP</span> PROJECT</h2>
        </div>
        
        <p class="description">
            I am a motivated student with a passion for technology and software development. 
            Throughout my learning journey, I have developed projects that strengthen my programming, 
            problem-solving, and teamwork skills. This portfolio represents my progress, achievements, 
            and commitment to continuous learning.
        </p>
        
        <div class="stats-grid">
            <div class="stat-card">
                <h3>10+</h3>
                <p>Completed Projects</p>
            </div>
            <div class="stat-card">
                <h3>2+</h3>
                <p>Award Winning</p>
            </div>
        </div>
    </div>
</div>
</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

/* --- MAIN FULL-SCREEN CONTAINER --- */
.about-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 100vh; /* Forces container to match full window height */
  padding: 60px 8%; /* Percentage inline padding creates natural breathing space on wider screens */
  gap: 80px;
  background: radial-gradient(circle at 20% 80%, #0c2340 0%, #051329 100%);
  font-family: 'Poppins', sans-serif;
  color: #ffffff;
  box-sizing: border-box;
}

/* --- LEFT COLUMN: IMAGE SECTION --- */
.img-container {
  flex: 1;
  display: flex;
  justify-content: center;
  position: relative;
  max-width: 550px; /* Increased slightly to fit larger laptop viewports */
  width: 100%;
}

/* Framed Outer Box for the Photo */
.img-card {
  width: 100%;
  aspect-ratio: 4 / 5;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 25px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  z-index: 2;
}

.img-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
  background-color: #12284c;
}

/* Circular line art decoration */
.accent-ring {
  position: absolute;
  width: 220px; /* Made slightly bigger to balance the layout */
  height: 220px;
  border-radius: 50%;
  z-index: 1;
  background: repeating-radial-gradient(
    circle,
    transparent,
    transparent 4px,
    rgba(66, 184, 131, 0.2) 4px,
    rgba(66, 184, 131, 0.2) 6px
  );
}
.ring-bottom-left {
  bottom: -40px;
  left: -40px;
}

/* --- RIGHT COLUMN: TEXT CONTENT --- */
.about-content {
  flex: 1.3; /* Allows the content area to claim slightly more proportional width */
  max-width: 750px; /* Expanded for broader screen sizes */
}

.section-tag {
  background-color: rgba(255, 255, 255, 0.07);
  color: #8fa0b5;
  display: inline-block;
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  border-radius: 4px;
  margin-bottom: 24px;
  text-transform: uppercase;
}

.intro h2 {
  font-size: 46px; /* Scaled up for optimal screen balance */
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.5px;
  margin-bottom: 25px;
}

.intro .highlight {
  color: #228be6;
}

.description {
  color: #a1b1c5;
  font-size: 16px; /* Slightly enhanced reading structure */
  line-height: 1.8;
  font-weight: 300;
  margin-bottom: 40px;
}

/* --- STATS GRID CONFIGURATION --- */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background-color: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 14px;
  padding: 24px 20px;
  text-align: left;
}

.stat-card h3 {
  font-size: 30px; /* Scaled for prominence */
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 6px;
}

.stat-card p {
  font-size: 13px;
  color: #74859a;
  font-weight: 400;
}

/* --- BUTTON STYLE --- */
.btn-primary {
  background: linear-gradient(135deg, #1c7ed6 0%, #228be6 100%);
  color: #fff;
  border: none;
  padding: 16px 36px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(34, 139, 230, 0.25);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(34, 139, 230, 0.4);
}

/* --- RESPONSIVE LAYOUT (TABLETS / MOBILE) --- */
@media (max-width: 992px) {
  .about-container {
    flex-direction: column;
    padding: 80px 40px;
    gap: 50px;
    min-height: auto;
  }
  
  .img-container {
    width: 100%;
    max-width: 380px;
  }
  
  .about-content {
    text-align: center;
  }
  
  .intro h2 {
    font-size: 36px;
  }
  
  .stats-grid {
    max-width: 500px;
    margin: 0 auto 35px auto;
  }
}

@media (max-width: 576px) {
  .about-container {
    padding: 60px 20px;
  }
  .intro h2 {
    font-size: 28px;
  }
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .stat-card {
    text-align: center;
  }
}
</style>