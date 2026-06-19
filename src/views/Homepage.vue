<template>
<div class="container">
    <div class="text">
        <p class="tag">SOK THALITA</p> 
        <div class="greeting">
            <h2>Hello! I'm Thalita</h2>
            <h2 class="sub-title">I'm a <span class="highlight">Web Developer|</span></h2>
        </div>
        <p class="description">Turning ideas into meaningful digital experiences is what I love to do. Every project in this portfolio reflects my passion for creativity, innovation, and attention to detail. Explore my work and see how I bring ideas to life.</p>
        
        <div class="getIntouch">
            <button class="btn-primary">GET IN TOUCH &rarr;</button>
            <div class="social">
                <a href="https://facebook.com/yourprofile" target="_blank" class="social-icon fb">
                  <i class="fab fa-facebook-f"></i>
                </a>
                <a href="https://t.me/thalitasok" target="_blank" class="social-icon tg">
                    <i class="fab fa-telegram-plane"></i>
                </a>
                <a href="https://www.linkedin.com/in/thalitasok" target="_blank" class="social-icon li">
                    <i class="fab fa-linkedin-in"></i>
                </a>
            </div>
        </div>
    </div>
    <div class="profile">
        <div class="circle-lines"></div>
        <img src="/public/images/mine.jpg" alt="Thalita">
    </div>
</div>
    
</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

/* --- MAIN FULL-SCREEN LAYOUT --- */
.container {
  font-family: 'Poppins', sans-serif;
  /* Radical gradient covers the total viewport now */
  background: radial-gradient(circle at 85% 30%, #0c2340 0%, #040d1a 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  /* Forces component to use 100% width and height of laptop screens */
  width: 100%;
  min-height: 100vh;
  
  /* Percentage padding creates natural margins on large displays */
  padding: 60px 10%; 
  gap: 80px;
  box-sizing: border-box;
}

/* Left Content Column */
.text {
  flex: 1.2; /* Allows copy to stretch gracefully on wide displays */
  max-width: 680px;
  text-align: left;
}

/* "SOK THALITA" Name Tag */
.tag {
  background-color: rgba(34, 139, 230, 0.12);
  color: #3b9cf0;
  display: inline-block;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.5px;
  border-radius: 4px;
  margin-bottom: 24px;
  text-transform: uppercase;
}

/* Titles - Scaled up for full screen desktop appearance */
.greeting h2 {
  font-size: 62px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.5px;
  color: #ffffff;
}

.greeting .sub-title {
  font-size: 62px;
  margin-bottom: 28px;
  text-transform: uppercase;
}

.greeting .highlight {
  color: #228be6;
}

/* Paragraph Description */
.description {
  color: #a1b1c5;
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 40px;
  font-weight: 300;
}

/* Call to Action Container */
.getIntouch {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* Get In Touch Pill Button */
.btn-primary {
  background-color: #228be6;
  color: #fff;
  border: none;
  padding: 16px 36px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 30px;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.btn-primary:hover {
  background-color: #1c7ed6;
  transform: translateY(-1px);
}

/* Social Icon Row */
.social {
  display: flex;
  gap: 10px;
}

/* Transparent Circle Icons with Thin Border */
.social-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  font-size: 15px;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.25);
  transition: all 0.2s ease;
}

.social-icon:hover {
  background-color: #228be6;
  border-color: #228be6;
  transform: translateY(-2px);
}

/* Right Profile Column */
.profile {
  flex: 0.8;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  max-width: 550px;
  width: 100%;
}

/* Front Image layer */
.profile img {
  width: 100%;
  max-width: 440px;
  height: auto;
  object-fit: cover;
  position: relative;
  z-index: 2;
  pointer-events: none;
}

/* Masked Horizontal Striped Background Circle */
.circle-lines {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 480px;
  height: 480px;
  border-radius: 50%;
  z-index: 1;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 10px,
    rgba(255, 255, 255, 0.12) 10px,
    rgba(255, 255, 255, 0.12) 11px
  );
  mask-image: radial-gradient(circle, black 65%, transparent 70%);
  -webkit-mask-image: radial-gradient(circle, black 65%, transparent 70%);
}

/* Responsiveness for Tablets / Smaller Devices */
@media (max-width: 992px) {
  .container {
    flex-direction: column-reverse;
    text-align: center;
    padding: 80px 40px;
    gap: 50px;
    min-height: auto; /* Fallback for small viewports so content doesn't break overflow boundaries */
  }
  
  .text {
    text-align: center;
  }

  .tag {
    margin: 0 auto 20px auto;
  }
  
  .getIntouch {
    flex-direction: column;
    gap: 20px;
  }
  
  .greeting h2, .greeting .sub-title {
    font-size: 38px;
  }
  
  .circle-lines {
    width: 340px;
    height: 340px;
  }
}
</style>