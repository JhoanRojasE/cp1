import React from 'react'
import './ProductCard.css'

function productCard({title, subtitle, description, views, likes}){
    return(
        <div class="card">
          <img src="./src/assets/img/images.jpg" alt="" />
          <div class="card-content">
            <h3 class="card-top-title">{title}</h3>
    
            <div class="card-bottom-info">
              <h2 class="card-main-title">{subtitle}</h2>
              <p class="card-description">{description}</p>
            </div>

            <div class="card-bottom-actions">
                <div class="action-item">
                    <img src="./src/assets/img/espectadores.png" alt="views" />
                    <span>{views}</span>
                </div>
                <div class="action-item">
                  <img src="./src/assets/img/como.png" alt="likes" />
                  <span>{likes}</span>
                </div>
                <button class="follow-btn">Follow +</button>
            </div>

          </div>
        </div>
    );
}

export default productCard

